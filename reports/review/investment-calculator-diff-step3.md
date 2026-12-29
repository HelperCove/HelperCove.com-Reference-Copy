# investment-calculator source diff (step3)
Only src/investment-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/investment-calculator.html
+++ after/src/investment-calculator.html
@@ -531,5 +531,5 @@
       var startFuture = starting * growthFactor;
       if (goal <= startFuture) return 0;
-      var annuity = ((growthFactor - 1) / i) * (1 + i * beginFlag);
+      var annuity = (Math.expm1(n * Math.log1p(i)) / i) * (1 + i * beginFlag); // stable for tiny i (no 1+i cancellation)
       if (annuity <= 0 || !isFinite(annuity)) return NaN;
       return Math.max(0, (goal - startFuture) / annuity);
```
