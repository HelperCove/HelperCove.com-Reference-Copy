# budget-planner source diff (r1)
Only src/budget-planner.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/budget-planner.html
+++ after/src/budget-planner.html
@@ -507,4 +507,5 @@
       csvEmpty: "Paste CSV rows or choose a CSV file first.",
       csvTooBig: "This file is larger than 8 MB. Split it before importing.",
+      txsFull: `This plan already holds ${MAX_BACKUP_ROWS} transactions. Delete some or export a backup before adding more.`,
       csvReadFail: "Could not read the selected file.",
       importReady: (ok, rej) => `${ok} row${ok === 1 ? "" : "s"} ready to import, ${rej} rejected. Nothing is saved until you click Import.`,
@@ -777,5 +778,7 @@
       const s = String(text ?? "").replace(/^\uFEFF/, "");
       const rows = [];
-      if (s.length > MAX_CSV_BYTES) { errors.push(MSG.csvTooBig); return { delimiter: ",", rows, errors }; }
+      let bytes = 0; // UTF-8 byte estimate (surrogate halves count 2 each, exact for pairs)
+      for (let k = 0; k < s.length && bytes <= MAX_CSV_BYTES; k++) { const u = s.charCodeAt(k); bytes += u < 0x80 ? 1 : u < 0x800 ? 2 : (u >= 0xD800 && u < 0xE000) ? 2 : 3; }
+      if (bytes > MAX_CSV_BYTES) { errors.push(MSG.csvTooBig); return { delimiter: ",", rows, errors }; }
       const d = delimiter || detectDelimiter(s);
       if (!s.length) return { delimiter: d, rows, errors };
@@ -1958,4 +1961,5 @@
       const res = state.importResult;
       if (!res || !res.ok || !res.transactions.length) return;
+      if (state.txs.length + res.transactions.length > MAX_BACKUP_ROWS) { setStatus(MSG.txsFull, "err"); return; }
       for (const t of res.transactions) state.txs.push(t);
       const n = res.transactions.length;
@@ -2180,4 +2184,5 @@
         const selCat = $("txCategory").value;
         const category = type === "income" && !selCat ? "Income" : (selCat || "Uncategorized");
+        if (state.txs.length >= MAX_BACKUP_ROWS) { setStatus(MSG.txsFull, "err"); return; }
         const tx = { id: newId("tx"), date, month: date.slice(0, 7), description: description.slice(0, MAX_DESC), category: category.slice(0, MAX_CAT_NAME), type, amountCents: cents };
         state.txs.push(tx);
```
