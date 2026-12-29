# protect-pdf source diff (r2)
Only src/protect-pdf.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/protect-pdf.html
+++ after/src/protect-pdf.html
@@ -1256,5 +1256,5 @@
     worker.onerror = function () { failWorker("worker script failed to start"); };
     /** Unreadable worker message: same cleanup as onerror so no job stays pending. */
-    worker.onmessageerror = function () { failWorker("worker script sent an unreadable message"); };
+    worker.addEventListener("messageerror", function () { failWorker("worker script sent an unreadable message"); });
     worker.postMessage({ type: "init", wasmB64: b64 });
   });
```
