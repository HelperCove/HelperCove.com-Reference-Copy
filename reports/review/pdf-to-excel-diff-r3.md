# pdf-to-excel source diff (r3)
Only src/pdf-to-excel.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/pdf-to-excel.html
+++ after/src/pdf-to-excel.html
@@ -677,5 +677,6 @@
         const fontSize = Math.round(size * 10) / 10 || 10;
         let rawStr = raw.str;
-        if (rawStr.length > LIMITS.maxCharsPerItem) { rawStr = rawStr.slice(0, LIMITS.maxCharsPerItem); out.truncated = true; }
+        const room = Math.min(LIMITS.maxCharsPerItem, LIMITS.maxCharsPerPage - chars); // [LIMIT] Q5-1 r3: clip to remaining page budget
+        if (rawStr.length > room) { rawStr = rawStr.slice(0, room); out.truncated = true; }
         let str = rawStr.replace(/\r?\n/g, " ");
         if (!str.trim()) continue;
```
