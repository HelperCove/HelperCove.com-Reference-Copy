# markdown-to-pdf-converter source diff (r1)
Only src/markdown-to-pdf-converter.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/markdown-to-pdf-converter.html
+++ after/src/markdown-to-pdf-converter.html
@@ -556,4 +556,11 @@
             m = /^\s{0,3}[-*]\s+(.*)$/.exec(lines[i]);
             if (!m) break;
+            // Nested list is not supported: keep the deeper-indented line literally, on its own line inside the previous item.
+            if (items.length && /^\s*/.exec(lines[i])[0].length > /^\s*/.exec(line)[0].length) {
+              items[items.length - 1].runs.push({ text: "", bold: false, italic: false, code: false, br: true });
+              pushMerged(items[items.length - 1].runs, makeRun(lines[i].trim(), false, false, false));
+              i++;
+              continue;
+            }
             items.push({ marker: "\u2022", runs: parseInline(m[1].trim()) });
             i++;
@@ -567,4 +574,10 @@
             m = /^\s{0,3}(\d+)\.\s+(.*)$/.exec(lines[i]);
             if (!m) break;
+            if (items.length && /^\s*/.exec(lines[i])[0].length > /^\s*/.exec(line)[0].length) {
+              items[items.length - 1].runs.push({ text: "", bold: false, italic: false, code: false, br: true });
+              pushMerged(items[items.length - 1].runs, makeRun(lines[i].trim(), false, false, false));
+              i++;
+              continue;
+            }
             it = Number(m[1]);
             // A marker that is not a safe integer (hundreds of digits) keeps its digits as written and has no numeric value.
```
