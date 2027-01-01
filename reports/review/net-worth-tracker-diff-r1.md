# net-worth-tracker source diff (r1)
Only src/net-worth-tracker.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/net-worth-tracker.html
+++ after/src/net-worth-tracker.html
@@ -314,4 +314,11 @@
         <p>Net worth is total assets minus total liabilities. Enter every value by hand each month. Everything is stored in memory for this session only, so export a JSON backup before you close the page.</p>
         <p class="boundary">This is an educational record, not financial advice. There are no bank links and no live market prices.</p>
+        <h2>Questions</h2>
+        <h3>Does my data get uploaded or stored?</h3>
+        <p>No. Nothing is uploaded and nothing is saved in the browser. Your months live in memory while the page is open, so export a JSON backup to keep them.</p>
+        <h3>Does it connect to my bank or fetch live prices?</h3>
+        <p>No. There are no bank links and no live prices. You type each amount yourself.</p>
+        <h3>How do I enter a liability that is negative?</h3>
+        <p>Enter liabilities as positive amounts; they are subtracted from assets. A negative amount is allowed only in the Other category, for example a credit balance.</p>
       </div>
 
@@ -366,6 +373,4 @@
     // [LIMIT] longest item label in characters.
     const LABEL_MAX = 60;
-    // [LIMIT] largest sum of absolute item cents in one month; keeps every total and change exact in JS numbers (half of Number.MAX_SAFE_INTEGER).
-    const MAX_TOTAL_CENTS = Math.floor(Number.MAX_SAFE_INTEGER / 2);
     // [ASSUME] The spec limits in this block (200 items, 60 chars, $10 trillion) are the source of truth.
     // [DECISION] Saved months live in memory only; no localStorage, IndexedDB or sessionStorage per the v2 storage rule.
@@ -508,14 +513,28 @@
     function formatCents(cents, opts) {
       const signOpt = !!(opts && opts.sign === true);
+      const rounded = toBigCents(cents);
+      if (rounded === null) return "$0.00";
+      const abs = rounded < 0n ? -rounded : rounded;
+      const dollars = abs / 100n;
+      const rest = abs % 100n;
+      const body = "$" + String(dollars).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "." + String(rest).padStart(2, "0");
+      if (rounded < 0n) return "-" + body;
+      if (signOpt && rounded > 0n) return "+" + body;
+      return body;
+    }
+
+    // [SEC:to-big-cents]
+    /**
+     * Turn a cents value (BigInt or number) into a BigInt of whole cents.
+     * @param {bigint|number} cents - cents value.
+     * @returns {bigint|null} whole cents, or null for a non-finite or non-numeric input.
+     * EDGE: numbers are rounded to the nearest whole cent first.
+     * WHY: totals are BigInt so sums of many large items stay exact; formatters accept both kinds.
+     */
+    function toBigCents(cents) {
+      if (typeof cents === "bigint") return cents;
       const n = Number(cents);
-      if (!Number.isFinite(n)) return "$0.00";
-      const rounded = Math.round(n);
-      const abs = Math.abs(rounded);
-      const dollars = Math.floor(abs / 100);
-      const rest = abs % 100;
-      const body = "$" + String(dollars).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "." + String(rest).padStart(2, "0");
-      if (rounded < 0) return "-" + body;
-      if (signOpt && rounded > 0) return "+" + body;
-      return body;
+      if (!Number.isFinite(n)) return null;
+      return BigInt(Math.round(n));
     }
 
@@ -529,9 +548,9 @@
      */
     function centsToDecimalString(cents) {
-      const n = Number(cents);
-      const rounded = Number.isFinite(n) ? Math.round(n) : 0;
-      const abs = Math.abs(rounded);
-      const body = String(Math.floor(abs / 100)) + "." + String(abs % 100).padStart(2, "0");
-      return rounded < 0 ? "-" + body : body;
+      const big = toBigCents(cents);
+      const rounded = big === null ? 0n : big;
+      const abs = rounded < 0n ? -rounded : rounded;
+      const body = String(abs / 100n) + "." + String(abs % 100n).padStart(2, "0");
+      return rounded < 0n ? "-" + body : body;
     }
 
