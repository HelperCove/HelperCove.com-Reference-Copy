# bank-statement-to-csv source diff (step3)
Only src/bank-statement-to-csv.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/bank-statement-to-csv.html
+++ after/src/bank-statement-to-csv.html
@@ -989,4 +989,16 @@
     // [SEC:export-matrix]
     /**
+     * Stop a spreadsheet from reading exported text as a formula.
+     * @param {*} value - date or description text.
+     * @returns {string} the text, with a leading apostrophe when it starts with = + - @ tab or CR.
+     * EDGE: only text cells go through this; amount cells stay plain numbers.
+     * WHY: statement text is untrusted and Excel or Sheets may run a leading "=" as a formula.
+     */
+    function neutralizeFormula(value) {
+      const text = String(value == null ? "" : value);
+      return /^[=+\-@\t\r]/.test(text) ? "'" + text : text;
+    }
+
+    /**
      * Build the export grid: header row plus one row per transaction, in the chosen sign and date style.
      * @param {Array<object>} rows - transaction rows with date, description, amount.
@@ -1009,6 +1021,6 @@
           const amount = Number.isFinite(row.amount) ? row.amount : null;
           matrix.push([
-            formatDateValue(row.date, dateFormat, defaultYear),
-            String(row.description == null ? "" : row.description).trim(),
+            neutralizeFormula(formatDateValue(row.date, dateFormat, defaultYear)),
+            neutralizeFormula(String(row.description == null ? "" : row.description).trim()),
             amount !== null && amount < 0 ? formatMoney(-amount) : "",
             amount !== null && amount > 0 ? formatMoney(amount) : ""
@@ -1027,6 +1039,6 @@
           }
           matrix.push([
-            formatDateValue(row.date, dateFormat, defaultYear),
-            String(row.description == null ? "" : row.description).trim(),
+            neutralizeFormula(formatDateValue(row.date, dateFormat, defaultYear)),
+            neutralizeFormula(String(row.description == null ? "" : row.description).trim()),
             amount !== null ? formatMoney(Math.abs(amount)) : "",
             type
@@ -1039,6 +1051,6 @@
         const amount = Number.isFinite(row.amount) ? row.amount : null;
         matrix.push([
-          formatDateValue(row.date, dateFormat, defaultYear),
-          String(row.description == null ? "" : row.description).trim(),
+          neutralizeFormula(formatDateValue(row.date, dateFormat, defaultYear)),
+          neutralizeFormula(String(row.description == null ? "" : row.description).trim()),
           amount !== null ? formatMoney(amount) : ""
         ]);
@@ -1588,5 +1600,5 @@
      */
     function makeRow(tx, rawText) {
-      return {
+      const row = {
         id: state.nextRowId++,
         date: tx ? tx.date : "",
@@ -1599,4 +1611,6 @@
         sourceRaw: rawText || null
       };
+      validateRowDate(row);
+      return row;
     }
 
```
