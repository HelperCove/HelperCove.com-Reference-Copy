# subtitle-editor source diff (r1)
Only src/subtitle-editor.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/subtitle-editor.html
+++ after/src/subtitle-editor.html
@@ -1555,5 +1555,8 @@
         return null;
       }
-      return Math.round(sec * 1000);
+      // Convert first, then bound: a finite 1e308 s would become Infinity ms.
+      const ms = Math.round(sec * 1000);
+      if (!isFinite(ms)) return sec > 0 ? MAX_MS : -MAX_MS;
+      return Math.max(-MAX_MS, Math.min(MAX_MS, ms));
     }
 
```
