# qr-code-generator source diff (step3)
Only src/qr-code-generator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/qr-code-generator.html
+++ after/src/qr-code-generator.html
@@ -2572,4 +2572,6 @@
     const FILE_NAMES = { text: { png: "qr-code.png", svg: "qr-code.svg" }, wifi: { png: "wifi-qr-code.png", svg: "wifi-qr-code.svg" } };
     const MAX_TEXT_CHARS = 8000;     // textarea maxlength (characters); the byte cap is checked before any big loop
+    const MAX_WIFI_CHARS = 512;      // SSID and password maxlength (characters); applied to the inputs at start-up
+    const MAX_SVG_SCALE = 32;        // largest SVG pixels-per-module accepted by svgFor
 
     // [SEC:messages]
@@ -2758,5 +2760,5 @@
       const size = matrix.length;
       const total = moduleTotal(size);
-      const s = Math.min(32, Math.max(1, Math.floor(Number(scale) || 8)));
+      const s = Math.min(MAX_SVG_SCALE, Math.max(1, Math.floor(Number(scale) || 8)));
       const parts = [];
       for (let r = 0; r < size; r++) {
@@ -3196,4 +3198,7 @@
       document.addEventListener("keydown", onEscapeKey);
 
+      els.textInput.maxLength = MAX_TEXT_CHARS;
+      els.ssidInput.maxLength = MAX_WIFI_CHARS;
+      els.passwordInput.maxLength = MAX_WIFI_CHARS;
       syncPasswordState();
       setMode("text");
```
