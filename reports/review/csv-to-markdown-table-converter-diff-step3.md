# csv-to-markdown-table-converter source diff (step3)
Only src/csv-to-markdown-table-converter.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/csv-to-markdown-table-converter.html
+++ after/src/csv-to-markdown-table-converter.html
@@ -285,4 +285,6 @@
     // [LIMIT] Hard cap on input size in UTF-16 code units (1,000,000 characters, about 1 MB of text).
     var MAX_INPUT_CHARS = 1000000;
+    // [LIMIT] Hard cap on padded table cells (rows x widest row), checked before padding so ragged input cannot blow up memory.
+    var MAX_CELLS = 250000;
     // [LIMIT] Live-conversion debounce delay in milliseconds.
     var DEBOUNCE_MS = 80;
@@ -307,4 +309,5 @@
       defaultStatus: "Paste CSV or TSV data to start.",
       tooLong: "Input is too long. Use at most 1,000,000 characters.",
+      tooManyCells: "Table is too large. Use at most 250,000 cells (rows times the widest row).",
       delimiterAuto: "Delimiter: auto",
       detectedPrefix: "Detected: ",
@@ -641,4 +644,17 @@
       var blank = text.replace(/[\s\uFEFF]/g, "") === "";
       var raw = blank ? [] : parseCsv(text, delim.char);
+      var widest = 0;
+      for (var w = 0; w < raw.length; w++) {
+        if (raw[w].length > widest) widest = raw[w].length;
+      }
+      if (raw.length * widest > MAX_CELLS) {
+        return {
+          ok: false, error: MSG.tooManyCells, format: format,
+          delimiterKey: "auto", delimiterChar: ",", delimiterLabel: MSG.autoLabel,
+          delimiterAuto: true, delimiterDetected: false,
+          rows: [], rowCount: 0, dataRowCount: 0, columnCount: 0,
+          hasData: false, markdown: "", html: "", output: ""
+        };
+      }
       var norm = normalizeRows(raw);
       var hasData = norm.rows.length > 0;
```
