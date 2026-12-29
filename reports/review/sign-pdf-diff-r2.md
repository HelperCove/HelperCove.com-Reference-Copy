# sign-pdf source diff (r2)
Only src/sign-pdf.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/sign-pdf.html
+++ after/src/sign-pdf.html
@@ -1880,4 +1880,5 @@
             const page = await state.pdfDoc.getPage(meta.pageNum);
             if (genAtQueue !== state.renderGen) return;
+            if (meta.near === false) return; // left the margin during getPage: do not allocate
             const scale = currentScale();
             const vp = page.getViewport({ scale });
@@ -1903,4 +1904,5 @@
               console.warn("Page render failed", err);
             }
+            releaseCanvas(meta); // failure/cancel: never keep the offscreen backing store
           }
         })
```
