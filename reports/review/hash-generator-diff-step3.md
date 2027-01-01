# hash-generator source diff (step3)
Only src/hash-generator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/hash-generator.html
+++ after/src/hash-generator.html
@@ -810,4 +810,5 @@
         if (!file) return;
         if (file.size > MAX_FILE_BYTES) {
+          state.seq++;
           state.file = null;
           $("fileInput").value = "";
```
