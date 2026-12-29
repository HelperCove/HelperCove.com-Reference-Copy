# percentage-calculator source diff (step3)
Only src/percentage-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/percentage-calculator.html
+++ after/src/percentage-calculator.html
@@ -390,4 +390,5 @@
   const MAX_DISCOUNT = 100; // percent, highest accepted discount
   const RESULT_DP = 2; // result decimals for currency, percent and plain numbers
+  const MAX_RESULT_PCT = 1e15; // [LIMIT] largest percentage result shown; bigger or non-finite results are refused
 
   // [SEC:messages]
@@ -397,4 +398,9 @@
     badNumber: "Enter a valid number.",
     tooLong: "Use 32 characters or less in one field.",
+    resultRange: {
+      changeA: "Starting value is too close to 0 to give a usable percentage change. Use a larger value or 0.",
+      marginCost: "Cost is too close to 0 to give a usable markup. Use a larger cost or 0.",
+      marginPrice: "Selling price is too close to 0 to give a usable margin. Use a larger price or 0."
+    },
     field: {
       changeA: { empty: "Enter a starting value.", big: "Starting value (A) must be 1,000,000,000,000 or less in absolute value." },
@@ -527,4 +533,8 @@
     const a = ca.value;
     const b = cb.value;
+    const pct = a !== 0 ? ((b - a) / Math.abs(a)) * 100 : 0;
+    if (!Number.isFinite(pct) || Math.abs(pct) > MAX_RESULT_PCT) {
+      return { ok: false, errors: [{ field: "changeA", text: MSG.resultRange.changeA }], values: null };
+    }
     return {
       ok: true,
@@ -532,5 +542,5 @@
       values: {
         a: a, b: b,
-        pct: a !== 0 ? ((b - a) / Math.abs(a)) * 100 : 0,
+        pct: pct,
         absChange: b - a,
         direction: b > a ? "increase" : b < a ? "decrease" : "same",
@@ -591,4 +601,10 @@
     const price = cp.value;
     const profit = price - cost;
+    const margin = price > 0 ? (profit / price) * 100 : 0;
+    const markup = cost > 0 ? (profit / cost) * 100 : 0;
+    const rangeErrors = [];
+    if (!Number.isFinite(margin) || Math.abs(margin) > MAX_RESULT_PCT) rangeErrors.push({ field: "marginPrice", text: MSG.resultRange.marginPrice });
+    if (!Number.isFinite(markup) || Math.abs(markup) > MAX_RESULT_PCT) rangeErrors.push({ field: "marginCost", text: MSG.resultRange.marginCost });
+    if (rangeErrors.length) return { ok: false, errors: rangeErrors, values: null };
     return {
       ok: true,
@@ -596,6 +612,6 @@
       values: {
         cost: cost, price: price, profit: profit,
-        margin: price > 0 ? (profit / price) * 100 : 0,
-        markup: cost > 0 ? (profit / cost) * 100 : 0,
+        margin: margin,
+        markup: markup,
         status: profit > 0 ? "profit" : profit < 0 ? "loss" : "break-even",
         zeroPrice: price === 0,
```
