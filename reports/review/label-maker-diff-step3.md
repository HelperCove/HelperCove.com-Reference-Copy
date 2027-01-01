# label-maker source diff (step3)
Only src/label-maker.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/label-maker.html
+++ after/src/label-maker.html
@@ -167,6 +167,6 @@
               <div><label for="sheetSel">Paper</label><select id="sheetSel"><option value="letter">US Letter (portrait)</option><option value="a4">A4 (portrait)</option></select></div>
               <div><label for="presetSel">Label size</label><select id="presetSel"><option value="address">Address label 50.8 × 101.6 mm</option><option value="return">Return address label 25.4 × 66.675 mm</option><option value="shipping">Shipping label 101.6 × 152.4 mm</option><option value="round">Round label 50.8 × 50.8 mm</option><option value="badge">Name badge 76.2 × 101.6 mm</option><option value="folder">Folder label 50.8 × 88.9 mm</option></select></div>
-              <div><label for="labelW">Label width (mm)</label><input id="labelW" type="number" inputmode="decimal" min="5" max="300" step="0.01"></div>
-              <div><label for="labelH">Label height (mm)</label><input id="labelH" type="number" inputmode="decimal" min="5" max="300" step="0.01"></div>
+              <div><label for="labelW">Label width (mm)</label><input id="labelW" type="number" inputmode="decimal" min="5" max="300" step="0.001"></div>
+              <div><label for="labelH">Label height (mm)</label><input id="labelH" type="number" inputmode="decimal" min="5" max="300" step="0.001"></div>
               <div><label for="cols">Columns (1–30)</label><input id="cols" type="number" inputmode="numeric" min="1" max="30" step="1"></div>
               <div><label for="rows">Rows (1–30)</label><input id="rows" type="number" inputmode="numeric" min="1" max="30" step="1"></div>
@@ -340,4 +340,9 @@
     const WIN1252_EXTRAS = "€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ";
     const MAX_CSV_CHARS = 200000;
+    /* [LIMIT] Import file sizes are checked in bytes before the file is read (CSV: 200k chars x up to 4 UTF-8 bytes; project: CSV + labels + a 1.5 MB logo as base64). */
+    const MAX_CSV_FILE_BYTES = 800000;
+    const MAX_PROJECT_FILE_BYTES = 4194304;
+    /* A CSV column index can never exceed the CSV character cap (each column needs at least one delimiter). */
+    const MAX_CSV_COLUMN_INDEX = MAX_CSV_CHARS;
 
     // [SEC:messages]
@@ -356,4 +361,6 @@
       projectBadJson: "That file is not valid JSON.",
       projectWrong: "That JSON file is not a HelperCove label project.",
+      projectFileBig: "That project file is larger than 4 MB and was not loaded.",
+      csvFileBig: "That CSV file is larger than 800 KB and was not loaded.",
       pdfUnavailable: "The PDF writer did not load. Reload the page and try again.",
       pdfBlocked: "Fix the fit warnings before you download the PDF.",
