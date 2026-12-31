# pdf-redactor source diff (r1)
Only src/pdf-redactor.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/pdf-redactor.html
+++ after/src/pdf-redactor.html
@@ -1070,10 +1070,10 @@
       canvasEl.style.width = (vp.width / dpr) + "px";
       canvasEl.style.height = (vp.height / dpr) + "px";
-      pageBitmap = document.createElement("canvas");
-      pageBitmap.width = canvasEl.width;
-      pageBitmap.height = canvasEl.height;
-      const bctx = pageBitmap.getContext("2d");
+      const nextBitmap = document.createElement("canvas"); // [SECURITY] published to pageBitmap only after this token's render succeeds
+      nextBitmap.width = canvasEl.width;
+      nextBitmap.height = canvasEl.height;
+      const bctx = nextBitmap.getContext("2d");
       bctx.fillStyle = "#ffffff";
-      bctx.fillRect(0, 0, pageBitmap.width, pageBitmap.height);
+      bctx.fillRect(0, 0, nextBitmap.width, nextBitmap.height);
       const task = page.render({ canvasContext: bctx, viewport: vp });
       renderTask = task;
@@ -1089,4 +1089,5 @@
       renderTask = null;
       page.cleanup();
+      pageBitmap = nextBitmap;
       draw();
     }
```
