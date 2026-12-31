# qr-code-scanner source diff (step3)
Only src/qr-code-scanner.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/qr-code-scanner.html
+++ after/src/qr-code-scanner.html
@@ -10930,5 +10930,5 @@
       // [SEC:state]
       /* Memory-only page state: no storage, no cookies. */
-      var state = { busy: false, cameraStream: null, scanTimer: null, lastFile: null, lastUrl: "", lastHost: "" };
+      var state = { busy: false, cameraStream: null, scanTimer: null, lastFile: null, lastUrl: "", lastHost: "", camToken: 0 };
 
       /**
@@ -11034,5 +11034,5 @@
        */
       async function decodeAny(source, width, height, inverted, edges) {
-        var native = await tryNative(source);
+        var native = inverted ? await tryNative(source) : null;
         if (native !== null) return { ok: true, text: native };
         return decodeWithJsQR(source, width, height, inverted, edges);
@@ -11321,4 +11321,5 @@
         }
         $("camera-start").disabled = true;
+        var token = ++state.camToken;
         var stream;
         try {
@@ -11330,4 +11331,9 @@
           else if (name === "NotFoundError" || name === "OverconstrainedError") setStatus(MSG.cameraUnavailable, "err");
           else setStatus(MSG.cameraFailed, "err");
+          return;
+        }
+        if (token !== state.camToken || isImageTab() || document.hidden) {
+          stream.getTracks().forEach(function (track) { track.stop(); });
+          if (token === state.camToken) $("camera-start").disabled = false;
           return;
         }
@@ -11350,4 +11356,5 @@
        */
       function stopCamera(announce) {
+        state.camToken++;
         if (state.scanTimer !== null) { clearInterval(state.scanTimer); state.scanTimer = null; }
         if (state.cameraStream) {
```
