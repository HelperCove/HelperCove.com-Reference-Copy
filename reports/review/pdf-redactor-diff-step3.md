# pdf-redactor source diff (step3)
Only src/pdf-redactor.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/pdf-redactor.html
+++ after/src/pdf-redactor.html
@@ -883,5 +883,4 @@
       renderToken += 1;
       $("pdfPassword").value = "";
-      $("pendingPw") ? null : null;
       $("pwCard").hidden = true;
       $("landing").hidden = true;
@@ -959,4 +958,5 @@
      */
     function cancelPassword() {
+      openToken += 1;
       $("pdfPassword").value = "";
       $("pwCard").hidden = true;
@@ -1052,4 +1052,5 @@
       if (renderTask) { try { renderTask.cancel(); } catch (e) { /* already finished */ } renderTask = null; }
       const token = ++renderToken;
+      pageBitmap = null; // [SECURITY] no gestures on a stale preview while the next page loads
       const page = await pdfDoc.getPage(currentPage);
       if (token !== renderToken) return;
@@ -1127,8 +1128,8 @@
       for (let i = 0; i < list.length; i += 1) {
         const p = percentToPixels(list[i], width, height);
-        const x0 = Math.floor(p.x);
-        const y0 = Math.floor(p.y);
-        const x1 = Math.ceil(p.x + p.w);
-        const y1 = Math.ceil(p.y + p.h);
+        const x0 = Math.max(0, Math.floor(p.x) - 1);
+        const y0 = Math.max(0, Math.floor(p.y) - 1);
+        const x1 = Math.min(width, Math.ceil(p.x + p.w) + 1);
+        const y1 = Math.min(height, Math.ceil(p.y + p.h) + 1);
         ctx.fillRect(x0, y0, Math.max(1, x1 - x0), Math.max(1, y1 - y0));
       }
```
