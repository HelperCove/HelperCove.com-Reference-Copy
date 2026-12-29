# budget-planner source diff (step3)
Only src/budget-planner.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/budget-planner.html
+++ after/src/budget-planner.html
@@ -410,5 +410,5 @@
             <tr><td>Transactions before a slow-page warning</td><td>10,000</td></tr>
             <tr><td>JSON backup file</td><td>20 MB</td></tr>
-            <tr><td>Amount field</td><td>20 characters, up to $900,000,000,000.00</td></tr>
+            <tr><td>Amount field</td><td>20 characters, up to $900,000,000.00</td></tr>
             <tr><td>Name fields</td><td>Income and goal names 60, category names 50, descriptions 120, rule text 40 characters</td></tr>
             <tr><td>Preview lists</td><td>First 25 import rows, first 50 rejected rows shown</td></tr>
@@ -436,5 +436,6 @@
     const APP_ID = "helpercove-budget-planner";
     const VERSION = 1;
-    const MAX_MONEY_CENTS = 9e13;      // largest amount: $900,000,000,000.00 in cents
+    const MAX_MONEY_CENTS = 9e10;      // largest amount: $900,000,000.00 in cents; x MAX_BACKUP_ROWS stays below 2^53
+    const MAX_CSV_COLUMNS = 100;       // fields kept per CSV row (columns)
     const MAX_MONEY_TEXT = 32;         // longest money string accepted by the parser (chars)
     const MAX_MONEY_FIELD = 20;        // maxlength of every amount input (chars)
@@ -527,4 +528,5 @@
       backupBadJson: "This file is not valid JSON.",
       backupWrongApp: "This is not a Budget Planner backup file.",
+      backupWrongVersion: "This backup was made by a different version of the planner.",
       backupMissing: "The backup file is missing budget or transaction lists.",
       backupReadFail: "Could not restore this backup file.",
@@ -774,11 +776,12 @@
       const errors = [];
       const s = String(text ?? "").replace(/^\uFEFF/, "");
+      const rows = [];
+      if (s.length > MAX_CSV_BYTES) { errors.push(MSG.csvTooBig); return { delimiter: ",", rows, errors }; }
       const d = delimiter || detectDelimiter(s);
-      const rows = [];
       if (!s.length) return { delimiter: d, rows, errors };
       let row = []; let field = ""; let inQ = false; let i = 0;
-      const endField = () => { row.push(field); field = ""; };
+      const endField = () => { if (row.length < MAX_CSV_COLUMNS) row.push(field); field = ""; };
       const endRow = () => { endField(); rows.push(row); row = []; };
