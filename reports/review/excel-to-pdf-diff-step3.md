# excel-to-pdf source diff (step3)
Only src/excel-to-pdf.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/excel-to-pdf.html
+++ after/src/excel-to-pdf.html
@@ -539,4 +539,7 @@
     const FOOTER_BLOCK_H = 20;
     const REVOKE_DELAY_MS = 4000;
+    // [LIMIT] an XLSX file may declare at most 200 MB unpacked in total and 2,000 zip entries; checked before any inflation.
+    const MAX_XLSX_UNPACKED = 200 * 1024 * 1024;
+    const MAX_ZIP_ENTRIES = 2000;
 
     // [SEC:msg-templates]
@@ -560,4 +563,5 @@
         xlsxBad: "This XLSX file could not be read. Check that it is a valid Excel workbook and try again.",
         xlsxNoSheets: "This XLSX file has no sheets.",
+        xlsxTooLarge: "This XLSX file unpacks to more than 200 MB, which is too large to read safely. Export the sheet you need as CSV or save a smaller workbook.",
         readFail: "This file could not be read. Check that it is a valid CSV, TSV, or XLSX file.",
         noData: "No table data was found in this file. Check that the file contains rows and columns of values.",
@@ -741,4 +745,38 @@
     }
 
+    /**
+     * Add up the unpacked sizes a zip file declares in its central directory, without inflating anything.
+     * @param {Uint8Array} bytes - whole .xlsx file.
+     * @returns {number} declared unpacked bytes in total, Infinity when the sizes or entry count are over the caps or use zip64, or -1 when no zip directory is found.
+     * EDGE: a truncated or non-zip file returns -1 so the XLSX reader reports it as unreadable.
+     * WHY: SheetJS inflates every sheet before the row and column caps apply, so a small zip bomb is refused here first.
+     */
+    // [SECURITY] reads only fixed-offset header numbers from untrusted bytes; nothing is inflated or run.
+    // [LIMIT] MAX_XLSX_UNPACKED total and MAX_ZIP_ENTRIES entries.
+    function declaredZipSize(bytes) {
+      const len = bytes.length;
+      if (len < 22) return -1;
+      const dv = new DataView(bytes.buffer, bytes.byteOffset, len);
+      let eocd = -1;
+      for (let p = len - 22; p >= 0 && p >= len - 22 - 65535; p--) {
+        if (dv.getUint32(p, true) === 0x06054b50) { eocd = p; break; }
+      }
+      if (eocd < 0) return -1;
+      const count = dv.getUint16(eocd + 10, true);
+      let pos = dv.getUint32(eocd + 16, true);
+      if (count === 0xffff || pos === 0xffffffff) return Infinity;
+      if (count > MAX_ZIP_ENTRIES) return Infinity;
+      let total = 0;
+      for (let k = 0; k < count; k++) {
+        if (pos + 46 > len || dv.getUint32(pos, true) !== 0x02014b50) return -1;
+        const usize = dv.getUint32(pos + 24, true);
+        if (usize === 0xffffffff) return Infinity;
+        total += usize;
+        if (total > MAX_XLSX_UNPACKED) return Infinity;
+        pos += 46 + dv.getUint16(pos + 28, true) + dv.getUint16(pos + 30, true) + dv.getUint16(pos + 32, true);
+      }
+      return total;
+    }
+
     // [SEC:delimiter]
     /**
@@ -754,6 +792,15 @@
       const ext = extensionOf(filename);
       if (ext === "tsv" || ext === "tab") return "\t";
+      const src = String(text);
       let first = "";
-      for (const line of String(text).split(/\r\n|\n|\r/)) { if (line.trim() !== "") { first = line; break; } }
+      let pos = 0;
+      // [PERF] scan line by line and stop at the first non-empty line; never split the whole text.
+      while (pos < src.length) {
+        let end = pos;
+        while (end < src.length && src[end] !== "\n" && src[end] !== "\r") end++;
+        const line = src.slice(pos, end);
+        if (line.trim() !== "") { first = line; break; }
+        pos = end + 1;
+      }
       const counts = { ",": 0, ";": 0, "\t": 0, "|": 0 };
       let inQ = false;
@@ -774,14 +821,19 @@
      * @param {string} text - whole file text.
      * @param {string} delimiter - single delimiter character (default comma).
-     * @returns {Array<Array<string>>} rows of raw field strings; trailing blank rows removed.
-     * EDGE: BOM stripped; CRLF, LF, and CR line ends; an unclosed quote keeps the rest of the text as one field.
-     * WHY: own parser so CSV and TSV never need the heavier XLSX library.
+     * @param {number} [maxRows] - rows to keep (default MAX_ROWS); later rows are counted, not stored.
+     * @param {number} [maxCols] - columns to keep (default MAX_COLS); one extra slot marks "more columns have data".
+     * @returns {{rows: Array<Array<string>>, extraRows: number}} kept rows of raw field strings (trailing blank rows removed) and how many non-blank rows came after the kept ones.
+     * EDGE: BOM stripped; CRLF, LF, and CR line ends; an unclosed quote keeps the rest of the text as one field; each kept row has at most maxCols + 1 fields.
+     * WHY: own parser so CSV and TSV never need the heavier XLSX library; the caps stop a hostile file from building millions of rows or fields.
      */
     // [SECURITY] untrusted file text is parsed here; output is plain strings shown with textContent only.
