# qr-code-scanner source diff (r1)
Only src/qr-code-scanner.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/qr-code-scanner.html
+++ after/src/qr-code-scanner.html
@@ -11344,4 +11344,5 @@
         $("camera-stop").disabled = false;
         try { await video.play(); } catch (e) { /* the scan loop still reads the current frame */ }
+        if (token !== state.camToken || state.scanTimer !== null) return;
         setStatus(MSG.cameraOn, "ok");
         state.scanTimer = setInterval(scanFrame, SCAN_INTERVAL_MS);
@@ -11378,5 +11379,5 @@
        */
       function onVisibilityChange(ev) {
-        if (document.hidden && state.cameraStream) stopCamera(true);
+        if (document.hidden) stopCamera(!!state.cameraStream);
       }
 
```
