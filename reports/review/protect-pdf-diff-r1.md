# protect-pdf source diff (r1)
Only src/protect-pdf.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/protect-pdf.html
+++ after/src/protect-pdf.html
@@ -140,5 +140,5 @@
   </style>
 </head>
-<body class="tool hue-text">
+<body class="tool hue-pdf">
   <!-- ===== ZONE 2 START: Markup ===== -->
   <a class="skip" href="#main">Skip to content</a>
@@ -726,4 +726,5 @@
   errNeedPasswordFirst: "This PDF asks for a password to open. Switch to Remove password to unlock it first.",
   errEngineLoad: "The PDF engine could not load from this page. Reload the page and try again.",
+  errEngineUnsupported: "This browser cannot run the PDF engine because Web Workers are unavailable. Open the page in a current version of Chrome, Edge, Firefox or Safari.",
   errMemory: "There was not enough memory to process this PDF. Close other tabs and try a smaller file.",
   errFailed: "PDF processing failed. The file may be damaged or use an unsupported feature. Try another PDF.",
@@ -1049,7 +1050,10 @@
   const invalid = !inspect || (inspect && !inspect.ok && !locked);
   if (invalid) {
+    const engineFault = !!(inspect && inspect.code === "FAILED" && inspect.message);
     return {
       state: "invalid", canAct: false, encrypted: false, needsOpenPassword: false, summary: "",
-      message: MSG.stateInvalid
+      message: engineFault && /Web Workers|qpdf\.wasm|worker script/i.test(inspect.message)
+        ? mapError({ code: "FAILED", message: inspect.message }, mode)
+        : MSG.stateInvalid
     };
   }
@@ -1103,4 +1107,5 @@
   }
   if (code === "INVALID_PDF") return MSG.errInvalidPdf;
+  if (code === "FAILED" && /Web Workers/i.test(raw)) return MSG.errEngineUnsupported;
   if (code === "FAILED" && /qpdf\.wasm|worker script|HTTP \d+|Web Workers/i.test(raw)) return MSG.errEngineLoad;
   if (code === "FAILED" && /memory|allocat|out of bounds/i.test(raw)) return MSG.errMemory;
@@ -1175,6 +1180,14 @@
     const src = srcEl.textContent;
     const b64 = wasmEl.textContent.replace(/\s+/g, "");
-    workerUrl = URL.createObjectURL(new Blob([src], { type: "text/javascript" }));
-    const worker = new Worker(workerUrl);
+    if (typeof Worker !== "function") { reject(engineError("FAILED", "Web Workers are unavailable")); return; }
+    let worker;
+    try {
+      workerUrl = URL.createObjectURL(new Blob([src], { type: "text/javascript" }));
+      worker = new Worker(workerUrl);
+    } catch (err) {
+      if (workerUrl) { URL.revokeObjectURL(workerUrl); workerUrl = null; }
+      reject(engineError("FAILED", "Web Workers are unavailable"));
+      return;
+    }
     let seq = 0;
     const pending = {};
@@ -1229,6 +1242,6 @@
     };
     /** Worker start failure handler: reject so the user sees the reload message. */
-    worker.onerror = function () {
-      reject(engineError("FAILED", "worker script failed to start"));
+    function failWorker(startMessage) {
+      reject(engineError("FAILED", startMessage));
       Object.keys(pending).forEach(function (key) {
         const job = pending[key];
@@ -1240,5 +1253,8 @@
       try { worker.terminate(); } catch (err) { /* already stopped */ }
       if (workerUrl) URL.revokeObjectURL(workerUrl);
-    };
+    }
+    worker.onerror = function () { failWorker("worker script failed to start"); };
+    /** Unreadable worker message: same cleanup as onerror so no job stays pending. */
+    worker.onmessageerror = function () { failWorker("worker script sent an unreadable message"); };
     worker.postMessage({ type: "init", wasmB64: b64 });
   });
```
