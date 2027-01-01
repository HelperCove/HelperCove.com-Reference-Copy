# home-affordability-calculator source diff (step3)
Only src/home-affordability-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/home-affordability-calculator.html
+++ after/src/home-affordability-calculator.html
@@ -337,4 +337,6 @@
     const TAX_MIN = 0, TAX_MAX = 5;
     const PMI_MIN = 0, PMI_MAX = 2;
+    // [LIMIT] Largest money amount accepted in any dollar field; keeps cent rounding and formatting exact.
+    const MONEY_MAX = 1e12;
     // [DECISION] Defaults from the spec, kept as text so Reset restores exactly what the visitor sees.
     const DEFAULTS = {
@@ -357,4 +359,5 @@
       badBack: "Enter a back-end limit between 10% and 60%.",
       noPayment: "No affordable payment at these inputs.",
+      tooBig: "Enter dollar amounts of $1,000,000,000,000 or less.",
       downPct: "Down payment is {pct} of the price.",
       bindsFront: "Front-end limit binds",
@@ -415,5 +418,7 @@
       var r = ratePct / (PERCENT * MONTHS_PER_YEAR);
       if (r === 0) return loan / n;
-      return (loan * r) / (1 - Math.pow(1 + r, -n));
+      // expm1/log1p keep the divisor exact when r is tiny (1 + r would round to 1 and give 0).
+      var pay = (loan * r) / -Math.expm1(-n * Math.log1p(r));
+      return isFinite(pay) ? pay : (r < 1 ? loan / n : NaN);
     }
 
@@ -556,8 +561,11 @@
       var income = parseNumber(raw.income);
       if (!(income > 0)) return { ok: false, error: MSG.badIncome };
+      if (income > MONEY_MAX) return { ok: false, error: MSG.tooBig };
       var debts = parseNumber(raw.debts);
       if (!(debts >= 0)) return { ok: false, error: MSG.badDebts };
+      if (debts > MONEY_MAX) return { ok: false, error: MSG.tooBig };
       var down = parseNumber(raw.down);
       if (!(down >= 0)) return { ok: false, error: MSG.badDown };
+      if (down > MONEY_MAX) return { ok: false, error: MSG.tooBig };
       var rate = parseNumber(raw.rate);
       if (!(rate >= 0)) return { ok: false, error: MSG.badRate };
@@ -577,6 +585,8 @@
       var insurance = parseNumber(raw.insurance);
       if (!(insurance >= 0)) return { ok: false, error: MSG.badInsurance };
+      if (insurance > MONEY_MAX) return { ok: false, error: MSG.tooBig };
       var hoa = parseNumber(raw.hoa);
       if (!(hoa >= 0)) return { ok: false, error: MSG.badHoa };
+      if (hoa > MONEY_MAX) return { ok: false, error: MSG.tooBig };
       var pmi = parseNumber(raw.pmi);
       if (!(pmi >= PMI_MIN && pmi <= PMI_MAX)) return { ok: false, error: MSG.badPmi };
@@ -606,4 +616,6 @@
       var price = loan + cfg.down;
       var bd = monthlyCost(loan, cfg.down, cfg);
+      // A non-finite figure (for example an absurd rate) is never shown as a result.
+      if (![price, bd.pi, bd.tax, bd.ins, bd.pmi, bd.hoa, bd.total].every(isFinite)) return { ok: false, error: MSG.noPayment };
       return {
         ok: true,
```
