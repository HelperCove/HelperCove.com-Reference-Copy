# layered-image-editor source diff (r1)
Only src/layered-image-editor.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/layered-image-editor.html
+++ after/src/layered-image-editor.html
@@ -3519,5 +3519,5 @@
     } catch (err) { setStatus('Could not save the project file.'); }
   }
-  var PROJECT_MAX_BYTES = 80 * 1024 * 1024, PROJECT_MAX_ENTRY = 64 * 1024 * 1024, PROJECT_MAX_EXPANDED = 256 * 1024 * 1024, PROJECT_MAX_LAYERS = 100, PROJECT_MAX_PIXELS = 400 * 1024 * 1024;
+  var PROJECT_MAX_BYTES = 80 * 1024 * 1024, PROJECT_MAX_ENTRY = 64 * 1024 * 1024, PROJECT_MAX_EXPANDED = 256 * 1024 * 1024, PROJECT_MAX_LAYERS = 100, PROJECT_MAX_PIXELS = 400 * 1024 * 1024, PROJECT_MAX_ENTRIES = 256, PROJECT_MAX_JSON = 8 * 1024 * 1024, PROJECT_MAX_IMAGE_PIXELS = 60 * 1024 * 1024;
   /**
    * Read the pixel count (width x height) from a PNG header without decoding it.
@@ -3546,24 +3546,47 @@
     if (file.size > PROJECT_MAX_BYTES) { setStatus('This project file is larger than 80 MB.'); return; }
     file.arrayBuffer().then(function (buf) {
-      var budget = 0;
-      var files = fflate.unzipSync(new Uint8Array(buf), { filter: function (f) { budget += f.originalSize; return f.originalSize <= PROJECT_MAX_ENTRY && budget <= PROJECT_MAX_EXPANDED; } });
-      if (!files['project.json']) throw new Error('no project.json');
+      var budget = 0, entries = 0, bad = false;
+      var files = fflate.unzipSync(new Uint8Array(buf), { filter: function (f) {
+        entries++;
+        // A stored entry must have equal sizes; a forged originalSize is charged at the larger of both sizes.
+        if (f.compression === 0 && f.size !== f.originalSize) bad = true;
+        var cost = Math.max(f.size, f.originalSize);
+        budget += cost;
+        if (entries > PROJECT_MAX_ENTRIES || cost > PROJECT_MAX_ENTRY || budget > PROJECT_MAX_EXPANDED) bad = true;
+        return !bad;
+      } });
+      if (bad) throw new Error('project too large');
+      var actual = 0;
+      Object.keys(files).forEach(function (k) { actual += files[k].length; if (files[k].length > PROJECT_MAX_ENTRY || actual > PROJECT_MAX_EXPANDED) throw new Error('project too large'); });
+      if (!files['project.json'] || files['project.json'].length > PROJECT_MAX_JSON) throw new Error('no project.json');
       var json = JSON.parse(fflate.strFromU8(files['project.json']));
       var check = LE.validateProject(json);
       if (!check.ok) throw new Error(check.error);
-      if (!(isFinite(json.width) && isFinite(json.height) && json.width % 1 === 0 && json.height % 1 === 0 && json.width * json.height <= 60 * 1024 * 1024 && json.layers.length <= PROJECT_MAX_LAYERS)) throw new Error('project too large');
+      if (!(typeof json.width === 'number' && typeof json.height === 'number' && isFinite(json.width) && isFinite(json.height) && json.width % 1 === 0 && json.height % 1 === 0 && json.width > 0 && json.height > 0 && json.width * json.height <= 60 * 1024 * 1024 && Array.isArray(json.layers) && json.layers.length > 0 && json.layers.length <= PROJECT_MAX_LAYERS)) throw new Error('project too large');
       var pixelBudget = 0;
-      return Promise.all(json.layers.map(function (ML) {
+      // Validate every layer's metadata and every PNG header before any decode starts.
+      var jobs = json.layers.map(function (ML) {
+        if (!ML || typeof ML !== 'object') throw new Error('bad layer');
         var pngBytes = files[ML.file || ('layers/' + ML.id + '.png')];
         if (!pngBytes) throw new Error('missing layer');
-        pixelBudget += pngPixels(pngBytes) + (ML.maskFile && files[ML.maskFile] ? pngPixels(files[ML.maskFile]) : 0);
+        var maskBytes = ML.maskFile ? files[ML.maskFile] : null;
+        var px = pngPixels(pngBytes), mpx = maskBytes ? pngPixels(maskBytes) : 0;
+        if (px > PROJECT_MAX_IMAGE_PIXELS || mpx > PROJECT_MAX_IMAGE_PIXELS) throw new Error('project too large');
+        pixelBudget += px + mpx;
         if (pixelBudget > PROJECT_MAX_PIXELS) throw new Error('project too large');
         ML.opacity = typeof ML.opacity === 'number' && isFinite(ML.opacity) ? clamp(ML.opacity, 0, 1) : 1;
         if (LE.BLEND_MODES.indexOf(ML.blendMode) < 0) ML.blendMode = 'normal';
-        return bytesToCanvas(pngBytes).then(function (c) {
-          var maskBytes = ML.maskFile ? files[ML.maskFile] : null;
-          return maskBytes ? bytesToCanvas(maskBytes).then(function (m) { return { canvas: c, mask: m }; }) : { canvas: c, mask: null };
+        return { png: pngBytes, mask: maskBytes };
+      });
+      // Decode one layer at a time so concurrent canvas allocation stays bounded.
+      var decoded = [];
+      return jobs.reduce(function (chain, job) {
+        return chain.then(function () {
+          if (seq !== view.loadSeq) throw new Error('stale');
+          return bytesToCanvas(job.png).then(function (c) {
+            return job.mask ? bytesToCanvas(job.mask).then(function (m) { decoded.push({ canvas: c, mask: m }); }) : decoded.push({ canvas: c, mask: null });
+          });
         });
-      })).then(function (canvases) {
+      }, Promise.resolve()).then(function () { return decoded; }).then(function (canvases) {
         if (seq !== view.loadSeq) return;
         doc = { width: json.width, height: json.height, layers: [], activeId: json.activeId, selection: null };
```
