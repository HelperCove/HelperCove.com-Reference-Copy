# thumbnail-maker source diff (step3)
Only src/thumbnail-maker.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/thumbnail-maker.html
+++ after/src/thumbnail-maker.html
@@ -1384,5 +1384,5 @@
       if (!data || typeof data !== "object" || data.app !== APP_MARKER || !data.design) throw new Error(MSG.notProject);
       var design = normalizeDesign(data.design);
-      var images = {};
+      var images = Object.create(null);
       if (data.images && typeof data.images === "object") {
         var entries = Object.entries(data.images).slice(0, MAX_LAYERS + 1);
@@ -2279,5 +2279,5 @@
      * Decode every embedded image that is not decoded yet.
      * @returns {Promise<void>} resolves when all images were tried.
-     * EDGE: a broken embedded image is skipped (drawing skips missing images).
+     * EDGE: a broken embedded image, or one over the 12 MP cap, is skipped (drawing skips missing images).
      * WHY: after Import project, image layers need their decoded elements before the first draw.
      */
@@ -2289,4 +2289,5 @@
         try {
           var img = await loadImageFromSrc(state.images[id].dataUrl);
+          if (imageLimitWarning(img.naturalWidth || img.width, img.naturalHeight || img.height)) continue;
           state.imageEls.set(id, img);
         } catch (err) {
@@ -2421,5 +2422,5 @@
      * @param {File} file - chosen project file.
      * @returns {Promise<void>} resolves when done.
-     * EDGE: files over MAX_PROJECT_BYTES, bad JSON, wrong marker or bad size show an error and keep the current design; undo restores the previous design.
+     * EDGE: files over MAX_PROJECT_BYTES, bad JSON, wrong marker or bad size show an error and keep the current design; undo restores the previous layers and text, but the images of the replaced design are not kept.
      * WHY: [SECURITY] the file text is validated by parseProject before anything reaches the canvas.
      */
```
