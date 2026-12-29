# budget-planner source diff (r2)
Only src/budget-planner.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/budget-planner.html
+++ after/src/budget-planner.html
@@ -507,4 +507,5 @@
       csvEmpty: "Paste CSV rows or choose a CSV file first.",
       csvTooBig: "This file is larger than 8 MB. Split it before importing.",
+      plannedFull: `This plan already holds ${MAX_BACKUP_ROWS} income and category rows. Delete some before adding more.`,
       txsFull: `This plan already holds ${MAX_BACKUP_ROWS} transactions. Delete some or export a backup before adding more.`,
       csvReadFail: "Could not read the selected file.",
@@ -779,5 +780,5 @@
       const rows = [];
       let bytes = 0; // UTF-8 byte estimate (surrogate halves count 2 each, exact for pairs)
-      for (let k = 0; k < s.length && bytes <= MAX_CSV_BYTES; k++) { const u = s.charCodeAt(k); bytes += u < 0x80 ? 1 : u < 0x800 ? 2 : (u >= 0xD800 && u < 0xE000) ? 2 : 3; }
+      for (let k = 0; k < s.length && bytes <= MAX_CSV_BYTES; k++) { const u = s.charCodeAt(k); bytes += u < 0x80 ? 1 : u < 0x800 ? 2 : (u >= 0xD800 && u < 0xDC00 && (s.charCodeAt(k + 1) & 0xFC00) === 0xDC00) ? (k++, 4) : 3; }
       if (bytes > MAX_CSV_BYTES) { errors.push(MSG.csvTooBig); return { delimiter: ",", rows, errors }; }
       const d = delimiter || detectDelimiter(s);
@@ -2067,6 +2068,8 @@
         setStatus(added ? MSG.starterAdded(added) : MSG.starterAlready, added ? "ok" : "");
       });
+      const plannedRowsFull = () => { let n = 0; for (const bb of state.budgets.values()) n += bb.income.length + bb.categories.length; return n >= MAX_BACKUP_ROWS; };
       $("incomeForm").addEventListener("submit", (e) => {
         e.preventDefault();
+        if (plannedRowsFull()) { setStatus(MSG.plannedFull, "err"); return; }
         const label = $("incomeLabel").value.trim();
         const cents = parseMoneyToCents($("incomeAmount").value);
@@ -2111,4 +2114,5 @@
       $("catForm").addEventListener("submit", (e) => {
         e.preventDefault();
+        if (plannedRowsFull()) { setStatus(MSG.plannedFull, "err"); return; }
         const name = $("catName").value.trim();
         const group = $("catGroup").value;
```
