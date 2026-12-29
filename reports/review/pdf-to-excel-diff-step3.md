# pdf-to-excel source diff (step3)
Only src/pdf-to-excel.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/pdf-to-excel.html
+++ after/src/pdf-to-excel.html
@@ -496,5 +496,6 @@
       maxRows: 2000,              // rows kept per table
       maxTables: 60,              // tables kept in one run
-      scanMinChars: 4,            // page with fewer text chars and no table looks like a scan
+      maxItemsPerPage: 50000,     // text items kept per page (memory bound for hostile PDFs)
+      scanMinChars: 4,          // page with fewer text chars and no table looks like a scan
       pdfRefuseBytes: 250 * 1024 * 1024 // refuse a PDF above 250 MB
     });
@@ -665,4 +666,5 @@
       const out = [];
       for (const raw of rawItems || []) {
+        if (out.length >= LIMITS.maxItemsPerPage) break; // [LIMIT] S2-1: bound items kept per page
         if (!raw || typeof raw.str !== "string") continue;
         const t = Array.isArray(raw.transform) ? raw.transform : [12, 0, 0, 12, 0, 0];
@@ -839,11 +841,19 @@
      */
     function columnsFromBlock(block) {
-      const seed = block.lines.slice().sort((a, b) => b.cells.length - a.cells.length)[0];
-      if (!seed) return null;
-      const cols = seed.cells.map((c) => ({ min: c.x0, max: c.x1 }));
+      // [LIMIT] Rows and columns are cut before any grid is allocated (S2-1), so a hostile PDF cannot build a huge grid first.
+      const keptLines = block.lines.slice(0, LIMITS.maxRows);
+      const cappedRows = block.lines.length > LIMITS.maxRows;
+      let cappedCols = false;
+      const lineCells = keptLines.map((line) => {
+        if (line.cells.length > LIMITS.maxCols) { cappedCols = true; return line.cells.slice(0, LIMITS.maxCols); }
+        return line.cells;
+      });
+      let seedCells = null;
+      for (const cellsOfLine of lineCells) { if (!seedCells || cellsOfLine.length > seedCells.length) seedCells = cellsOfLine; }
+      if (!seedCells) return null;
+      const cols = seedCells.map((c) => ({ min: c.x0, max: c.x1 }));
       if (cols.length < 2) return null;
       const rows = [];
-      for (const line of block.lines) {
-        const cells = line.cells;
+      for (const cells of lineCells) {
         const row = new Array(cols.length).fill("");
         if (cells.length === cols.length) {
@@ -879,14 +889,6 @@
       if (usedCols.length < 2) return null;
       let grid = rows.map((r) => usedCols.map((c) => r[c]));
-      let truncatedCols = false;
-      if (grid[0].length > LIMITS.maxCols) {
-        grid = grid.map((r) => r.slice(0, LIMITS.maxCols));
-        truncatedCols = true;
-      }
-      let truncatedRows = false;
-      if (grid.length > LIMITS.maxRows) {
-        grid = grid.slice(0, LIMITS.maxRows);
-        truncatedRows = true;
-      }
+      const truncatedCols = cappedCols;
+      const truncatedRows = cappedRows;
       const colsCount = grid[0].length;
       if (colsCount < 2 || grid.length < 2) return null;
@@ -961,7 +963,7 @@
         const pageTables = [];
         for (const block of blocks) {
+          if (tables.length + pageTables.length >= LIMITS.maxTables) { tablesTruncated = true; break; }
           const result = columnsFromBlock(block);
           if (!result) continue;
-          if (tables.length + pageTables.length >= LIMITS.maxTables) { tablesTruncated = true; break; }
           pageTables.push({
             page: page.pageNumber,
@@ -1658,5 +1660,5 @@
     async function loadFile(file) {
       if (!file) return;
-      if (state.scanning) { state.cancelRequested = true; }
+      if (state.scanning) { state.extractionSeq++; state.scanning = false; state.cancelRequested = false; } // L3-2: old run exits silently
       const name = file.name || "document.pdf";
       if (!/\.pdf$/i.test(name) && file.type !== "application/pdf") {
```
