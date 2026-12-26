package vn.midar.manager;

import androidx.annotation.NonNull;
import androidx.biometric.BiometricManager;
import androidx.biometric.BiometricPrompt;
import androidx.core.content.ContextCompat;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.util.concurrent.Executor;

@CapacitorPlugin(name = "MidarBiometric")
public class MidarBiometricPlugin extends Plugin {

    private static final int AUTH_TYPES =
        BiometricManager.Authenticators.BIOMETRIC_STRONG |
        BiometricManager.Authenticators.BIOMETRIC_WEAK;

    @PluginMethod
    public void isAvailable(PluginCall call) {
        BiometricManager mgr = BiometricManager.from(getContext());
        int result = mgr.canAuthenticate(AUTH_TYPES);
        JSObject ret = new JSObject();
        boolean isSuccess = (result == BiometricManager.BIOMETRIC_SUCCESS);
        ret.put("available", isSuccess);
        ret.put("isAvailable", isSuccess);
        ret.put("biometryType", isSuccess ? "fingerprint" : "none");
        // Nếu chưa đăng ký vân tay, trả về thông báo rõ ràng
        if (result == BiometricManager.BIOMETRIC_ERROR_NONE_ENROLLED) {
            ret.put("available", false);
            ret.put("isAvailable", false);
            ret.put("reason", "none_enrolled");
            ret.put("biometryType", "fingerprint");
        }
        call.resolve(ret);
    }

    @PluginMethod
    public void authenticate(PluginCall call) {
        String reason = call.getString("reason", "Xác thực vân tay mở khóa Midar Manager");
        getActivity().runOnUiThread(() -> {
            Executor executor = ContextCompat.getMainExecutor(getContext());
            BiometricPrompt prompt = new BiometricPrompt(getActivity(), executor,
                new BiometricPrompt.AuthenticationCallback() {
                    @Override
                    public void onAuthenticationSucceeded(
                            @NonNull BiometricPrompt.AuthenticationResult r) {
                        JSObject ret = new JSObject();
                        ret.put("verified", true);
                        call.resolve(ret);
                    }
                    @Override
                    public void onAuthenticationError(int code, @NonNull CharSequence msg) {
                        call.reject(msg.toString(), String.valueOf(code));
                    }
                    @Override
                    public void onAuthenticationFailed() {
                        // Không reject — user thử lại, Android tự xử lý
                    }
                });

            BiometricPrompt.PromptInfo info = new BiometricPrompt.PromptInfo.Builder()
                .setTitle("Midar Manager")
                .setSubtitle(reason)
                .setNegativeButtonText("Dùng mã PIN")
                .setAllowedAuthenticators(AUTH_TYPES)
                .build();

            prompt.authenticate(info);
        });
    }
}
