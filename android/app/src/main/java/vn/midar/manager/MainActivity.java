package vn.midar.manager;

import android.content.res.Configuration;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.webkit.WebView;

import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;

import com.getcapacitor.BridgeActivity;
import vn.midar.manager.MidarBiometricPlugin;

public class MainActivity extends BridgeActivity {

    private boolean lastDecorFitsSystemWindows = false;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(MidarBiometricPlugin.class);
        super.onCreate(savedInstanceState);
        registerPlugin(MidarBiometricPlugin.class);
        if (bridge != null) {
            bridge.registerPlugin(MidarBiometricPlugin.class);
        }
        android.util.Log.d("MidarBiometric", "Plugin registered: MidarBiometricPlugin");
        forceLightStatusBar();
        setupWindowInsetsHandling();
    }

    @Override
    public void onResume() {
        super.onResume();
        requestApplyWindowInsets();
    }

    @Override
    public void onConfigurationChanged(Configuration newConfig) {
        super.onConfigurationChanged(newConfig);
        requestApplyWindowInsets();
    }

    private boolean isSamsungDexActive() {
        try {
            Configuration config = getResources().getConfiguration();
            if ((config.uiMode & Configuration.UI_MODE_TYPE_MASK) == Configuration.UI_MODE_TYPE_DESK) {
                return true;
            }
            java.lang.reflect.Field dexField = config.getClass().getField("semDesktopModeEnabled");
            int val = dexField.getInt(config);
            if (val == 1) {
                return true;
            }
        } catch (Throwable ignored) {
        }
        return false;
    }

    private void requestApplyWindowInsets() {
        try {
            Window window = getWindow();
            if (window != null && window.getDecorView() != null) {
                window.getDecorView().post(() -> {
                    ViewCompat.requestApplyInsets(window.getDecorView());
                    if (bridge != null && bridge.getWebView() != null) {
                        ViewCompat.requestApplyInsets(bridge.getWebView());
                    }
                });
            }
        } catch (Exception ignored) {
        }
    }

    private void setupWindowInsetsHandling() {
        try {
            Window window = getWindow();
            if (window == null) return;
            View decorView = window.getDecorView();
            if (decorView == null) return;

            ViewCompat.setOnApplyWindowInsetsListener(decorView, (v, windowInsets) -> {
                Insets sysBars = windowInsets.getInsets(
                    WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout()
                );
                float density = getResources().getDisplayMetrics().density;
                if (density <= 0f) density = 1f;

                boolean isLargeBottomBar = (sysBars.bottom / density) >= 36f;
                boolean shouldFitSystemWindows = isSamsungDexActive() || isLargeBottomBar;

                if (shouldFitSystemWindows != lastDecorFitsSystemWindows) {
                    lastDecorFitsSystemWindows = shouldFitSystemWindows;
                    decorView.post(() -> {
                        try {
                            WindowCompat.setDecorFitsSystemWindows(window, shouldFitSystemWindows);
                        } catch (Exception ignored) {
                        }
                    });
                }

                // Khi WebView bị che bởi system bar / taskbar ở cạnh dưới, đẩy biến CSS --midar-safe-bottom
                double safeBottomDp = shouldFitSystemWindows
                    ? 0d
                    : Math.round((sysBars.bottom / density) * 100.0) / 100.0;
                double safeTopDp = shouldFitSystemWindows
                    ? 0d
                    : Math.round((sysBars.top / density) * 100.0) / 100.0;
                injectSafeAreaCssVars(safeTopDp, safeBottomDp);

                return ViewCompat.onApplyWindowInsets(v, windowInsets);
            });

            if (bridge != null && bridge.getWebView() != null) {
                WebView webView = bridge.getWebView();
                ViewCompat.setOnApplyWindowInsetsListener(webView, (wv, insets) -> {
                    Insets wvBars = insets.getInsets(
                        WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout()
                    );
                    float density = getResources().getDisplayMetrics().density;
                    if (density <= 0f) density = 1f;
                    double wvBottomDp = Math.round((wvBars.bottom / density) * 100.0) / 100.0;
                    double wvTopDp = Math.round((wvBars.top / density) * 100.0) / 100.0;
                    if (wvBottomDp > 0d || !lastDecorFitsSystemWindows) {
                        injectSafeAreaCssVars(wvTopDp, wvBottomDp);
                    }
                    return ViewCompat.onApplyWindowInsets(wv, insets);
                });
            }

            requestApplyWindowInsets();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    private void injectSafeAreaCssVars(double topDp, double bottomDp) {
        try {
            if (bridge == null || bridge.getWebView() == null) return;
            WebView webView = bridge.getWebView();
            final String js = String.format(
                java.util.Locale.US,
                "try{var r=document.documentElement.style;r.setProperty('--midar-safe-top','%.2fpx');r.setProperty('--midar-safe-bottom','%.2fpx');}catch(e){}",
                topDp,
                bottomDp
            );
            webView.post(() -> {
                try {
                    webView.evaluateJavascript(js, null);
                } catch (Exception ignored) {
                }
            });
        } catch (Exception ignored) {
        }
    }

    private void forceLightStatusBar() {
        try {
            Window window = getWindow();
            if (window == null) return;

            boolean initialFit = isSamsungDexActive();
            lastDecorFitsSystemWindows = initialFit;
            WindowCompat.setDecorFitsSystemWindows(window, initialFit);
            window.setStatusBarColor(Color.TRANSPARENT);
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O_MR1) {
                window.setNavigationBarColor(Color.TRANSPARENT);
            }

            View decorView = window.getDecorView();
            if (decorView != null) {
                decorView.post(() -> {
                    try {
                        WindowInsetsControllerCompat controller = WindowCompat.getInsetsController(window, decorView);
                        if (controller != null) {
                            controller.setAppearanceLightStatusBars(true);
                            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O_MR1) {
                                controller.setAppearanceLightNavigationBars(true);
                            }
                        }
                    } catch (Exception e) {
                        e.printStackTrace();
                    }
                });
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
