# break-even-calculator source diff (step3)
Only src/break-even-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/break-even-calculator.html
+++ after/src/break-even-calculator.html
@@ -282,5 +282,4 @@
     const MAX_FIELD_CHARS = 32;
     const MAX_DIGITS = 12;
-    const MAX_RESULT = 1e15; // [LIMIT] results above this are refused to keep whole-unit counts exact
     const EPS = 1e-9; // float-noise guard for half-up rounding and ceil
     const DEBOUNCE_MS = 200;
@@ -298,5 +297,4 @@
       negative: function (field) { return field + " cannot be negative."; },
       priceTooLow: "Price must be greater than variable cost: each sale would not cover its own cost.",
-      resultTooLarge: "These values give a result too large to show. Use smaller numbers or a larger margin.",
       fieldFixed: "Fixed costs",
       fieldPrice: "Price per unit",
@@ -475,4 +473,14 @@
     }
     /**
+     * Write a non-negative whole number as plain digits, never in exponent form.
+     * @param {number} n - finite whole number, 0 or more.
+     * @returns {string} digits only (for example 1e21 -> "1000000000000000000000").
+     * EDGE: values below 1e21 use String(); larger ones use toLocaleString without grouping.
+     * WHY: the spec has no result cap, so huge results must still read as plain numbers.
+     */
+    function digitsOf(n) {
+      return n < 1e21 ? String(n) : n.toLocaleString("en-US", { useGrouping: false, maximumFractionDigits: 0 });
+    }
+    /**
      * Format a non-negative number with 2 decimals, half up, and thousands separators.
      * @param {number} x - value to format.
@@ -487,5 +495,5 @@
       let frac = Math.round((r - whole) * 100);
       if (frac >= 100) { whole += 1; frac = 0; }
-      return groupThousands(String(whole)) + "." + (frac < 10 ? "0" : "") + String(frac);
+      return groupThousands(digitsOf(whole)) + "." + (frac < 10 ? "0" : "") + String(frac);
     }
     /**
@@ -498,5 +506,5 @@
     function formatWhole(x) {
       if (typeof x !== "number" || !Number.isFinite(x) || x < 0) return "—";
-      return groupThousands(String(Math.round(x)));
+      return groupThousands(digitsOf(Math.round(x)));
     }
     /**
@@ -548,5 +556,5 @@
       const all = [cm, ratio, units, wholeUnits, revenue, wholeRevenue, tUnits, tWhole, targetRevenue, targetWholeRevenue];
       for (let i = 0; i < all.length; i++) {
-        if (!Number.isFinite(all[i]) || all[i] > MAX_RESULT) return { ok: false, error: MSG.resultTooLarge, field: "" };
+        if (!Number.isFinite(all[i])) return { ok: false, error: MSG.priceTooLow, field: "price" };
       }
       return {
@@ -637,5 +645,5 @@
     const BreakEvenCalc = {
       DEFAULTS: DEFAULTS, CURRENCY_SYMBOLS: CURRENCY_SYMBOLS, MSG: MSG, DISCLAIMER: DISCLAIMER,
-      MAX_FIELD_CHARS: MAX_FIELD_CHARS, MAX_DIGITS: MAX_DIGITS, MAX_RESULT: MAX_RESULT,
+      MAX_FIELD_CHARS: MAX_FIELD_CHARS, MAX_DIGITS: MAX_DIGITS,
       parseAmount: parseAmount, currencySymbol: currencySymbol, validateInputs: validateInputs,
       bepUnits: bepUnits, bepRevenue: bepRevenue, targetUnits: targetUnits, marginRatio: marginRatio,
```
