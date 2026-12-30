# solar-array-payback-estimator source diff (step3)
Only src/solar-array-payback-estimator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/solar-array-payback-estimator.html
+++ after/src/solar-array-payback-estimator.html
@@ -407,5 +407,5 @@
       var t = String(raw == null ? "" : raw).trim();
       if (t === "") return NaN;
-      if (!/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(t)) return NaN;
+      if (!/^[+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i.test(t)) return NaN;
       var v = Number(t);
       return isFinite(v) ? v : NaN;
@@ -584,5 +584,5 @@
         systemCost: systemCost, netCost: netCost, annualKWh: annualKWh, savings1: savings1,
         simplePayback: simplePayback, risingPayback: risingPayback,
-        roofOver: over > PANEL_EPS ? over : null
+        roofOver: over > 0 ? over : null
       };
     }
@@ -814,5 +814,5 @@
         clearResult();
         showErrors(checked.errors);
-        setStatus(MSG.errors[Object.keys(checked.errors)[0]] || "", "err");
+        setStatus(checked.errors[Object.keys(checked.errors)[0]] || "", "err");
         return;
       }
```
