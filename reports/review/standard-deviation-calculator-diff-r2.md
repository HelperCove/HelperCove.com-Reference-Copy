# standard-deviation-calculator source diff (r2)
Only src/standard-deviation-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/standard-deviation-calculator.html
+++ after/src/standard-deviation-calculator.html
@@ -392,5 +392,5 @@
     function buildFormulaLines(s, values) {
       const sumTerms = values.map(formatValue);
-      const devTerms = values.map(function (x) { return "(" + formatValue(x) + " − " + formatValue(Number(s.mean.toPrecision(10))) + ")²"; });
+      const devTerms = values.map(function (x) { return "(" + formatValue(x) + " − " + formatValue(s.mean) + ")²"; });
       const lines = [];
       lines.push("Mean: μ = (" + joinTerms(sumTerms, " + ") + ") / " + s.n + " = " + fmt(s.mean, LIMITS.MEAN_DP));
```
