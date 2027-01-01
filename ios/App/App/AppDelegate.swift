import UIKit
import Capacitor
import LocalAuthentication

@UIApplicationMain
class AppDelegate: UIResponder, UIApplicationDelegate {

    var window: UIWindow?

    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?) -> Bool {
        // Override point for customization after application launch.
        return true
    }

    func applicationWillResignActive(_ application: UIApplication) {}
    func applicationDidEnterBackground(_ application: UIApplication) {}
    func applicationWillEnterForeground(_ application: UIApplication) {}
    func applicationDidBecomeActive(_ application: UIApplication) {}
    func applicationWillTerminate(_ application: UIApplication) {}

    func application(_ application: UIApplication,
                     configurationForConnecting connectingSceneSession: UISceneSession,
                     options: UIScene.ConnectionOptions) -> UISceneConfiguration {
        let config = UISceneConfiguration(name: "Default Configuration",
                                          sessionRole: connectingSceneSession.role)
        config.delegateClass = SceneDelegate.self
        return config
    }
}

// MARK: - MidarBiometricPlugin: Capacitor Plugin gọi LocalAuthentication trực tiếp từ JS
// Giải quyết triệt để vấn đề WebAuthn bị chặn trong WKWebView trỏ Remote URL
@objc(MidarBiometricPlugin)
public class MidarBiometricPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "MidarBiometricPlugin"
    public let jsName = "MidarBiometric"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "isAvailable", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "authenticate", returnType: CAPPluginReturnPromise)
    ]

    // ==========================================
    // JS gọi: Capacitor.Plugins.MidarBiometric.isAvailable()
    // ==========================================
    @objc func isAvailable(_ call: CAPPluginCall) {
        let context = LAContext()
        var error: NSError?
        let available = context.canEvaluatePolicy(.deviceOwnerAuthenticationWithBiometrics, error: &error)

        if available {
            var biometryType = "fingerprint"
            if #available(iOS 11.0, *) {
                switch context.biometryType {
                case .faceID:
                    biometryType = "face"
                case .touchID:
                    biometryType = "fingerprint"
                case .opticID:
                    biometryType = "fingerprint"
                @unknown default:
                    biometryType = "fingerprint"
                }
            }
            call.resolve([
                "isAvailable": true,
                "biometryType": biometryType,
                "errorCode": NSNull()
            ])
        } else {
            let errorCode = error?.code ?? 0
            call.resolve([
                "isAvailable": false,
                "biometryType": "none",
                "errorCode": errorCode
            ])
        }
    }

    // ==========================================
    // JS gọi: Capacitor.Plugins.MidarBiometric.authenticate({ reason: "..." })
    // ==========================================
    @objc func authenticate(_ call: CAPPluginCall) {
        let reason = call.getString("reason") ?? "Xác thực để mở khóa Midar Manager"

        let context = LAContext()
        context.localizedCancelTitle = "Hủy"
        context.localizedFallbackTitle = "Nhập mật mã"

        var policyError: NSError?
        guard context.canEvaluatePolicy(.deviceOwnerAuthenticationWithBiometrics, error: &policyError) else {
            call.reject("BIOMETRIC_NOT_AVAILABLE", nil, policyError)
            return
        }

        context.evaluatePolicy(.deviceOwnerAuthenticationWithBiometrics, localizedReason: reason) { success, authError in
            DispatchQueue.main.async {
                if success {
                    call.resolve(["verified": true])
                } else {
                    let errMsg = authError?.localizedDescription ?? "Xác thực thất bại"
                    call.reject("BIOMETRIC_FAILED", errMsg, authError as NSError?)
                }
            }
        }
    }
}
