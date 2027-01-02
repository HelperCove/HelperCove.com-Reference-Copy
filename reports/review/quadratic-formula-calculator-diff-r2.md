# quadratic-formula-calculator source diff (r2)
Only src/quadratic-formula-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/quadratic-formula-calculator.html
+++ after/src/quadratic-formula-calculator.html
@@ -316,4 +316,5 @@
      */
     function roundTo(x) {
+      if (!Number.isFinite(x) || Math.abs(x) >= 1e15) return x;
       const v = Math.round((x + ROUND_EPS) * 10000) / 10000;
       return v === 0 ? 0 : v;
```
