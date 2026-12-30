# kinetic-typography-studio source diff (step3)
Only src/kinetic-typography-studio.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/kinetic-typography-studio.html
+++ after/src/kinetic-typography-studio.html
@@ -309,5 +309,5 @@
      * @param {number} hi - highest allowed value.
      * @returns {number} v inside [lo, hi].
-     * EDGE: NaN gives hi? No: NaN fails both compares and returns NaN, so callers parse first.
+     * EDGE: NaN fails both compares and comes back as NaN, so callers check isFinite first.
      * WHY: every time and size input passes through one clamp helper.
      */
@@ -841,9 +841,13 @@
         draw();
         var mime = pickVideoMime();
-        var stream = canvas.captureStream(FPS);
+        var stream = null;
         var chunks = [];
         var rec;
-        try { rec = new MediaRecorder(stream, { mimeType: mime }); }
+        try {
+          stream = canvas.captureStream(FPS);
+          rec = new MediaRecorder(stream, { mimeType: mime });
+        }
         catch (e) {
+          if (stream) { try { stream.getTracks().forEach(function (tr) { tr.stop(); }); } catch (e5) {} }
           exporting = false;
           setBusy(false);
@@ -894,5 +898,14 @@
         };
         exportStart = (window.performance && performance.now) ? performance.now() : Date.now();
-        rec.start();
+        try { rec.start(); }
+        catch (e6) {
+          rec.onstop = null;
+          try { stream.getTracks().forEach(function (tr) { tr.stop(); }); } catch (e7) {}
+          exporting = false;
+          recorder = null;
+          setBusy(false);
+          setStatus(MSG.unsupported, "err");
+          return;
+        }
         setStatus(recordingText(0, state.duration), "");
         window.requestAnimationFrame(exportTick);
@@ -912,5 +925,5 @@
       $("kt-split").addEventListener("change", function () { state.split = $("kt-split").value; afterControlChange(); });
       $("kt-stagger").addEventListener("input", function () {
-        var v = parseFloat($("kt-stagger").value);
+        var v = Number($("kt-stagger").value);
         if (isFinite(v)) state.stagger = clamp(v, MIN_STAGGER, MAX_STAGGER);
         $("kt-stagger-val").textContent = state.stagger.toFixed(2) + " s";
@@ -918,5 +931,5 @@
       });
       $("kt-duration").addEventListener("input", function () {
-        var v = parseFloat($("kt-duration").value);
+        var v = Number($("kt-duration").value);
         if (isFinite(v)) state.duration = clamp(v, MIN_DURATION, MAX_DURATION);
         $("kt-duration-val").textContent = state.duration.toFixed(1) + " s";
@@ -924,5 +937,5 @@
       });
       $("kt-size").addEventListener("input", function () {
-        var v = parseFloat($("kt-size").value);
+        var v = Number($("kt-size").value);
         if (isFinite(v)) state.size = Math.round(clamp(v, MIN_SIZE, MAX_SIZE));
         $("kt-size-val").textContent = state.size + " px";
@@ -957,4 +970,6 @@
       });
       document.addEventListener("keydown", function (e) {
+        var tag = e.target && e.target.tagName ? e.target.tagName : "";
+        if (tag === "TEXTAREA" || tag === "INPUT" || tag === "SELECT") return;
         if (e.key === "Escape" && !exporting) $("kt-reset").click();
       });
```
