# powerpoint-to-pdf source diff (step3)
Only src/powerpoint-to-pdf.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/powerpoint-to-pdf.html
+++ after/src/powerpoint-to-pdf.html
@@ -268,5 +268,8 @@
   DEFAULT_INSET_LR: 91440,
   DEFAULT_INSET_TB: 45720,
-  LINE_HEIGHT_FACTOR: 1.2
+  LINE_HEIGHT_FACTOR: 1.2,
+  MAX_TABLE_COLS: 100,
+  MAX_IMAGE_PIXELS: 40000000,
+  MAX_IMAGE_TOTAL_PIXELS: 120000000
 };
 
@@ -1790,5 +1793,5 @@
   if (grid) {
     var gcs = children(grid, "gridCol");
-    for (var i = 0; i < gcs.length; i++) cols.push(numAttr(gcs[i], "w", 0));
+    for (var i = 0; i < gcs.length && i < LIMITS.MAX_TABLE_COLS; i++) cols.push(numAttr(gcs[i], "w", 0));
   }
   var rows = [];
@@ -1797,10 +1800,12 @@
     var cells = [];
     var tcEls = children(trEls[r], "tc");
-    for (var c = 0; c < tcEls.length; c++) {
+    for (var c = 0; c < tcEls.length && c < LIMITS.MAX_TABLE_COLS; c++) {
       var tc = tcEls[c];
       var tcPr = child(tc, "tcPr");
       var hMerge = tcPr ? attr(tcPr, "hMerge") : null;
       var vMerge = tcPr ? attr(tcPr, "vMerge") : null;
-      var span = tcPr ? Math.max(1, numAttr(tcPr, "gridSpan", 1)) : 1;
+      var spanRaw = tcPr ? numAttr(tcPr, "gridSpan", 1) : 1;
+      // [LIMIT] gridSpan is untrusted: whole number 1..MAX_TABLE_COLS so drawTable loops stay bounded.
+      var span = isFinite(spanRaw) ? Math.min(LIMITS.MAX_TABLE_COLS, Math.max(1, Math.floor(spanRaw))) : 1;
       var fill = tcPr ? parseFill(tcPr, ctx.theme, null) : null;
       var border = null;
@@ -2562,4 +2567,5 @@
     if (total > colCount) colCount = total;
   }
+  colCount = Math.min(colCount, LIMITS.MAX_TABLE_COLS * 2);
   if (!colCount) return;
   if (cols.length < colCount) {
@@ -2721,6 +2727,6 @@
    * @param {Object} files - package part map.
    * @returns {Promise<void>} resolves when every bitmap is decoded or failed.
-   * EDGE: undecodable or missing media resolve silently; the renderer draws a placeholder.
-   * WHY: canvas drawImage needs decoded bitmaps; createImageBitmap keeps decoding off the main thread.
+   * EDGE: undecodable, missing or over-budget media (> MAX_IMAGE_PIXELS each, > MAX_IMAGE_TOTAL_PIXELS together) resolve silently; the renderer draws a placeholder.
+   * WHY: canvas drawImage needs decoded bitmaps; images decode one at a time under a pixel budget so a small deck cannot exhaust memory.
    */
   function loadImages(slides, files) {
@@ -2732,12 +2738,79 @@
     });
     var paths = Object.keys(wanted);
-    return Promise.all(paths.map(function (p) {
-      if (state.imageBitmaps[p]) return Promise.resolve();
-      var bytes = files[p];
-      if (!bytes) return Promise.resolve();
-      return createImageBitmap(new Blob([bytes], { type: wanted[p] })).then(function (bmp) {
-        state.imageBitmaps[p] = bmp;
-      }).catch(function () { /* placeholder is drawn at render time */ });
-    }));
+    var total = 0;
+    var chain = Promise.resolve();
+    paths.forEach(function (p) {
+      chain = chain.then(function () {
+        if (state.imageBitmaps[p]) return null;
+        var bytes = files[p];
+        if (!bytes) return null;
+        var dims = imageDims(bytes);
+        if (dims && (dims.w * dims.h > LIMITS.MAX_IMAGE_PIXELS || total + dims.w * dims.h > LIMITS.MAX_IMAGE_TOTAL_PIXELS)) return null;
+        return createImageBitmap(new Blob([bytes], { type: wanted[p] })).then(function (bmp) {
+          var px = bmp.width * bmp.height;
+          if (px > LIMITS.MAX_IMAGE_PIXELS || total + px > LIMITS.MAX_IMAGE_TOTAL_PIXELS) {
+            if (bmp.close) bmp.close();
+            return;
+          }
+          total += px;
+          state.imageBitmaps[p] = bmp;
+        }).catch(function () { /* placeholder is drawn at render time */ });
+      });
+    });
+    return chain;
+  }
+
+  /**
+   * Read the pixel size from the header of a PNG, GIF, JPEG or WebP without decoding it.
+   * @param {Uint8Array} b - image bytes.
+   * @returns {{w:number,h:number}|null} size, or null when the format or header is not recognised.
+   * EDGE: truncated or odd headers return null; the caller then checks the size after decode.
+   * WHY: lets loadImages refuse a huge image before the browser allocates its pixels.
+   */
+  function imageDims(b) {
+    var n = b.length;
+    if (n >= 24 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4E && b[3] === 0x47) {
+      return { w: u32be(b, 16), h: u32be(b, 20) };
+    }
+    if (n >= 10 && b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46) {
+      return { w: b[6] | (b[7] << 8), h: b[8] | (b[9] << 8) };
+    }
+    if (n >= 30 && b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45) {
+      if (b[12] === 0x56 && b[13] === 0x50 && b[14] === 0x38 && b[15] === 0x58) {
+        return { w: 1 + (b[24] | (b[25] << 8) | (b[26] << 16)), h: 1 + (b[27] | (b[28] << 8) | (b[29] << 16)) };
+      }
+      if (b[15] === 0x4C) {
+        var v = (b[21] | (b[22] << 8) | (b[23] << 16) | (b[24] << 24)) >>> 0;
+        return { w: (v & 0x3FFF) + 1, h: ((v >>> 14) & 0x3FFF) + 1 };
+      }
+      if (b[15] === 0x20) return { w: (b[26] | (b[27] << 8)) & 0x3FFF, h: (b[28] | (b[29] << 8)) & 0x3FFF };
+      return null;
+    }
+    if (n >= 4 && b[0] === 0xFF && b[1] === 0xD8) {
+      var i = 2;
+      while (i + 9 < n) {
+        if (b[i] !== 0xFF) { i++; continue; }
+        var m = b[i + 1];
+        if (m === 0xFF) { i++; continue; }
+        if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) {
+          return { w: (b[i + 7] << 8) | b[i + 8], h: (b[i + 5] << 8) | b[i + 6] };
+        }
+        if (m === 0xD8 || m === 0x01 || (m >= 0xD0 && m <= 0xD7)) { i += 2; continue; }
+        i += 2 + ((b[i + 2] << 8) | b[i + 3]);
+      }
+    }
+    return null;
+  }
+
+  /**
+   * Read a 32-bit big-endian number.
+   * @param {Uint8Array} b - bytes.
+   * @param {number} i - offset, 0..b.length-4.
+   * @returns {number} unsigned value.
+   * EDGE: caller guarantees i+3 < b.length.
+   * WHY: PNG header fields are big-endian.
+   */
+  function u32be(b, i) {
+    return ((b[i] << 24) | (b[i + 1] << 16) | (b[i + 2] << 8) | b[i + 3]) >>> 0;
   }
 
```
