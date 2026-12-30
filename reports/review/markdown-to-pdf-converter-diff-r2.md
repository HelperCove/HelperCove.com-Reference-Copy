# markdown-to-pdf-converter source diff (r2)
Only src/markdown-to-pdf-converter.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/markdown-to-pdf-converter.html
+++ after/src/markdown-to-pdf-converter.html
@@ -554,13 +554,13 @@
           items = [];
           while (i < lines.length) {
-            m = /^\s{0,3}[-*]\s+(.*)$/.exec(lines[i]);
-            if (!m) break;
-            // Nested list is not supported: keep the deeper-indented line literally, on its own line inside the previous item.
-            if (items.length && /^\s*/.exec(lines[i])[0].length > /^\s*/.exec(line)[0].length) {
+            // Nested list is not supported: keep a deeper-indented list line (either marker type) literally, with its indentation, on its own line inside the previous item.
+            if (items.length && /^\s*(?:[-*]|\d+\.)\s+/.test(lines[i]) && /^\s*/.exec(lines[i])[0].length > /^\s*/.exec(line)[0].length) {
               items[items.length - 1].runs.push({ text: "", bold: false, italic: false, code: false, br: true });
-              pushMerged(items[items.length - 1].runs, makeRun(lines[i].trim(), false, false, false));
+              pushMerged(items[items.length - 1].runs, makeRun(lines[i].replace(/\s+$/, ""), false, false, false));
               i++;
               continue;
             }
+            m = /^\s{0,3}[-*]\s+(.*)$/.exec(lines[i]);
+            if (!m) break;
             items.push({ marker: "\u2022", runs: parseInline(m[1].trim()) });
             i++;
@@ -572,12 +572,12 @@
           items = [];
           while (i < lines.length) {
-            m = /^\s{0,3}(\d+)\.\s+(.*)$/.exec(lines[i]);
-            if (!m) break;
-            if (items.length && /^\s*/.exec(lines[i])[0].length > /^\s*/.exec(line)[0].length) {
+            if (items.length && /^\s*(?:[-*]|\d+\.)\s+/.test(lines[i]) && /^\s*/.exec(lines[i])[0].length > /^\s*/.exec(line)[0].length) {
               items[items.length - 1].runs.push({ text: "", bold: false, italic: false, code: false, br: true });
-              pushMerged(items[items.length - 1].runs, makeRun(lines[i].trim(), false, false, false));
+              pushMerged(items[items.length - 1].runs, makeRun(lines[i].replace(/\s+$/, ""), false, false, false));
               i++;
               continue;
             }
+            m = /^\s{0,3}(\d+)\.\s+(.*)$/.exec(lines[i]);
+            if (!m) break;
             it = Number(m[1]);
             // A marker that is not a safe integer (hundreds of digits) keeps its digits as written and has no numeric value.
```
