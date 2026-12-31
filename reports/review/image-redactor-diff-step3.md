# image-redactor source diff (step3)
Only src/image-redactor.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/image-redactor.html
+++ after/src/image-redactor.html
@@ -301,5 +301,5 @@
        * @returns {{ok:boolean, megapixels?:number, error?:string}} ok plus megapixels, or the error text.
        * EDGE: non-finite or non-positive sizes are rejected as too large.
-       * WHY: 6000 px and 36 MP keep canvas memory bounded (spec test 1).
+       * WHY: 6000 px and 36 MP keep canvas memory bounded; exactly 36 MP is rejected (spec test 1).
        */
       function validateImageSize(w, h) {
@@ -307,5 +307,5 @@
           return { ok: false, error: MSG.tooLarge };
         }
-        if (w > LIMITS.MAX_DIM || h > LIMITS.MAX_DIM || w * h > LIMITS.MAX_PIXELS) {
+        if (w > LIMITS.MAX_DIM || h > LIMITS.MAX_DIM || w * h >= LIMITS.MAX_PIXELS) {
           return { ok: false, error: MSG.tooLarge };
         }
@@ -323,5 +323,6 @@
        */
       function clampBox(box, W, H) {
-        if (!box || typeof box.x !== "number" || typeof box.y !== "number" || typeof box.w !== "number" || typeof box.h !== "number") {
+        if (!box || typeof box.x !== "number" || typeof box.y !== "number" || typeof box.w !== "number" || typeof box.h !== "number" ||
+            !isFinite(box.x) || !isFinite(box.y) || !isFinite(box.w) || !isFinite(box.h) || !isFinite(W) || !isFinite(H)) {
           return { ok: false, error: "invalid box" };
         }
@@ -1156,4 +1157,25 @@
 
       // [SEC:events-style]
+      var sliderSnap = false;
+
+      /**
+       * Save one undo step per slider drag when a selected mark is edited.
+       * @returns {void}
+       * EDGE: later input events in the same drag add no more steps; the slider "change" event re-arms it.
+       * WHY: Undo then reverts the slider edit, and pushUndo clears Redo so it cannot overwrite a newer edit.
+       */
+      function sliderUndo() {
+        if (sliderSnap) { return; }
+        sliderSnap = true;
+        pushUndo();
+      }
+
+      /**
+       * Event handler: slider "change" -> the next slider drag gets its own undo step.
+       * @returns {void}
+       * WHY: one drag is one undoable edit.
+       */
+      function onSliderDone() { sliderSnap = false; }
+
       /**
        * Event handler: #styleSel change -> sets the style for new marks or the selected mark.
@@ -1192,5 +1214,5 @@
         if (state.style !== "black") { state.strengthBy[state.style] = val; }
         var sel = getSelected();
-        if (sel && sel.mode !== "black") { sel.strength = val; }
+        if (sel && sel.mode !== "black") { sliderUndo(); sel.strength = val; }
         $("strengthVal").textContent = String(val);
         render();
@@ -1207,5 +1229,5 @@
         state.brushRadius = val;
         var sel = getSelected();
-        if (sel && sel.type === "brush") { sel.radius = val; }
+        if (sel && sel.type === "brush") { sliderUndo(); sel.radius = val; }
         $("brushVal").textContent = String(val);
         render();
@@ -1418,4 +1440,6 @@
       $("strengthRange").addEventListener("input", onStrengthInput);
       $("brushRange").addEventListener("input", onBrushInput);
+      $("strengthRange").addEventListener("change", onSliderDone);
+      $("brushRange").addEventListener("change", onSliderDone);
       $("zoomRange").addEventListener("input", function () { setZoom(Number(this.value)); });
       $("fitBtn").addEventListener("click", function () { fitView(); });
```
