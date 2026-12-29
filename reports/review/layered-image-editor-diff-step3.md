# layered-image-editor source diff (step3)
Only src/layered-image-editor.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/layered-image-editor.html
+++ after/src/layered-image-editor.html
@@ -3519,4 +3519,18 @@
     } catch (err) { setStatus('Could not save the project file.'); }
   }
+  var PROJECT_MAX_BYTES = 80 * 1024 * 1024, PROJECT_MAX_ENTRY = 64 * 1024 * 1024, PROJECT_MAX_EXPANDED = 256 * 1024 * 1024, PROJECT_MAX_LAYERS = 100, PROJECT_MAX_PIXELS = 400 * 1024 * 1024;
+  /**
+   * Read the pixel count (width x height) from a PNG header without decoding it.
+   * @param {Uint8Array} u8 - PNG bytes from a project ZIP entry.
+   * @returns {number} Pixel count, or Infinity when the bytes are not a PNG header.
+   * EDGE: short or foreign bytes return Infinity so the project is rejected.
+   * WHY: lets openProjectFile budget memory before any canvas is allocated.
+   */
+  function pngPixels(u8) {
+    if (!u8 || u8.length < 24 || u8[1] !== 0x50 || u8[2] !== 0x4E || u8[3] !== 0x47) return Infinity;
+    var w = ((u8[16] << 24) | (u8[17] << 16) | (u8[18] << 8) | u8[19]) >>> 0;
+    var h = ((u8[20] << 24) | (u8[21] << 16) | (u8[22] << 8) | u8[23]) >>> 0;
+    return w * h;
+  }
   /**
    * Read a .hcimage ZIP, validate its project.json and restore the layers and masks.
@@ -3530,12 +3544,21 @@
     setStatus('Opening project ' + file.name + '…');
     var seq = ++view.loadSeq;
+    if (file.size > PROJECT_MAX_BYTES) { setStatus('This project file is larger than 80 MB.'); return; }
     file.arrayBuffer().then(function (buf) {
-      var files = fflate.unzipSync(new Uint8Array(buf));
+      var budget = 0;
+      var files = fflate.unzipSync(new Uint8Array(buf), { filter: function (f) { budget += f.originalSize; return f.originalSize <= PROJECT_MAX_ENTRY && budget <= PROJECT_MAX_EXPANDED; } });
+      if (!files['project.json']) throw new Error('no project.json');
       var json = JSON.parse(fflate.strFromU8(files['project.json']));
       var check = LE.validateProject(json);
       if (!check.ok) throw new Error(check.error);
+      if (!(isFinite(json.width) && isFinite(json.height) && json.width % 1 === 0 && json.height % 1 === 0 && json.width * json.height <= 60 * 1024 * 1024 && json.layers.length <= PROJECT_MAX_LAYERS)) throw new Error('project too large');
+      var pixelBudget = 0;
       return Promise.all(json.layers.map(function (ML) {
         var pngBytes = files[ML.file || ('layers/' + ML.id + '.png')];
         if (!pngBytes) throw new Error('missing layer');
+        pixelBudget += pngPixels(pngBytes) + (ML.maskFile && files[ML.maskFile] ? pngPixels(files[ML.maskFile]) : 0);
+        if (pixelBudget > PROJECT_MAX_PIXELS) throw new Error('project too large');
+        ML.opacity = typeof ML.opacity === 'number' && isFinite(ML.opacity) ? clamp(ML.opacity, 0, 1) : 1;
+        if (LE.BLEND_MODES.indexOf(ML.blendMode) < 0) ML.blendMode = 'normal';
         return bytesToCanvas(pngBytes).then(function (c) {
           var maskBytes = ML.maskFile ? files[ML.maskFile] : null;
```
