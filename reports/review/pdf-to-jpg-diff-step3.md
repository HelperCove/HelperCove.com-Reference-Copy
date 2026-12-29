# pdf-to-jpg source diff (step3)
Only src/pdf-to-jpg.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/pdf-to-jpg.html
+++ after/src/pdf-to-jpg.html
@@ -306,4 +306,5 @@
       MAX_DIM: 10000,                   // px, longest canvas side (browser canvas limit)
       MAX_AREA: 40000000,               // px^2, canvas area cap (4000 x 10000)
+      MAX_TOTAL_BYTES: 300 * 1024 * 1024, // 300 MB of encoded page images kept in memory per run (also keeps the ZIP far below 4 GB)
       LARGE_DOC_PAGES: 25,              // pages above this show the slow-render note
       BASE_NAME_MAX: 80,                // characters kept from the PDF file name
@@ -330,4 +331,5 @@
       ENCODE_FAILED: "The browser could not encode this page as an image.",
       NO_BLOB: "The browser did not create an image for page {page}.",
+      OUTPUT_TOO_BIG: "The images are over the {max} memory limit. Use JPG or a lower resolution.",
       OPENING: "Opening {name}...",
       LARGE_NOTE: "This PDF has {total} pages. Pages render one at a time to keep the tab responsive.",
@@ -668,4 +670,5 @@
       }
       const encoder = new TextEncoder();
+      let totalSize = 22;
       const items = [];
       for (let i = 0; i < entries.length; i++) {
@@ -675,4 +678,6 @@
         }
         const data = entry.bytes;
+        totalSize += data.length + 76 + 2 * encoder.encode(entry.name).length;
+        if (totalSize > 0xFFFFFFFF) return { ok: false, error: "zip-size" }; // ZIP32 fields cannot hold more
         items.push({ nameBytes: encoder.encode(entry.name), data: data, crc: crc32(data), offset: 0 });
       }
@@ -1007,4 +1012,11 @@
       return new Promise(function (resolve, reject) {
         let settled = false;
+        /**
+         * Callback for canvas.toBlob: settle the promise once.
+         * @param {Blob|null} blob - encoded image, or null when the browser could not encode.
+         * @returns {void}
+         * EDGE: a second call is ignored.
+         * WHY: toBlob reports through a callback; this turns it into resolve or reject.
+         */
         function finish(blob) {
           if (settled) return;
@@ -1278,4 +1290,5 @@
       let doneCount = 0;
       let clampedAny = false;
+      let keptBytes = 0; // [LIMIT] encoded bytes kept so far; stops the run at LIMITS.MAX_TOTAL_BYTES
       try {
         for (let n = 1; n <= total; n++) {
@@ -1322,4 +1335,6 @@
           if (token !== state.renderToken || state.pdfDoc !== doc) return;
           if (!blob) throw new Error(fill(MSG.NO_BLOB, { page: n }));
+          keptBytes += blob.size;
+          if (keptBytes > LIMITS.MAX_TOTAL_BYTES) throw new Error(fill(MSG.OUTPUT_TOO_BIG, { max: formatBytes(LIMITS.MAX_TOTAL_BYTES) }));
           const result = {
             pageNumber: n,
```
