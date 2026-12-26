import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'vn.midar.manager',
  appName: 'Midar Manager',
  webDir: 'dist',
  server: {
    // Chạy bundle nội bộ (webDir: 'dist') để tránh treo màn hình xám khi mạng chậm/Cloudflare,
    // API & Socket tự động trỏ tới https://manager.midar.vn (prod) hoặc https://appbeta.midar.vn (beta).
    cleartext: true,
    androidScheme: 'https',
    iosScheme: 'capacitor',
    allowNavigation: ['manager.midar.vn', 'appbeta.midar.vn', '*.midar.vn']
  },
  backgroundColor: '#0d0f12',
  plugins: {
    StatusBar: {
      overlaysWebView: true,
      style: 'DARK',
      backgroundColor: '#00000000'
    }
  },
  android: {
    backgroundColor: '#0d0f12',
    allowMixedContent: true
  },
  ios: {
    contentInset: 'never',
    preferredContentMode: 'mobile',
    scheme: 'MidarManager',
    allowsLinkPreview: false,
    scrollEnabled: true
  }
};

export default config;
