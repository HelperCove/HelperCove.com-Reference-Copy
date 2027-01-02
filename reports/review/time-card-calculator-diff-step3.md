# time-card-calculator source diff (step3)
Only src/time-card-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/time-card-calculator.html
+++ after/src/time-card-calculator.html
@@ -511,17 +511,21 @@
       }
       const weeklyOtMin = Math.max(0, totalMin - thresholdH * 60);
-      const otMin = opts.dailyOt ? Math.max(weeklyOtMin, dailyOtMin) : weeklyOtMin;
+      let otMin = opts.dailyOt ? Math.max(weeklyOtMin, dailyOtMin) : weeklyOtMin;
       if (otMin > totalMin) otMin = totalMin;
       const regularMin = totalMin - otMin;
       let payRegular = 0;
       let payOt = 0;
+      let payTotal = 0;
       const hasPay = rate !== null;
       if (hasPay) {
-        payRegular = roundCents((regularMin / 60) * rate);
-        payOt = roundCents((otMin / 60) * rate * mult);
+        const rawRegular = (regularMin / 60) * rate;
+        const rawOt = (otMin / 60) * rate * mult;
+        payRegular = roundCents(rawRegular);
+        payOt = roundCents(rawOt);
+        payTotal = roundCents(rawRegular + rawOt);
       }
       return {
         days: days, totalMin: totalMin, regularMin: regularMin, otMin: otMin,
-        hasPay: hasPay, rate: rate, payRegular: payRegular, payOt: payOt, payTotal: roundCents(payRegular + payOt),
+        hasPay: hasPay, rate: rate, payRegular: payRegular, payOt: payOt, payTotal: payTotal,
         errors: errors, anyUsed: anyUsed
       };
```
