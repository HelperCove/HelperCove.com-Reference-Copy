# document-scanner source diff (step3)
Only src/document-scanner.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/document-scanner.html
+++ after/src/document-scanner.html
@@ -964,4 +964,7 @@
       var nextId = 1;
       var stream = null;         // active camera MediaStream
+      var cameraToken = 0;       // bumped on stop/reset so a late getUserMedia result is discarded
+      var cameraStarting = false; // true while a camera request is pending
+      var projectGen = 0;        // bumped on reset so late uploads are dropped
       var processing = false;    // true while a PDF export runs
       var cancelRequested = false;
@@ -1071,4 +1074,12 @@
        */
       function canvasToJpegBlob(canvas, quality) {
+        // White fill so transparent PNG/WebP areas become white, not black (spec).
+        var flat = document.createElement("canvas");
+        flat.width = canvas.width; flat.height = canvas.height;
+        var fctx = flat.getContext("2d");
+        fctx.fillStyle = "#ffffff";
+        fctx.fillRect(0, 0, flat.width, flat.height);
+        fctx.drawImage(canvas, 0, 0);
+        canvas = flat;
         return new Promise(function (resolve, reject) {
           canvas.toBlob(function (blob) {
@@ -1218,4 +1229,5 @@
         if (!files.length) return;
         var errors = [];
+        var gen = projectGen;
         for (var i = 0; i < files.length; i++) {
           var file = files[i];
@@ -1235,4 +1247,6 @@
             setStatus(fmt(MSG.reading, file.name || "image"));
             var canvas = await fileToCanvas(file);
+            if (gen !== projectGen) return;
+            if (pages.length >= Warp.MAX_PAGES) { errors.push(MSG.maxPages); break; }
             addPageFromCanvas(canvas, file.name || (MSG.pageWord + " " + (pages.length + 1)));
           } catch (e) {
@@ -1257,15 +1271,28 @@
           return;
         }
+        if (cameraStarting || stream) return;
+        cameraStarting = true;
+        var token = ++cameraToken;
+        var local = null;
         try {
-          stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false });
+          local = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false });
+          if (token !== cameraToken) { local.getTracks().forEach(function (t) { t.stop(); }); return; }
+          stream = local;
           els.cameraVideo.srcObject = stream;
           await els.cameraVideo.play();
+          if (token !== cameraToken) return;
           els.cameraPanel.hidden = false;
           els.cameraBtn.hidden = true;
           setStatus(MSG.cameraReady);
         } catch (e) {
-          stream = null;
-          els.cameraPanel.hidden = true;
-          showErrors([MSG.cameraDenied]);
+          if (local) { local.getTracks().forEach(function (t) { t.stop(); }); }
+          if (token === cameraToken) {
+            stream = null;
+            els.cameraVideo.srcObject = null;
+            els.cameraPanel.hidden = true;
+            showErrors([MSG.cameraDenied]);
+          }
+        } finally {
+          cameraStarting = false;
         }
       }
@@ -1277,4 +1304,5 @@
        */
       function stopCamera() {
+        cameraToken++;
         if (stream) {
           stream.getTracks().forEach(function (t) { t.stop(); });
@@ -1483,4 +1511,22 @@
             btn.addEventListener("pointercancel", up);
           });
+          btn.addEventListener("keydown", function (e) {
+            var dx = 0, dy = 0;
+            if (processing) return;
+            if (e.key === "ArrowLeft") dx = -1; else if (e.key === "ArrowRight") dx = 1;
+            else if (e.key === "ArrowUp") dy = -1; else if (e.key === "ArrowDown") dy = 1;
+            else return;
+            e.preventDefault();
+            var step = e.shiftKey ? 10 : 1; // px in source pixels; Shift moves 10
+            var cur = page.corners[key];
+            page.corners[key] = {
+              x: Math.round(Math.max(0, Math.min(page.width, cur.x + dx * step)) * 10) / 10,
+              y: Math.round(Math.max(0, Math.min(page.height, cur.y + dy * step)) * 10) / 10
+            };
+            processPage(page);
+            renderAll();
+            var again = els.handleLayer.children[CORNER_KEYS.indexOf(key)];
+            if (again && again.focus) again.focus();
+          });
           els.handleLayer.appendChild(btn);
         });
@@ -1629,4 +1675,5 @@
         disarmReset();
         stopCamera();
+        projectGen++;
         pages = [];
         selectedId = null;
@@ -1830,5 +1877,5 @@
        * WHY: the camera indicator must not stay on after leaving the page.
        */
-      function onLeavePage() { if (stream) stopCamera(); }
+      function onLeavePage() { if (stream || cameraStarting) stopCamera(); }
       els.cameraBtn.addEventListener("click", onCameraClick);
       els.uploadBtn.addEventListener("click", onUploadClick);
@@ -1846,5 +1893,5 @@
       els.filterSelect.addEventListener("change", onFilterChange);
       window.addEventListener("pagehide", onLeavePage);
-      document.addEventListener("visibilitychange", function () { if (document.hidden && stream) stopCamera(); });
+      document.addEventListener("visibilitychange", function () { if (document.hidden && (stream || cameraStarting)) stopCamera(); });
       document.addEventListener("keydown", onKeyDown);
       renderAll();
```