@@ -423,4 +430,15 @@
     }
     /**
+     * Round a number to three decimal places (keeps preset sizes such as 66.675 mm exact).
+     * @param {number} n - value to round.
+     * @returns {number} rounded value.
+     * EDGE: non-finite becomes 0.
+     * WHY: the spec rounds geometry totals to two decimals, not the label size itself.
+     */
+    function round3(n) {
+      const v = Number(n);
+      return isFinite(v) ? Math.round(v * 1000) / 1000 : 0;
+    }
+    /**
      * Clamp a number into a range.
      * @param {number} n - value to clamp.
@@ -531,6 +549,6 @@
         sheet: sheetKey,
         preset: presetKey,
-        labelW: round2(clamp(num(r.labelW, pre.w), LIMITS.labelMinMm, LIMITS.labelMaxMm)),
-        labelH: round2(clamp(num(r.labelH, pre.h), LIMITS.labelMinMm, LIMITS.labelMaxMm)),
+        labelW: round3(clamp(num(r.labelW, pre.w), LIMITS.labelMinMm, LIMITS.labelMaxMm)),
+        labelH: round3(clamp(num(r.labelH, pre.h), LIMITS.labelMinMm, LIMITS.labelMaxMm)),
         rows: clampInt(num(r.rows, 2), LIMITS.rowsMin, LIMITS.rowsMax),
         cols: clampInt(num(r.cols, 3), LIMITS.colsMin, LIMITS.colsMax),
@@ -600,9 +618,21 @@
      */
     function detectDelimiter(src) {
-      const head = String(src).split(/\r?\n/)[0] || "";
+      // Count separators only outside quoted fields, over the whole first logical header record (it may span lines).
+      const text = String(src);
       const counts = { ",": 0, ";": 0, "\t": 0 };
-      for (let i = 0; i < head.length; i++) {
-        const ch = head.charAt(i);
-        if (Object.prototype.hasOwnProperty.call(counts, ch)) counts[ch] += 1;
+      let inQuotes = false, atStart = true;
+      for (let i = 0; i < text.length; i++) {
+        const ch = text.charAt(i);
+        if (inQuotes) {
+          if (ch === "\"") {
+            if (text.charAt(i + 1) === "\"") i += 1;
+            else inQuotes = false;
+          }
+          continue;
+        }
+        if (ch === "\n") break;
+        if (ch === "\"" && atStart) { inQuotes = true; atStart = false; continue; }
+        if (ch === "," || ch === ";" || ch === "\t") { counts[ch] += 1; atStart = true; continue; }
+        if (ch !== "\r") atStart = false;
       }
       let best = ",";
@@ -1002,5 +1032,5 @@
       for (let k = 0; k < LIMITS.linesMax; k++) {
         const v = Array.isArray(c.mapping) ? Number(c.mapping[k]) : -1;
-        mapping.push(isFinite(v) ? clampInt(v, -1, 100) : -1);
+        mapping.push(isFinite(v) ? clampInt(v, -1, MAX_CSV_COLUMN_INDEX) : -1);
       }
       const data = {
@@ -1037,5 +1067,5 @@
       for (let k = 0; k < LIMITS.linesMax; k++) {
         const v = Array.isArray(rawCsv.mapping) ? Number(rawCsv.mapping[k]) : -1;
-        mapping.push(isFinite(v) ? clampInt(v, -1, 100) : -1);
+        mapping.push(isFinite(v) ? clampInt(v, -1, MAX_CSV_COLUMN_INDEX) : -1);
       }
       const csv = { text: String(rawCsv.text === undefined || rawCsv.text === null ? "" : rawCsv.text).slice(0, MAX_CSV_CHARS), mapping: mapping };
@@ -1681,4 +1711,6 @@
       if (!file) return;
       let text = "";
+      // [LIMIT] project files over 4 MB are refused before they are read.
+      if (file.size > MAX_PROJECT_FILE_BYTES) { setStatus(MSG.projectFileBig, "err"); return; }
       try {
         text = await file.text();
@@ -1809,4 +1841,10 @@
       const file = ev.target.files && ev.target.files[0];
       if (!file) return;
+      // [LIMIT] CSV files over 800 KB are refused before they are read.
+      if (file.size > MAX_CSV_FILE_BYTES) {
+        setStatus(MSG.csvFileBig, "err");
+        ev.target.value = "";
+        return;
+      }
       try {
         const text = await file.text();
@@ -1830,5 +1868,5 @@
       const k = Number(t.getAttribute("data-line"));
       if (!isFinite(k) || k < 0 || k >= LIMITS.linesMax) return;
-      state.csv.mapping[k] = clampInt(t.value, -1, 100);
+      state.csv.mapping[k] = clampInt(t.value, -1, MAX_CSV_COLUMN_INDEX);
     }
     /**
```