+    // [LIMIT] keeps MAX_ROWS rows and MAX_COLS + 1 fields per row while parsing, so memory stays small.
     // [PERF] one pass over the text; the 25 MB size cap bounds the work.
-    function parseDelimited(text, delimiter) {
+    function parseDelimited(text, delimiter, maxRows, maxCols) {
       let src = String(text == null ? "" : text);
       if (src.charCodeAt(0) === 0xfeff) src = src.slice(1);
       const delim = delimiter || ",";
+      const rowCap = Number.isFinite(maxRows) ? Math.max(1, maxRows) : MAX_ROWS;
+      const colCap = Number.isFinite(maxCols) ? Math.max(1, maxCols) : MAX_COLS;
       const rows = [];
       let row = [];
@@ -791,6 +843,24 @@
       const n = src.length;
       let sawAny = false;
-      const pushField = () => { row.push(field); field = ""; };
-      const pushRow = () => { pushField(); rows.push(row); row = []; };
+      let fieldIndex = 0;
+      let rowIndex = 0;
+      let rowHasText = false;
+      let lastTextRow = -1;
+      const pushField = () => {
+        if (fieldIndex <= colCap) row.push(field);
+        else if (field !== "" && row[colCap] === "") row[colCap] = field;
+        if (!rowHasText && field.trim() !== "") rowHasText = true;
+        fieldIndex++;
+        field = "";
+      };
+      const pushRow = () => {
+        pushField();
+        if (rowHasText) lastTextRow = rowIndex;
+        if (rowIndex < rowCap) rows.push(row);
+        rowIndex++;
+        row = [];
+        fieldIndex = 0;
+        rowHasText = false;
+      };
       while (i < n) {
         const ch = src[i];
@@ -813,5 +883,5 @@
       if (inQ || field !== "" || row.length > 0 || sawAny) pushRow();
       while (rows.length > 0 && rows[rows.length - 1].every(c => c.trim() === "")) rows.pop();
-      return rows;
+      return { rows: rows, extraRows: Math.max(0, lastTextRow + 1 - rowCap) };
     }
 
@@ -1554,4 +1624,6 @@
           const XLSX = window.XLSX;
           const buf = await file.arrayBuffer();
+          const declared = declaredZipSize(new Uint8Array(buf));
+          if (declared === Infinity) throw new Error(MSG.file.xlsxTooLarge);
           let wb;
           try { wb = XLSX.read(new Uint8Array(buf), { type: "array", cellFormula: false, cellHTML: false, cellStyles: false }); }
@@ -1574,6 +1646,6 @@
           const text = await file.text();
           const delim = sniffDelimiter(text, file.name);
-          const raw = parseDelimited(text, delim);
-          applyRows(raw, 0, 0);
+          const parsed = parseDelimited(text, delim, MAX_ROWS, MAX_COLS);
+          applyRows(parsed.rows, parsed.extraRows, 0);
         }
       } catch (err) {
@@ -2423,10 +2495,14 @@
      * @param {KeyboardEvent} e - key event.
      * @returns {void}
-     * EDGE: ignored while the export is busy so a PDF build is not lost.
+     * EDGE: ignored while the export is busy so a PDF build is not lost, and while focus is in an input, select or textarea so typing never wipes the file.
      * WHY: one keyboard shortcut to clear the workspace, as in other HelperCove tools.
      */
     // [DECISION] Escape is the only shortcut added (the live page had none); it calls the same resetAll() as Clear.
     function onKeyDown(e) {
-      if (e.key === "Escape" && !state.busy) resetAll();
+      if (e.key !== "Escape" || state.busy) return;
+      const t = e.target;
+      const tag = t && t.tagName ? t.tagName : "";
+      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;
+      resetAll();
     }
 
```
