# color-picker source diff (step3)
Only src/color-picker.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/color-picker.html
+++ after/src/color-picker.html
@@ -181,5 +181,5 @@
               </div>
               <div class="canvas-wrap" id="canvasWrap">
-                <canvas id="previewCanvas" width="0" height="0" aria-label="Loaded image preview. Click or tap to pick an exact pixel color."></canvas>
+                <canvas id="previewCanvas" width="0" height="0" tabindex="0" aria-label="Loaded image preview. Click or tap to pick an exact pixel color, or use the arrow keys (Shift for 10 pixels)."></canvas>
                 <span class="pick-marker" id="pickMarker" hidden aria-hidden="true"></span>
               </div>
@@ -278,4 +278,5 @@
     const MAX_DIMENSION = 10000;       // px, longest allowed image side
     const MAX_PIXELS = 25000000;       // px, 25 megapixels per image
+    const MAX_FILE_BYTES = 52428800;   // bytes, 50 MB per file, checked before decode
     const MAX_COLORS = 8;              // swatches in the dominant palette
     const MIN_ALPHA = 16;              // alpha 0-255; pixels below this are treated as invisible
@@ -308,4 +309,5 @@
       fileHeic: "HEIC and HEIF photos are not supported here. Export or convert the photo to JPG or PNG, then try again.",
       fileUnsupported: "Unsupported file type. Use a PNG, JPG, WebP, GIF, BMP, or AVIF image.",
+      fileBig: "That file is larger than 50 MB. Use a smaller image.",
       fileOne: "Please choose or drop one image at a time.",
       tooLarge: "This image is too large to process safely in the browser. Use an image up to 25 megapixels and 10,000 pixels on a side.",
@@ -575,4 +577,5 @@
       var type = String(mimeType || "").toLowerCase();
       if (size === 0) return { ok: false, reason: MSG.fileEmpty };
+      if (size > MAX_FILE_BYTES) return { ok: false, reason: MSG.fileBig };
       if (type === "image/svg+xml" || /\.svg$/i.test(fileName)) return { ok: false, reason: MSG.fileSvg };
       if (type === "image/heic" || type === "image/heif" || /\.(heic|heif)$/i.test(fileName)) return { ok: false, reason: MSG.fileHeic };
@@ -1353,12 +1356,45 @@
       var pos = mapPointerToPixel(event.clientX, event.clientY, rect, state.naturalWidth, state.naturalHeight);
       if (!pos) return;
+      pickPixelAt(pos.x, pos.y);
+    }
+
+    /**
+     * Read one pixel by natural-image coordinates and show it.
+     * @param {number} x - integer column, 0 to width-1.
+     * @param {number} y - integer row, 0 to height-1.
+     * @returns {void}
+     * EDGE: a blocked canvas read leaves the panel unchanged and shows an error.
+     * WHY: click and arrow keys share one read path.
+     */
+    function pickPixelAt(x, y) {
       try {
         var context = el.previewCanvas.getContext("2d", { willReadFrequently: true });
-        var data = context.getImageData(pos.x, pos.y, 1, 1).data;
-        state.picked = { r: data[0], g: data[1], b: data[2], a: data[3], x: pos.x, y: pos.y };
+        var data = context.getImageData(x, y, 1, 1).data;
+        state.picked = { r: data[0], g: data[1], b: data[2], a: data[3], x: x, y: y };
         renderPicked();
       } catch (error) {
         setStatus(MSG.pixelReadFail, "err");
       }
+    }
+
+    /**
+     * Move the picked pixel with arrow keys (Shift = 10 px steps); first key picks the center.
+     * @param {KeyboardEvent} event - keydown on #previewCanvas.
+     * @returns {void}
+     * EDGE: no image, other keys, or edges clamp and do nothing harmful.
+     * WHY: keyboard users need the exact-pixel picker too.
+     */
+    function handleCanvasKey(event) {
+      if (!state.naturalWidth || !state.naturalHeight) return;
+      var step = event.shiftKey ? 10 : 1;
+      var dx = event.key === "ArrowRight" ? step : event.key === "ArrowLeft" ? -step : 0;
+      var dy = event.key === "ArrowDown" ? step : event.key === "ArrowUp" ? -step : 0;
+      if (!dx && !dy) return;
+      event.preventDefault();
+      var x = state.picked ? state.picked.x + dx : Math.floor(state.naturalWidth / 2);
+      var y = state.picked ? state.picked.y + dy : Math.floor(state.naturalHeight / 2);
+      x = Math.max(0, Math.min(state.naturalWidth - 1, x));
+      y = Math.max(0, Math.min(state.naturalHeight - 1, y));
+      pickPixelAt(x, y);
     }
 
@@ -1617,4 +1653,5 @@
     function bindPickEvents() {
       el.previewCanvas.addEventListener("click", handleCanvasPick);
+      el.previewCanvas.addEventListener("keydown", handleCanvasKey);
       el.pickResult.addEventListener("click", function (event) {
         var button = event.target && event.target.closest ? event.target.closest("button[data-copy-value]") : null;
```
