# standard-deviation-calculator source diff (r1)
Only src/standard-deviation-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/standard-deviation-calculator.html
+++ after/src/standard-deviation-calculator.html
@@ -357,5 +357,5 @@
      * Format one data value for the substituted formula.
      * @param {number} x - data value.
-     * @returns {string} the value with up to 10 significant digits and no trailing zeros.
+     * @returns {string} the value at its full parsed precision (no digit cap); data values are never rounded.
      * EDGE: "-0" becomes "0"; tiny values like 1e-7 keep their digits (JS exponent text); non-finite shows "—".
      * WHY: the formula should show the numbers the user typed; the 6 dp display rule is for results only.
@@ -364,5 +364,5 @@
       if (typeof x !== "number" || !isFinite(x)) return "—";
       if (x === 0) return "0";
-      return String(Number(x.toPrecision(10)));
+      return String(x);
     }
 
@@ -392,5 +392,5 @@
     function buildFormulaLines(s, values) {
       const sumTerms = values.map(formatValue);
-      const devTerms = values.map(function (x) { return "(" + formatValue(x) + " − " + formatValue(s.mean) + ")²"; });
+      const devTerms = values.map(function (x) { return "(" + formatValue(x) + " − " + formatValue(Number(s.mean.toPrecision(10))) + ")²"; });
       const lines = [];
       lines.push("Mean: μ = (" + joinTerms(sumTerms, " + ") + ") / " + s.n + " = " + fmt(s.mean, LIMITS.MEAN_DP));
```
