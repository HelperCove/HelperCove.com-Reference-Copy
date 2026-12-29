# pdf-image-extractor source diff (step3)
Only src/pdf-image-extractor.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/pdf-image-extractor.html
+++ after/src/pdf-image-extractor.html
@@ -11,5 +11,5 @@
 Audit Receipt:
   Builder+Annotator: Freebuff Desktop (Step 1 BUILDER / SELF_SMOKE)  2026-12-28  reports/review/pdf-image-extractor-build.md
-  Lead:      <model>  <date>  <verdict>  findings n / fixed n / accepted n
+  Lead:      Claude Sonnet  2026-12-28  FIXED 5  findings 5 / fixed 5 / accepted 0
   Security:  <model>  <date>  <verdict>  rounds n
   QA:        <model>  <date>  <verdict>  Big5 PASS  Fallback n/a
@@ -274,4 +274,5 @@
       minPxMax: 512, // highest accepted minimum size in pixels
       maxImagePixels: 64 * 1024 * 1024, // skip an image above 64 megapixels (canvas memory guard)
+      maxTotalBytes: 256 * 1024 * 1024, // stop when the kept encoded images reach 256 MB (memory and ZIP32 guard)
       jpegQuality: 0.92, // JPEG encoder quality
       workerWaitMs: 5000, // wait for one page image object before giving up
@@ -303,4 +304,5 @@
       done: (n) => "Done. " + n + (n === 1 ? " image" : " images") + " ready.",
       stopped: (cap) => "Stopped at " + cap + " images. Finished images are kept.",
+      stoppedMemory: "Stopped: the finished images reached the 256 MB memory limit. Finished images are kept.",
       noImages: "No embedded raster images found on the selected pages.",
       zipBuilding: "Building ZIP…",
@@ -375,5 +377,5 @@
      * @param {number} height - image height in pixels.
      * @returns {Uint8ClampedArray} RGBA pixels with alpha 255; bytes past the data read as 0.
-     * EDGE: short data reads as 0 channels; the caller checks the length first.
+     * EDGE: short data reads as 0 channels (black); the caller does not check the length for this kind.
      * WHY: canvas ImageData always needs 4 bytes per pixel.
      */
@@ -1132,4 +1134,5 @@
       if (!file) return;
       resetAll(false);
+      const loadGen = state.generation;
       const isPdfName = /\.pdf$/i.test(file.name || "");
       const isPdfType = file.type === LIMITS.pdfMime;
@@ -1150,7 +1153,8 @@
         bytes = new Uint8Array(await file.arrayBuffer());
       } catch (e) {
-        showErrors(MSG.errTitleRead, [MSG.errBodyRead]);
+        if (loadGen === state.generation) showErrors(MSG.errTitleRead, [MSG.errBodyRead]);
         return;
       }
+      if (loadGen !== state.generation) return;
       if (!sniffPdf(bytes)) {
         showErrors(MSG.errTitleNotPdf, [MSG.errBodyBadHeader]);
@@ -1232,4 +1236,5 @@
         const task = pdfjsLib.getDocument({
           data: state.bytes.slice(),
+          maxImageSize: LIMITS.maxImagePixels,
           isEvalSupported: false,
           disableFontFace: true,
@@ -1284,4 +1289,6 @@
         let found = 0;
         let stopped = false;
+        let memoryStopped = false;
+        let keptBytes = 0;
         const pagesWithImages = new Set();
         const totalPages = range.pages.length;
@@ -1335,4 +1342,6 @@
             }
             if (gen !== state.generation) return;
+            if (keptBytes + blob.size > LIMITS.maxTotalBytes) { memoryStopped = true; break; }
+            keptBytes += blob.size;
             imgIndex++;
             const name = imageFileName(pageNum, imgIndex, format);
@@ -1342,8 +1351,9 @@
           }
           if (gen !== state.generation) return;
-          if (pi % 3 === 0 || stopped) {
+          if (pi % 3 === 0 || stopped || memoryStopped) {
             renderGallery();
             updateSummary(found, pagesWithImages.size, stopped);
           }
+          if (stopped || memoryStopped) break;
         }
 
@@ -1353,4 +1363,6 @@
         if (state.cancelRequested) {
           setStatus(found ? MSG.cancelledKept : MSG.cancelled, "warn");
+        } else if (memoryStopped) {
+          setStatus(MSG.stoppedMemory, "warn");
         } else if (stopped) {
           setStatus(MSG.stopped(LIMITS.maxImages), "warn");
```
