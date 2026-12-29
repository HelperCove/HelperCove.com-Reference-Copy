# sign-pdf source diff (r1)
Only src/sign-pdf.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/sign-pdf.html
+++ after/src/sign-pdf.html
@@ -576,4 +576,5 @@
       exportDpr: 2, // canvas device pixel ratio cap on screen
       pageMaxPt: 14400, // a page side above this many points (200 in, the PDF limit) is refused
+      pageMaxCount: 1000, // a PDF with more pages is refused with the pagesFailed message
       renderMaxPixels: 32 * 1024 * 1024, // one on-screen page canvas never exceeds 32 MP; the render scale is lowered to fit
       baseScaleMax: 1.6, // fit-width scale range
@@ -1701,4 +1702,5 @@
       try {
         const count = doc.numPages;
+        if (!(count >= 1 && count <= LIMITS.pageMaxCount)) throw new Error("page-count-out-of-range");
         const metas = [];
         for (let i = 1; i <= count; i += 1) {
@@ -1785,8 +1787,10 @@
           (entries) => {
             for (const entry of entries) {
-              if (!entry.isIntersecting) continue;
               const num = Number(entry.target.dataset.page);
               const meta = state.pagesMeta.find((m) => m.pageNum === num);
-              if (meta) queueRender(meta);
+              if (!meta) continue;
+              meta.near = entry.isIntersecting;
+              if (entry.isIntersecting) queueRender(meta);
+              else releaseCanvas(meta);
             }
           },
@@ -1843,4 +1847,17 @@
       }
     }
+    /**
+     * Free the pixel backing store of a page that left the render margin; CSS size and overlay stay.
+     * @param {object} meta - page metadata from state.pagesMeta.
+     * @returns {void}
+     * EDGE: a page that is still queued is left alone; it is skipped when its turn comes.
+     * WHY: retained canvas memory stays bounded by the pages near the viewport, not the page count.
+     */
+    function releaseCanvas(meta) {
+      if (!meta.canvas || meta.queued) return;
+      meta.canvas.width = 1;
+      meta.canvas.height = 1;
+      meta.rendered = false;
+    }
     // [PERF] One render at a time through state.renderChain; a newer reflow bumps renderGen and stale jobs stop.
     /**
@@ -1859,4 +1876,5 @@
           meta.queued = false;
           if (meta.rendered || genAtQueue !== state.renderGen || !state.pdfDoc) return;
+          if (meta.near === false) return; // scrolled away while waiting: keep the backing store released
           try {
             const page = await state.pdfDoc.getPage(meta.pageNum);
@@ -1880,4 +1898,5 @@
             await page.render({ canvasContext: ctx, viewport: rvp, canvas }).promise;
             if (genAtQueue === state.renderGen) meta.rendered = true;
+            if (meta.near === false) releaseCanvas(meta);
           } catch (err) {
             if (err?.name !== "RenderingCancelledException") {
```
