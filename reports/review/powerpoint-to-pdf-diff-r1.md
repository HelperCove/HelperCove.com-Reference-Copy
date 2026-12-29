# powerpoint-to-pdf source diff (r1)
Only src/powerpoint-to-pdf.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/powerpoint-to-pdf.html
+++ after/src/powerpoint-to-pdf.html
@@ -2727,5 +2727,5 @@
    * @param {Object} files - package part map.
    * @returns {Promise<void>} resolves when every bitmap is decoded or failed.
-   * EDGE: undecodable, missing or over-budget media (> MAX_IMAGE_PIXELS each, > MAX_IMAGE_TOTAL_PIXELS together) resolve silently; the renderer draws a placeholder.
+   * EDGE: undecodable, missing, unrecognized-header or over-budget media (> MAX_IMAGE_PIXELS each, > MAX_IMAGE_TOTAL_PIXELS together) resolve silently; the renderer draws a placeholder.
    * WHY: canvas drawImage needs decoded bitmaps; images decode one at a time under a pixel budget so a small deck cannot exhaust memory.
    */
@@ -2746,5 +2746,5 @@
         if (!bytes) return null;
         var dims = imageDims(bytes);
-        if (dims && (dims.w * dims.h > LIMITS.MAX_IMAGE_PIXELS || total + dims.w * dims.h > LIMITS.MAX_IMAGE_TOTAL_PIXELS)) return null;
+        if (!dims || !(dims.w * dims.h <= LIMITS.MAX_IMAGE_PIXELS) || total + dims.w * dims.h > LIMITS.MAX_IMAGE_TOTAL_PIXELS) return null;
         return createImageBitmap(new Blob([bytes], { type: wanted[p] })).then(function (bmp) {
           var px = bmp.width * bmp.height;
@@ -2765,5 +2765,5 @@
    * @param {Uint8Array} b - image bytes.
    * @returns {{w:number,h:number}|null} size, or null when the format or header is not recognised.
-   * EDGE: truncated or odd headers return null; the caller then checks the size after decode.
+   * EDGE: truncated, odd or unsupported (BMP, SVG, TIFF) headers return null; the caller then refuses the image before decode.
    * WHY: lets loadImages refuse a huge image before the browser allocates its pixels.
    */
```
