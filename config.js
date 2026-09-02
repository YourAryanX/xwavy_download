export const CONFIG = {
  appName: "xWavy",
  appVersion: "1.0.0", // Fallback version
  // Fallback link to the releases page if GitHub API fetch fails
  apkPath: "https://github.com/YourAryanX/xwavy_download/releases/latest",
  apkSize: "-- MB", // Fallback size
  minAndroidVersion: "Android 8.0+", // Based on standard Android targets
  features: [
    {
      icon: "fa-solid fa-wand-magic-sparkles",
      title: "AI Audio Enhancement",
      description: "Process your voice securely in the cloud to achieve studio-like quality."
    },
    {
      icon: "fa-solid fa-ear-listen",
      title: "Noise Reduction",
      description: "Automatically remove background noise and isolate your vocals."
    },
    {
      icon: "fa-solid fa-microphone-lines",
      title: "Clear Voice Recording",
      description: "Record audio directly in the app or import existing files."
    },
    {
      icon: "fa-solid fa-sliders",
      title: "Compare Instantly",
      description: "Hear the difference with our seamless before/after comparison tool."
    },
    {
      icon: "fa-solid fa-cloud-arrow-up",
      title: "Audio Export",
      description: "Save or export your enhanced audio files back to your device."
    },
    {
      icon: "fa-solid fa-shield-halved",
      title: "Secure Account System",
      description: "Login securely with Firebase Email/Password or Google Sign-In."
    }
  ]
};
