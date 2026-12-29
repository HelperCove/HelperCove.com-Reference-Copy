# random-picker source diff (step3)
Only src/random-picker.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/random-picker.html
+++ after/src/random-picker.html
@@ -630,4 +630,5 @@
      */
     function parseRange(minRaw, maxRaw, countRaw, unique) {
+      if (String(minRaw).trim() === "" || String(maxRaw).trim() === "") return { error: MSG.numWhole };
       const min = Number(minRaw), max = Number(maxRaw), count = Number(countRaw);
       if (!Number.isSafeInteger(min) || !Number.isSafeInteger(max)) return { error: MSG.numWhole };
@@ -765,5 +766,7 @@
       return rows.map(function (r) {
         return r.map(function (c) {
-          const s = String(c == null ? "" : c);
+          let s = String(c == null ? "" : c);
+          // Neutralize spreadsheet formulas: prefix a quote unless the cell is a plain number.
+          if (/^[\s\u0000-\u001f]*[=+\-@]/.test(s) && !/^-?\d+$/.test(s)) s = "'" + s;
           return /[",\r\n]/.test(s) ? "\"" + s.replace(/"/g, "\"\"") + "\"" : s;
         }).join(",");
```
