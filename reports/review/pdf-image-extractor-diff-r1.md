# pdf-image-extractor source diff (r1)
Only src/pdf-image-extractor.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/pdf-image-extractor.html
+++ after/src/pdf-image-extractor.html
@@ -275,4 +275,5 @@
       maxImagePixels: 64 * 1024 * 1024, // skip an image above 64 megapixels (canvas memory guard)
       maxTotalBytes: 256 * 1024 * 1024, // stop when the kept encoded images reach 256 MB (memory and ZIP32 guard)
+      maxTotalPixels: 128 * 1024 * 1024, // stop when all images decoded in one run reach 128 megapixels (decoded-memory guard)
       jpegQuality: 0.92, // JPEG encoder quality
       workerWaitMs: 5000, // wait for one page image object before giving up
@@ -1291,4 +1292,5 @@
         let memoryStopped = false;
         let keptBytes = 0;
+        let decodedPixels = 0; // running total of every decoded image, kept or skipped
         const pagesWithImages = new Set();
         const totalPages = range.pages.length;
@@ -1328,4 +1330,10 @@
             }
             if (!norm) continue;
+            decodedPixels += norm.w * norm.h;
+            if (decodedPixels > LIMITS.maxTotalPixels) {
+              if (norm.bitmap && norm.bitmap.close) { try { norm.bitmap.close(); } catch (e) { /* ignore */ } }
+              memoryStopped = true;
+              break;
+            }
             if (norm.w < minPx || norm.h < minPx) {
               if (norm.bitmap && norm.bitmap.close) { try { norm.bitmap.close(); } catch (e) { /* ignore */ } }
@@ -1350,4 +1358,6 @@
             pagesWithImages.add(pageNum);
           }
+          // Release this page's decoded image objects before the next page is decoded.
+          try { page.cleanup(); } catch (e) { /* ignore */ }
           if (gen !== state.generation) return;
           if (pi % 3 === 0 || stopped || memoryStopped) {
```
