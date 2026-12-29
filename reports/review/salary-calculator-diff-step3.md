# salary-calculator source diff (step3)
Only src/salary-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/salary-calculator.html
+++ after/src/salary-calculator.html
@@ -848,10 +848,13 @@
       var statePpm = parseRatePpm(state.stateRate === "" ? "0" : state.stateRate);
       if (statePpm === null) { out.errors.push(MSG.offer.stateRate); return out; }
+      var effPpm = parseRatePpm(state.effectiveRate === "" ? "0" : state.effectiveRate);
+      if (state.taxMode === "effective" && effPpm === null) { out.errors.push(MSG.err.effectiveRate); return out; }
       var grossAfterPre = gross - pre;
       var taxable = Math.max(0, grossAfterPre - f.standardDeduction);
-      var federal = bracketTax(taxable, f.brackets);
+      var federal = state.taxMode === "effective" ? mulDiv(grossAfterPre, effPpm, PPM) : bracketTax(taxable, f.brackets);
       var stateTax = mulDiv(grossAfterPre, statePpm, PPM);
-      var ss = mulDiv(Math.min(grossAfterPre, table.fica.ssBase), table.fica.ssRate, PPM);
-      var medicare = mulDiv(grossAfterPre, table.fica.medicareRate, PPM);
+      /* S2-1: pre-tax here acts like a 401(k), so FICA wages are the full gross. */
+      var ss = mulDiv(Math.min(gross, table.fica.ssBase), table.fica.ssRate, PPM);
+      var medicare = mulDiv(gross, table.fica.medicareRate, PPM);
       var totalTax = federal + stateTax + ss + medicare;
       var net = gross - pre - totalTax;
```
