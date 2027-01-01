# home-affordability-calculator source diff (r1)
Only src/home-affordability-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/home-affordability-calculator.html
+++ after/src/home-affordability-calculator.html
@@ -140,4 +140,5 @@
   </style>
 </head>
+<body class="hue-money">
 <!-- ===== ZONE 2 START: Markup ===== -->
   <a class="skip" href="#main">Skip to content</a>
@@ -280,4 +281,12 @@
         <p>The calculator finds the highest home price whose monthly payment stays under both your front-end housing limit and your back-end total debt limit. Principal and interest use the standard fixed-rate amortization formula. Property tax, home insurance, HOA and PMI are added to the same budget, and a binary search finds the price that fits exactly.</p>
         <p>The 28/36 limits are common US underwriting rules of thumb, not a lending standard. Every limit and cost is editable.</p>
+        <h3>Does PMI change the result?</h3>
+        <p>Yes. With less than 20% down, PMI is added to the monthly cost, which lowers the price that fits your limits. Putting more down can remove it.</p>
+        <h3>Is this a pre-approval?</h3>
+        <p>No. It is an estimate for planning only. A lender sets your real limits from your credit, documents and the loan program.</p>
+        <h3>Which debts count in the back-end limit?</h3>
+        <p>Enter recurring monthly debt payments such as car loans, student loans and card minimums. Living costs like food and utilities are not debts.</p>
+        <h3>Do my numbers leave this device?</h3>
+        <p>No. Everything is calculated in your browser and nothing is sent or stored.</p>
       </section>
       <div class="keep" data-web-only>
@@ -337,6 +346,4 @@
     const TAX_MIN = 0, TAX_MAX = 5;
     const PMI_MIN = 0, PMI_MAX = 2;
-    // [LIMIT] Largest money amount accepted in any dollar field; keeps cent rounding and formatting exact.
-    const MONEY_MAX = 1e12;
     // [DECISION] Defaults from the spec, kept as text so Reset restores exactly what the visitor sees.
     const DEFAULTS = {
@@ -359,5 +366,4 @@
       badBack: "Enter a back-end limit between 10% and 60%.",
       noPayment: "No affordable payment at these inputs.",
-      tooBig: "Enter dollar amounts of $1,000,000,000,000 or less.",
       downPct: "Down payment is {pct} of the price.",
       bindsFront: "Front-end limit binds",
@@ -381,5 +387,5 @@
      */
     function fillMsg(template, map) {
-      return String(template).replace(/\{([a-z]+)\}/g, function (m, k) {
+      return String(template).replace(/\{([a-zA-Z]+)\}/g, function (m, k) {
         return Object.prototype.hasOwnProperty.call(map, k) ? String(map[k]) : m;
       });
@@ -516,4 +522,6 @@
       if (!isFinite(value)) return NaN;
       var sign = value < 0 ? -1 : 1;
+      // At or above 2^52 dollars-and-cents a double has no cent digits left, so it is already whole cents.
+      if (Math.abs(value) >= 1e13) return value;
       return sign * (Math.floor(Math.abs(value) * 100 + 0.5 + 1e-9) / 100);
     }
@@ -531,5 +539,7 @@
       var r = roundCents(value);
       var neg = r < 0;
-      var parts = Math.abs(r).toFixed(2).split(".");
+      var a = Math.abs(r);
+      // toFixed switches to exponent text from 1e21, so large whole values go through BigInt.
+      var parts = a >= 1e21 ? [BigInt(a).toString(), "00"] : a.toFixed(2).split(".");
       var whole = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
       return (neg ? "-" : "") + "$" + whole + "." + parts[1];
@@ -561,11 +571,8 @@
       var income = parseNumber(raw.income);
       if (!(income > 0)) return { ok: false, error: MSG.badIncome };
-      if (income > MONEY_MAX) return { ok: false, error: MSG.tooBig };
       var debts = parseNumber(raw.debts);
       if (!(debts >= 0)) return { ok: false, error: MSG.badDebts };
-      if (debts > MONEY_MAX) return { ok: false, error: MSG.tooBig };
       var down = parseNumber(raw.down);
       if (!(down >= 0)) return { ok: false, error: MSG.badDown };
-      if (down > MONEY_MAX) return { ok: false, error: MSG.tooBig };
       var rate = parseNumber(raw.rate);
       if (!(rate >= 0)) return { ok: false, error: MSG.badRate };
@@ -585,8 +592,6 @@
       var insurance = parseNumber(raw.insurance);
       if (!(insurance >= 0)) return { ok: false, error: MSG.badInsurance };
-      if (insurance > MONEY_MAX) return { ok: false, error: MSG.tooBig };
       var hoa = parseNumber(raw.hoa);
       if (!(hoa >= 0)) return { ok: false, error: MSG.badHoa };
-      if (hoa > MONEY_MAX) return { ok: false, error: MSG.tooBig };
       var pmi = parseNumber(raw.pmi);
       if (!(pmi >= PMI_MIN && pmi <= PMI_MAX)) return { ok: false, error: MSG.badPmi };
```