-      while (i < s.length) {
+      while (i < s.length && rows.length <= IMPORT_CAP + 1) {
         const ch = s[i];
         if (inQ) {
@@ -929,10 +932,10 @@
      * @param {boolean} [guard] - false for plain numbers.
      * @returns {string} CSV-safe cell text.
-     * EDGE: text starting with = + - @ is prefixed with a quote and wrapped in double quotes.
+     * EDGE: text starting with = + - @ (after any leading space or control character) or with a tab/CR/LF is prefixed with a quote and wrapped in double quotes.
      * WHY: exported transaction text could run as a formula in a spreadsheet without the guard.
      */
     function csvCell(value, guard = true) {
       const s = String(value ?? "");
-      if (guard && /^[=+\-@]/.test(s)) return `"'${s.replace(/"/g, "\"\"")}"`;
+      if (guard && /^[\s\u0000-\u001f]*[=+\-@]|^[\t\r\n]/.test(s)) return `"'${s.replace(/"/g, "\"\"")}"`;
       if (/[",\r\n]/.test(s)) return `"${s.replace(/"/g, "\"\"")}"`;
       return s;
@@ -1151,5 +1154,5 @@
      * @param {{name:string,targetCents:number|null,currentCents:number|null,targetDate:string}} goal - form values in cents.
      * @returns {string[]} error messages; empty when valid.
-     * EDGE: blank saved amount counts as 0; the target date must be YYYY-MM-DD.
+     * EDGE: a null saved amount (unparsable text) is an error, the caller maps a blank field to 0; the target date must be YYYY-MM-DD.
      * WHY: matches the live goal rules (positive target, non-negative saved, optional date).
      */
@@ -1160,6 +1163,6 @@
       const targetCents = Number.isInteger(goal && goal.targetCents) ? goal.targetCents : null;
       if (targetCents === null || targetCents <= 0) errors.push(MSG.goalTargetInvalid);
-      const currentCents = Number.isInteger(goal && goal.currentCents) ? goal.currentCents : 0;
-      if (currentCents < 0) errors.push(MSG.goalCurrentInvalid);
+      const currentCents = Number.isInteger(goal && goal.currentCents) ? goal.currentCents : null;
+      if (currentCents === null || currentCents < 0) errors.push(MSG.goalCurrentInvalid);
       const targetDate = String((goal && goal.targetDate) ?? "").trim();
       if (targetDate && !/^\d{4}-(0[1-9]|1[0-2])-\d{2}$/.test(targetDate)) errors.push(MSG.goalDateInvalid);
@@ -1214,13 +1217,18 @@
       try { data = JSON.parse(String(text ?? "")); } catch (e) { throw new Error(MSG.backupBadJson); }
       if (!data || typeof data !== "object" || data.app !== APP_ID) throw new Error(MSG.backupWrongApp);
+      if (data.version !== VERSION) throw new Error(MSG.backupWrongVersion);
       if (!Array.isArray(data.budgets) || !Array.isArray(data.transactions)) throw new Error(MSG.backupMissing);
-      const rawCount = data.budgets.length + data.transactions.length + (Array.isArray(data.goals) ? data.goals.length : 0) + (Array.isArray(data.rules) ? data.rules.length : 0);
+      let rawCount = data.budgets.length + data.transactions.length + (Array.isArray(data.goals) ? data.goals.length : 0) + (Array.isArray(data.rules) ? data.rules.length : 0);
+      for (const b of data.budgets) {
+        if (b && typeof b === "object") rawCount += (Array.isArray(b.income) ? b.income.length : 0) + (Array.isArray(b.categories) ? b.categories.length : 0);
+      }
       if (rawCount > MAX_BACKUP_ROWS) throw new Error(MSG.backupTooMany);
+      const okDate = (s) => parseDateToISO(s, "YMD") === s;
       const budgets = data.budgets.filter((b) => b && isValidMonth(b.month)).map((b) => ({
         month: b.month,
-        income: Array.isArray(b.income) ? b.income.filter((i) => i && Number.isInteger(i.plannedCents) && Math.abs(i.plannedCents) <= MAX_MONEY_CENTS).map((i) => ({ id: String(i.id || newId("inc")), label: String(i.label || "Income").slice(0, MAX_LABEL), plannedCents: i.plannedCents })) : [],
-        categories: Array.isArray(b.categories) ? b.categories.filter((c) => c && Number.isInteger(c.plannedCents) && Math.abs(c.plannedCents) <= MAX_MONEY_CENTS).map((c) => ({ id: String(c.id || newId("cat")), name: String(c.name || "Category").slice(0, MAX_CAT_NAME), group: String(c.group || "Other").slice(0, 40), plannedCents: c.plannedCents })) : []
+        income: Array.isArray(b.income) ? b.income.filter((i) => i && Number.isInteger(i.plannedCents) && i.plannedCents >= 0 && i.plannedCents <= MAX_MONEY_CENTS).map((i) => ({ id: String(i.id || newId("inc")), label: String(i.label || "Income").slice(0, MAX_LABEL), plannedCents: i.plannedCents })) : [],
+        categories: Array.isArray(b.categories) ? b.categories.filter((c) => c && Number.isInteger(c.plannedCents) && c.plannedCents >= 0 && c.plannedCents <= MAX_MONEY_CENTS).map((c) => ({ id: String(c.id || newId("cat")), name: String(c.name || "Category").slice(0, MAX_CAT_NAME), group: String(c.group || "Other").slice(0, 40), plannedCents: c.plannedCents })) : []
       }));
-      const transactions = data.transactions.filter((t) => t && isValidMonth(String(t.month || t.date || "").slice(0, 7)) && (t.type === "income" || t.type === "expense") && Number.isInteger(t.amountCents) && t.amountCents > 0 && t.amountCents <= MAX_MONEY_CENTS && /^\d{4}-\d{2}-\d{2}$/.test(String(t.date))).map((t) => ({
+      const transactions = data.transactions.filter((t) => t && okDate(String(t.date)) && (t.type === "income" || t.type === "expense") && Number.isInteger(t.amountCents) && t.amountCents > 0 && t.amountCents <= MAX_MONEY_CENTS).map((t) => ({
         id: String(t.id || newId("tx")),
         date: String(t.date),
@@ -1237,5 +1245,5 @@
         targetCents: Number.isInteger(g.targetCents) && g.targetCents > 0 && g.targetCents <= MAX_MONEY_CENTS ? g.targetCents : 0,
         currentCents: Number.isInteger(g.currentCents) && g.currentCents >= 0 && g.currentCents <= MAX_MONEY_CENTS ? g.currentCents : 0,
-        targetDate: /^\d{4}-\d{2}-\d{2}$/.test(String(g.targetDate || "")) ? String(g.targetDate) : ""
+        targetDate: okDate(String(g.targetDate || "")) ? String(g.targetDate) : ""
       })).filter((g) => g.targetCents > 0) : [];
       const rules = Array.isArray(data.rules) ? data.rules.filter((r) => r && String(r.keyword || "").trim() && String(r.category || "").trim()).map((r) => ({ keyword: String(r.keyword).trim().slice(0, MAX_RULE_TEXT), category: String(r.category).trim().slice(0, MAX_RULE_TEXT) })) : [];
@@ -1830,5 +1838,5 @@
       if (!parsed.rows.length) {
         $("mappingBox").hidden = true;
-        setStatus(MSG.csvEmpty, "err");
+        setStatus(parsed.errors.length ? parsed.errors[0] : MSG.csvEmpty, "err");
         return;
       }
```
