# pdf-annotator source diff (r1)
Only src/pdf-annotator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/pdf-annotator.html
+++ after/src/pdf-annotator.html
@@ -1794,5 +1794,6 @@
               mctx.font = fontHeight + "px sans-serif";
               var natural = mctx.measureText(item.str).width;
-              if (natural > 0) tf += " scaleX(" + clampNum(advance / natural, 0.2, 5) + ")";
+              var ratio = advance / natural;
+              if (natural > 0 && ratio > 0 && isFinite(ratio)) tf += " scaleX(" + ratio + ")";
             }
             if (tf) span.style.transform = tf;
```