@@ -662,20 +681,4 @@
     }
 
-    // [SEC:sum-abs]
-    /**
-     * Add up the absolute cents of every item in a list.
-     * @param {Array<{valueCents:number}>} items - items with integer cents.
-     * @returns {number} sum of absolute values; items without integer cents are skipped.
-     * EDGE: each term is at most MAX_ABS_CENTS and there are at most MAX_ITEMS terms, so the sum is a safe size to compare.
-     * WHY: totals and month changes stay exact only while this sum is at most MAX_TOTAL_CENTS.
-     */
-    function sumAbsCents(items) {
-      let sum = 0;
-      (Array.isArray(items) ? items : []).forEach(function (it) {
-        if (it && Number.isInteger(it.valueCents)) sum += Math.abs(it.valueCents);
-      });
-      return sum;
-    }
-
     // [SEC:validate-snapshot]
     /**
@@ -703,5 +706,4 @@
         });
       });
-      if (errors.length === 0 && sumAbsCents(items) > MAX_TOTAL_CENTS) errors.push(MSG.tooLarge);
       return errors;
     }
@@ -717,6 +719,7 @@
     function summarizeSnapshot(items) {
       const list = Array.isArray(items) ? items : [];
-      let totalAssets = 0;
-      let totalLiabilities = 0;
+      // [LIMIT] totals and category sums are BigInt so 200 items of 1e15 cents stay exact.
+      let totalAssets = 0n;
+      let totalLiabilities = 0n;
       const assetMap = new Map();
       const liabMap = new Map();
@@ -725,9 +728,11 @@
         if (!it || typeof it !== "object" || !Number.isInteger(it.valueCents)) return;
         if (it.kind === "asset") {
-          totalAssets += it.valueCents;
-          assetMap.set(it.category, (assetMap.get(it.category) || 0) + it.valueCents);
+          const v = BigInt(it.valueCents);
+          totalAssets += v;
+          assetMap.set(it.category, (assetMap.get(it.category) || 0n) + v);
         } else if (it.kind === "liability") {
-          totalLiabilities += it.valueCents;
-          liabMap.set(it.category, (liabMap.get(it.category) || 0) + it.valueCents);
+          const v = BigInt(it.valueCents);
+          totalLiabilities += v;
+          liabMap.set(it.category, (liabMap.get(it.category) || 0n) + v);
         }
       });
@@ -746,5 +751,5 @@
           if (!map.has(c.id)) return;
           const value = map.get(c.id);
-          const percent = total > 0 ? Math.round(value / total * 1000) / 10 : 0;
+          const percent = total > 0n ? Math.round(Number(value) / Number(total) * 1000) / 10 : 0;
           rows.push({ category: c.id, label: c.label, value: value, percent: percent });
         });
@@ -892,5 +897,5 @@
           if (it) items.push(it);
         }
-        if (items.length === 0 || sumAbsCents(items) > MAX_TOTAL_CENTS) return;
+        if (items.length === 0) return;
         seen.add(s.month);
         snapshots.push({ month: s.month, items: items });
@@ -1194,6 +1199,7 @@
       let hi = 0;
       rows.forEach(function (r) {
-        if (r.netWorth < lo) lo = r.netWorth;
-        if (r.netWorth > hi) hi = r.netWorth;
+        const nw = Number(r.netWorth);
+        if (nw < lo) lo = nw;
+        if (nw > hi) hi = nw;
       });
       const span = (hi - lo) || 1;
@@ -1209,5 +1215,5 @@
       rows.forEach(function (r, i) {
         const x = padL + i * slot + (slot - barW) / 2;
-        const valY = padT + ((hi - r.netWorth) / span) * innerH;
+        const valY = padT + ((hi - Number(r.netWorth)) / span) * innerH;
         const top = Math.min(zeroY, valY);
         const height = Math.max(1, Math.abs(valY - zeroY));
```
