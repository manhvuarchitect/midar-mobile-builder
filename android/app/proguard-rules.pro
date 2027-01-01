# Add project specific ProGuard rules here.
# You can control the set of applied configuration files using the
# proguardFiles setting in build.gradle.

# Midar Biometric Plugin & Capacitor reflection keep rules
-keep class vn.midar.manager.MidarBiometricPlugin { *; }
-keepclassmembers class vn.midar.manager.MidarBiometricPlugin {
    public *;
}
-keep class androidx.biometric.** { *; }
