# protect-pdf source diff (step3)
Only src/protect-pdf.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/protect-pdf.html
+++ after/src/protect-pdf.html
@@ -1140,4 +1140,5 @@
   inspecting: false,
   inspectSeq: 0,
+  loadSeq: 0,
   result: null
 };
@@ -1228,5 +1229,16 @@
     };
     /** Worker start failure handler: reject so the user sees the reload message. */
-    worker.onerror = function () { reject(engineError("FAILED", "worker script failed to start")); };
+    worker.onerror = function () {
+      reject(engineError("FAILED", "worker script failed to start"));
+      Object.keys(pending).forEach(function (key) {
+        const job = pending[key];
+        delete pending[key];
+        job.rej(engineError("FAILED", "worker stopped during a job"));
+      });
+      enginePromise = null;
+      engineRef = null;
+      try { worker.terminate(); } catch (err) { /* already stopped */ }
+      if (workerUrl) URL.revokeObjectURL(workerUrl);
+    };
     worker.postMessage({ type: "init", wasmB64: b64 });
   });
@@ -1481,4 +1493,5 @@
   hideProgress();
   state.inspectSeq++;
+  const loadId = ++state.loadSeq;
   state.file = null;
   state.bytes = null;
@@ -1505,6 +1518,9 @@
   setStatus(MSG.reading, "");
   try {
-    state.bytes = new Uint8Array(await file.arrayBuffer());
+    const read = new Uint8Array(await file.arrayBuffer());
+    if (loadId !== state.loadSeq) return;
+    state.bytes = read;
   } catch (err) {
+    if (loadId !== state.loadSeq) return;
     state.file = null;
     state.bytes = null;
@@ -1528,4 +1544,5 @@
   if (state.busy) return;
   state.inspectSeq++;
+  state.loadSeq++;
   state.file = null;
   state.bytes = null;
```
