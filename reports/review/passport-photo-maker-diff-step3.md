# passport-photo-maker source diff (step3)
Only src/passport-photo-maker.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/passport-photo-maker.html
+++ after/src/passport-photo-maker.html
@@ -721,5 +721,5 @@
     const state = {
       fileName: "",
-      img: null,           // decoded Image (dropped after the working copy is drawn)
+      img: null,           // decoded original Image, kept for full-resolution export; cleared on Reset
       srcCanvas: null,     // working copy of the source, longest side <= MAX_SOURCE_DIM
       srcW: 0,             // working source width in px
@@ -729,4 +729,5 @@
       oriented: null,      // oriented canvas (rotation + flip applied), working size
       mask: null,          // mask canvas in oriented working px: alpha 1 = background (erase)
+      maskBase: null,      // canvas holding strokes that fell off the 60-step undo list (kept in the picture)
       strokes: [],         // committed brush strokes, oldest first
       redo: [],            // undone strokes, newest last
@@ -862,4 +863,5 @@
       m.height = state.oriented ? state.oriented.height : 0;
       state.mask = m;
+      state.maskBase = null;
       state.strokes = [];
       state.redo = [];
@@ -918,5 +920,5 @@
      * Redraw the whole mask from the committed stroke list.
      * @returns {void}
-     * EDGE: called after undo or redo; clears the mask first.
+     * EDGE: called after undo or redo; clears the mask first, then draws the baked base (strokes older than the undo list).
      * WHY: replaying strokes keeps undo simple and exact.
      */
@@ -924,4 +926,5 @@
       const g = maskCtx();
       g.clearRect(0, 0, state.mask.width, state.mask.height);
+      if (state.maskBase) g.drawImage(state.maskBase, 0, 0);
       for (let i = 0; i < state.strokes.length; i += 1) drawStrokeOnMask(g, state.strokes[i]);
       if (state.current) drawStrokeOnMask(g, state.current);
@@ -1061,4 +1064,5 @@
       g.drawImage(img, 0, 0, state.srcW, state.srcH);
       state.srcCanvas = c;
+      state.img = img;
       state.rotation = 0;
       state.flip = false;
@@ -1102,5 +1106,7 @@
       state.tool = "move";
       if (state.mask) { state.mask.width = 0; state.mask.height = 0; }
+      if (state.maskBase) { state.maskBase.width = 0; state.maskBase.height = 0; }
       state.mask = null;
+      state.maskBase = null;
       const cv = $("preview");
       cv.width = 0;
@@ -1188,5 +1194,5 @@
      * @returns {HTMLCanvasElement} finished photo canvas.
      * EDGE: JPG fills white behind the photo; PNG keeps alpha in transparent mode; Keep Original ignores the mask.
-     * WHY: export uses the original working pixels at full target size, never the preview.
+     * WHY: export draws the original full-resolution image (not the 2000 px working copy) at target size, never the preview.
      */
     function renderPhotoCanvas(fmt) {
@@ -1205,5 +1211,13 @@
       lg.imageSmoothingEnabled = true;
       lg.imageSmoothingQuality = "high";
-      lg.drawImage(state.oriented, crop.x, crop.y, crop.cropW, crop.cropH, 0, 0, W, H);
+      // Draw the full-resolution original through the same rotate/flip/crop transform as the oriented working copy.
+      lg.save();
+      lg.scale(W / crop.cropW, H / crop.cropH);
+      lg.translate(-crop.x, -crop.y);
+      lg.translate(crop.orientedW / 2, crop.orientedH / 2);
+      lg.rotate(crop.rotation * Math.PI / 180);
+      if (state.flip) lg.scale(-1, 1);
+      lg.drawImage(state.img || state.srcCanvas, -state.srcW / 2, -state.srcH / 2, state.srcW, state.srcH);
+      lg.restore();
       if (state.bgMode !== "keep" && state.mask.width > 0) {
         lg.globalCompositeOperation = "destination-out";
@@ -1557,5 +1571,5 @@
      * @param {PointerEvent} ev - pointerup or pointercancel event.
      * @returns {void}
-     * EDGE: the finished stroke goes into the undo list (capped at UNDO_MAX) and clears redo history.
+     * EDGE: the finished stroke goes into the undo list (capped at UNDO_MAX; the oldest is baked into maskBase, not lost) and clears redo history.
      * WHY: undo only steps between finished strokes.
      */
@@ -1563,5 +1577,12 @@
       if (state.current) {
         state.strokes.push(state.current);
-        if (state.strokes.length > UNDO_MAX) state.strokes.shift();
+        if (state.strokes.length > UNDO_MAX) {
+          if (!state.maskBase) {
+            state.maskBase = document.createElement("canvas");
+            state.maskBase.width = state.mask.width;
+            state.maskBase.height = state.mask.height;
+          }
+          drawStrokeOnMask(state.maskBase.getContext("2d"), state.strokes.shift());
+        }
         state.redo = [];
         state.current = null;
```
