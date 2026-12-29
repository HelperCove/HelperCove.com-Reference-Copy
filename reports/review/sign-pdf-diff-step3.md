# sign-pdf source diff (step3)
Only src/sign-pdf.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/sign-pdf.html
+++ after/src/sign-pdf.html
@@ -575,4 +575,6 @@
       pngMaxPx: 2200, // longest side of a rasterized item in the exported PDF
       exportDpr: 2, // canvas device pixel ratio cap on screen
+      pageMaxPt: 14400, // a page side above this many points (200 in, the PDF limit) is refused
+      renderMaxPixels: 32 * 1024 * 1024, // one on-screen page canvas never exceeds 32 MP; the render scale is lowered to fit
       baseScaleMax: 1.6, // fit-width scale range
       baseScaleMin: 0.25,
@@ -1602,11 +1604,14 @@
 
     // [SEC:file-load]
+    /** Open-generation token: every reset bumps it, so a slower earlier open can tell it is stale and commit nothing. */
+    let openGen = 0;
     /**
      * Clear the open document, viewer, items and history.
      * @returns {void}
-     * EDGE: safe to call when no document is open.
+     * EDGE: safe to call when no document is open; also invalidates any open still in flight.
      * WHY: the Remove PDF button and a new open both start from a clean state.
      */
     function resetDocumentState() {
+      openGen += 1;
       state.bytes = null;
       state.fileName = "";
@@ -1660,9 +1665,11 @@
       setStatus(big ? MSG.status.bigWarnOpening : MSG.status.opening, big ? "warn" : "info");
       resetDocumentState();
+      const myGen = openGen;
       state.fileName = file.name;
       let doc;
+      let bytes;
       try {
-        const bytes = new Uint8Array(await file.arrayBuffer());
-        state.bytes = bytes;
+        bytes = new Uint8Array(await file.arrayBuffer());
+        if (myGen !== openGen) return;
         ensurePdfWorker();
         const task = pdfjsLib.getDocument({
@@ -1672,5 +1679,11 @@
         });
         doc = await task.promise;
+        if (myGen !== openGen) {
+          doc.destroy();
+          return;
+        }
+        state.bytes = bytes;
       } catch (err) {
+        if (myGen !== openGen) return;
         state.bytes = null;
         if (err?.workerFail) {
@@ -1691,5 +1704,9 @@
         for (let i = 1; i <= count; i += 1) {
           const page = await doc.getPage(i);
+          if (myGen !== openGen) return;
           const vp = page.getViewport({ scale: 1 });
+          if (!(vp.width > 0 && vp.height > 0 && vp.width <= LIMITS.pageMaxPt && vp.height <= LIMITS.pageMaxPt)) {
+            throw new Error("page-size-out-of-range");
+          }
           metas.push({
             pageNum: i,
@@ -1704,6 +1721,8 @@
           });
         }
+        if (myGen !== openGen) return;
         state.pagesMeta = metas;
       } catch (err) {
+        if (myGen !== openGen) return;
         setStatus(MSG.status.pagesFailed, "error");
         resetDocumentState();
@@ -1846,5 +1865,9 @@
             const vp = page.getViewport({ scale });
             const dpr = Math.min(window.devicePixelRatio || 1, LIMITS.exportDpr);
-            const rvp = page.getViewport({ scale: scale * dpr });
+            let rvp = page.getViewport({ scale: scale * dpr });
+            const px = rvp.width * rvp.height;
+            if (px > LIMITS.renderMaxPixels) {
+              rvp = page.getViewport({ scale: scale * dpr * Math.sqrt(LIMITS.renderMaxPixels / px) });
+            }
             const canvas = meta.canvas;
             canvas.width = Math.max(1, Math.floor(rvp.width));
```
