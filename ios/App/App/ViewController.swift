import UIKit
import Capacitor

class ViewController: CAPBridgeViewController {

    override open func capacitorDidLoad() {
        super.capacitorDidLoad()
        // Đăng ký MidarBiometricPlugin vào CapacitorBridge của iOS
        // Sử dụng registerPluginInstance vì registerPluginType bị chặn khi autoRegisterPlugins = true
        bridge?.registerPluginInstance(MidarBiometricPlugin())
    }

    override func viewDidLoad() {
        super.viewDidLoad()
        
        // 1. Đặt màu nền View gốc đồng nhất với mã màu Dark theme của Midar (#121214)
        self.view.backgroundColor = UIColor(red: 0.07, green: 0.07, blue: 0.08, alpha: 1.0)
        self.edgesForExtendedLayout = .all
        self.extendedLayoutIncludesOpaqueBars = true
        self.additionalSafeAreaInsets = .zero
        
        // 2. Ép WKWebView không tự động chèn khoảng đệm Safe Area
        if let webView = self.webView {
            webView.backgroundColor = UIColor(red: 0.07, green: 0.07, blue: 0.08, alpha: 1.0)
            webView.isOpaque = false
            webView.scrollView.contentInsetAdjustmentBehavior = .never
            webView.scrollView.contentInset = .zero
            webView.scrollView.bounces = false
            
            // Neo constraint thẳng vào Superview bounds, bỏ qua hoàn toàn Safe Area
            webView.translatesAutoresizingMaskIntoConstraints = false
            NSLayoutConstraint.deactivate(webView.constraints)
            NSLayoutConstraint.activate([
                webView.topAnchor.constraint(equalTo: self.view.topAnchor),
                webView.bottomAnchor.constraint(equalTo: self.view.bottomAnchor),
                webView.leadingAnchor.constraint(equalTo: self.view.leadingAnchor),
                webView.trailingAnchor.constraint(equalTo: self.view.trailingAnchor)
            ])
        }
    }

    override func viewDidLayoutSubviews() {
        super.viewDidLayoutSubviews()
        // 3. Ép Frame của webView phủ kín 100% bounds của màn hình vật lý (bỏ qua SafeArea)
        self.webView?.frame = self.view.bounds
    }
}
