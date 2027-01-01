# csv-to-json source diff (step3)
Only src/csv-to-json.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/csv-to-json.html
+++ after/src/csv-to-json.html
@@ -349,8 +349,12 @@
       }
       let best = ",";
-      for (let c = 1; c < cands.length; c++) {
-        if (counts[cands[c]] > counts[best]) best = cands[c];
-      }
-      return best;
+      let top = 0;
+      let tied = false;
+      for (let c = 0; c < cands.length; c++) {
+        const cnt = counts[cands[c]];
+        if (cnt > top) { top = cnt; best = cands[c]; tied = false; }
+        else if (cnt === top && cnt > 0) tied = true;
+      }
+      return tied ? "," : best;
     }
 
@@ -391,5 +395,5 @@
             continue;
           }
-          if (ch === "\n") line++;
+          if (ch === "\n" || (ch === "\r" && s[i + 1] !== "\n")) line++;
           field += ch;
           i++;
@@ -456,10 +460,12 @@
       const headers = [];
       const used = Object.create(null);
+      const nextSuffix = Object.create(null);
       for (let i = 0; i < cells.length; i++) {
         let name = String(cells[i]).trim();
         if (name === "") name = "column_" + (i + 1);
         if (!used[name]) { used[name] = true; headers.push(name); continue; }
-        let suffix = 2;
+        let suffix = nextSuffix[name] || 2;
         while (used[name + "_" + suffix]) suffix++;
+        nextSuffix[name] = suffix + 1;
         const unique = name + "_" + suffix;
         used[unique] = true;
@@ -541,4 +547,6 @@
           const headers = makeHeaders(rows[0]);
           columnCount = headers.length;
+          const headerSet = Object.create(null);
+          for (let h = 0; h < headers.length; h++) headerSet[headers[h]] = true;
           for (let r = 1; r < rows.length; r++) {
             const src = rows[r];
@@ -546,6 +554,11 @@
             const width = Math.max(headers.length, src.length);
             if (width > columnCount) columnCount = width;
+            let extraN = 0;
             for (let c = 0; c < width; c++) {
-              const key = c < headers.length ? headers[c] : "extra_" + (c - headers.length + 1);
+              let key;
+              if (c < headers.length) key = headers[c];
+              else {
+                do { extraN++; key = "extra_" + extraN; } while (headerSet[key]);
+              }
               const cell = c < src.length ? src[c] : "";
               setKey(obj, key, inferOn ? inferValue(cell) : cell);
```
