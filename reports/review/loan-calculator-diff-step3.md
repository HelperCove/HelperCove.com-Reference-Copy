# loan-calculator source diff (step3)
Only src/loan-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/loan-calculator.html
+++ after/src/loan-calculator.html
@@ -272,4 +272,5 @@
     const SIM_MONTH_CAP = 1200; // [LIMIT] Safety cap on simulated months so the loop always ends.
     const ZERO_BALANCE = 0.005; // [LIMIT] Balance at or below this counts as paid off, in dollars.
+    const MAX_INPUT_CHARS = 40; // [LIMIT] Longest number text read from a field; longer text is rejected before any pattern runs.
     const MONTHS_PER_YEAR = 12; // Months in a year, used to convert a term in years.
     // [DECISION] Defaults follow the build spec: 25000 at 6.5% for 5 years with 100 extra per month.
@@ -421,5 +422,5 @@
      * @param {string|number} raw - text or number from an input field.
      * @returns {{ok:boolean, empty:boolean, value:(number|null)}} ok true with the number, empty true for a blank field, or ok false for malformed text.
-     * EDGE: blank text is reported as empty; "1,2,3", "1e3", "abc" and non-finite numbers are rejected.
+     * EDGE: blank text is reported as empty; "1,2,3", "1e3", "abc", text over MAX_INPUT_CHARS and non-finite numbers are rejected.
      * WHY: commas are allowed ("25,000" -> 25000) and a strict pattern stops Number() from reading partial numbers.
      */
@@ -432,4 +433,5 @@
       const t = raw.trim();
       if (!t) return { ok: false, empty: true, value: null };
+      if (t.length > MAX_INPUT_CHARS) return { ok: false, empty: false, value: null };
       let s = t;
       if (s.indexOf(",") !== -1) {
@@ -437,5 +439,5 @@
         s = s.replace(/,/g, "");
       }
-      if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(s)) return { ok: false, empty: false, value: null };
+      if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(s)) return { ok: false, empty: false, value: null };
       const n = Number(s);
       if (!Number.isFinite(n)) return { ok: false, empty: false, value: null };
```
