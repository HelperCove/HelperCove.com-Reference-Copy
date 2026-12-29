# pdf-to-jpg source diff (r1)
Only src/pdf-to-jpg.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/pdf-to-jpg.html
+++ after/src/pdf-to-jpg.html
@@ -307,5 +307,6 @@
       MAX_AREA: 40000000,               // px^2, canvas area cap (4000 x 10000)
       MAX_TOTAL_BYTES: 300 * 1024 * 1024, // 300 MB of encoded page images kept in memory per run (also keeps the ZIP far below 4 GB)
-      LARGE_DOC_PAGES: 25,              // pages above this show the slow-render note
+      MAX_TOTAL_PIXELS: 250000000,      // px, all kept page images together (about 1 GB decoded for previews)
+      LARGE_DOC_PAGES: 25,             // pages above this show the slow-render note
       BASE_NAME_MAX: 80,                // characters kept from the PDF file name
       YIELD_MS: 10                      // ms pause between pages so the tab stays responsive
@@ -1290,4 +1291,5 @@
       let doneCount = 0;
       let clampedAny = false;
+      let keptPixels = 0; // [LIMIT] pixels of all pages started so far; stops the run at LIMITS.MAX_TOTAL_PIXELS
       let keptBytes = 0; // [LIMIT] encoded bytes kept so far; stops the run at LIMITS.MAX_TOTAL_BYTES
       try {
@@ -1313,4 +1315,6 @@
             w = Math.max(1, Math.ceil(viewport.width));
             h = Math.max(1, Math.ceil(viewport.height));
+            keptPixels += w * h; // [LIMIT] every kept preview is decoded in full by the browser
+            if (keptPixels > LIMITS.MAX_TOTAL_PIXELS) throw new Error(fill(MSG.OUTPUT_TOO_BIG, { max: formatBytes(LIMITS.MAX_TOTAL_BYTES) }));
             canvas = document.createElement("canvas");
             canvas.width = w;
```
