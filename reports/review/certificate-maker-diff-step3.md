# certificate-maker source diff (step3)
Only src/certificate-maker.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/certificate-maker.html
+++ after/src/certificate-maker.html
@@ -127,6 +127,6 @@
     .btn-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
     .btn-row button{flex:1 1 140px}
-    .pad-wrap{margin-top:8px;border:2px dashed var(--line);border-radius:var(--r);overflow:hidden;background:var(--bg)}
-    #sig-pad{display:block;width:100%;height:120px;background:var(--bg);cursor:crosshair}
+    .pad-wrap{margin-top:8px;border:2px dashed var(--line);border-radius:var(--r);overflow:hidden;background:#ffffff}
+    #sig-pad{display:block;width:100%;height:120px;background:#ffffff;cursor:crosshair}
     .alerts{margin-top:10px}
     .alerts ul{margin:.2rem 0 0;padding-left:1.2rem}
@@ -447,4 +447,6 @@
       statusWorking: "Working… please wait.",
       statusSigPad: "Signature added from the drawing pad.",
+      statusSigAdded: "Signature added.",
+      statusLogoAdded: "Logo added.",
       statusSigRemoved: "Signature removed.",
       statusLogoRemoved: "Logo removed.",
@@ -1271,5 +1273,5 @@
         model[field] = url;
         renderPreview();
-        setStatus(field === "signature" ? "Signature added." : "Logo added.", "ok");
+        setStatus(field === "signature" ? MSG.statusSigAdded : MSG.statusLogoAdded, "ok");
       }).catch(function (err) {
         setStatus(err && err.message ? err.message : MSG.errBadImageData, "err");
@@ -1300,5 +1302,5 @@
       const p = padPoint(ev);
       padLast = p;
-      padCtx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#111111";
+      padCtx.strokeStyle = "#111111"; // fixed dark ink: the signature is placed on light certificates in both themes
       padCtx.lineWidth = 4;
       padCtx.lineCap = "round";
@@ -1458,10 +1460,11 @@
       setBusy(true);
       setStatus(MSG.statusExporting, "");
-      return svgToCanvas(model, 1).then(function (canvas) {
+      const snap = normalizeState(model); // snapshot: edits during the export must not change this file
+      return svgToCanvas(snap, 1).then(function (canvas) {
         return canvasToBytes(canvas, "image/jpeg");
       }).then(function (jpegBytes) {
         const PDFDocument = window.PDFLib && window.PDFLib.PDFDocument;
         if (!PDFDocument) throw new Error(MSG.errGeneric);
-        const pts = pdfPoints(model);
+        const pts = pdfPoints(snap);
         return PDFDocument.create().then(function (doc) {
           return doc.embedJpg(jpegBytes).then(function (img) {
@@ -1472,5 +1475,5 @@
         });
       }).then(function (bytes) {
-        downloadBytes(bytes, exportName(model, "pdf", {}), "application/pdf");
+        downloadBytes(bytes, exportName(snap, "pdf", {}), "application/pdf");
         setStatus(MSG.statusPdf, "ok");
       }).catch(function (err) {
@@ -1485,9 +1488,10 @@
       setBusy(true);
       setStatus(MSG.statusPngBuilding, "");
-      const scale = model.quality === "2x" ? 2 : 1;
-      return svgToCanvas(model, scale).then(function (canvas) {
+      const snap = normalizeState(model); // snapshot: edits during the export must not change this file
+      const scale = snap.quality === "2x" ? 2 : 1;
+      return svgToCanvas(snap, scale).then(function (canvas) {
         return canvasToBytes(canvas, "image/png");
       }).then(function (bytes) {
-        downloadBytes(bytes, exportName(model, "png", {}), "image/png");
+        downloadBytes(bytes, exportName(snap, "png", {}), "image/png");
         setStatus(MSG.statusPng, "ok");
       }).catch(function (err) {
@@ -1506,11 +1510,12 @@
     function exportBatch(mode) {
       if (busy || !canExport()) return Promise.resolve();
-      const parsed = parseBatch(model.batchText);
+      const snap = normalizeState(model); // snapshot: edits during the run must not mix pages
+      const parsed = parseBatch(snap.batchText);
       if (!parsed.names.length) { setStatus(MSG.errBatchEmpty, "err"); $("f-batch").focus(); return Promise.resolve(); }
       setBusy(true);
       setStatus(fillMsg(MSG.statusProgress, { i: 0, n: parsed.names.length }), "");
       const names = parsed.names;
-      const stamp = dateStamp(model.date);
-      const scale = model.quality === "2x" ? 2 : 1;
+      const stamp = dateStamp(snap.date);
+      const scale = snap.quality === "2x" ? 2 : 1;
       let chain = Promise.resolve();
       const docP = mode === "pdf" ? (window.PDFLib && window.PDFLib.PDFDocument ? window.PDFLib.PDFDocument.create() : Promise.reject(new Error(MSG.errGeneric))) : Promise.resolve(null);
@@ -1520,5 +1525,5 @@
           chain = chain.then(function () {
             setStatus(fillMsg(MSG.statusProgress, { i: idx + 1, n: names.length }), "");
-            const one = normalizeState(Object.assign({}, model, { recipient: name }));
+            const one = normalizeState(Object.assign({}, snap, { recipient: name }));
             return svgToCanvas(one, mode === "pdf" ? 1 : scale).then(function (canvas) {
               return canvasToBytes(canvas, mode === "pdf" ? "image/jpeg" : "image/png");
@@ -1541,5 +1546,5 @@
         if (mode === "pdf") {
           return docP.then(function (doc) { return doc.save(); }).then(function (bytes) {
-            downloadBytes(bytes, exportName(model, "pdf", { batch: true }), "application/pdf");
+            downloadBytes(bytes, exportName(snap, "pdf", { batch: true }), "application/pdf");
             setStatus(MSG.statusBatchPdf, "ok");
           });
@@ -1548,5 +1553,5 @@
         if (!zip) throw new Error(MSG.errGeneric);
         const zipped = zip(pngFiles, { level: 6 });
-        downloadBytes(zipped, exportName(model, "zip", { batch: true }), "application/zip");
+        downloadBytes(zipped, exportName(snap, "zip", { batch: true }), "application/zip");
         setStatus(MSG.statusZip, "ok");
       }).catch(function (err) {
```
