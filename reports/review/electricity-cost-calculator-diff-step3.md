# electricity-cost-calculator source diff (step3)
Only src/electricity-cost-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/electricity-cost-calculator.html
+++ after/src/electricity-cost-calculator.html
@@ -285,5 +285,6 @@
       WATTS_PER_KW: 1000,
       WH_PER_KWH: 1000,
-      POWER_MAX_DECIMALS: 4,
+      POWER_SHOW_DP: 20,
+      INPUT_MAX_CHARS: 24,
       HOURS_MIN: 0,
       HOURS_MAX: 24,
@@ -295,5 +296,5 @@
       PRICE_MIN: 0,
       PRICE_MAX: 5,
-      PRICE_MAX_DECIMALS: 4,
+      PRICE_SHOW_DP: 20,
       KWH_DAY_DP: 3,
       KWH_MONTH_DP: 2,
@@ -353,5 +354,5 @@
       days: "Enter whole days per month from 1 to 31.",
       units: "Enter a whole number of units from 1 to 100.",
-      price: "Enter a price per kWh from 0 to 5, with up to 4 decimals.",
+      price: "Enter a price per kWh from 0 to 5.",
       overflow: "These values are too large to calculate.",
       ok: "Cost calculated on your device.",
@@ -365,10 +366,10 @@
 
     // [SECURITY] typed text is parsed by a linear regex; nothing is evaluated or inserted as markup.
-    // [DECISION] power and price accept up to 4 decimals, hours up to 2 (spec allows kW to 0.0001 and 2 dp hours).
+    // [DECISION] only hours are capped in decimals (2, per spec); power and price take any decimals up to INPUT_MAX_CHARS characters (fixes S2-2).
     // [SEC:parse-number] Strict decimal parser: digits with one optional point, no signs or exponents.
     /**
      * Parse a typed decimal string with a digit-count limit.
      * @param {string} raw - text from an input box.
-     * @param {number} maxDecimals - most digits allowed after the decimal point.
+     * @param {number|null} maxDecimals - most digits allowed after the decimal point, or null for no cap.
      * @returns {number|null} finite number, or null when the text is not a valid decimal in that form.
      * EDGE: blank, "1e3", "+2", "-1", "1,5" and too many decimals return null; ".5" and "5." are accepted.
@@ -377,7 +378,8 @@
     function parseDecimal(raw, maxDecimals) {
       const t = String(raw == null ? "" : raw).trim();
+      if (t.length > LIMITS.INPUT_MAX_CHARS) return null;
       if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(t)) return null;
       const dot = t.indexOf(".");
-      if (dot >= 0 && t.length - dot - 1 > maxDecimals) return null;
+      if (maxDecimals !== null && dot >= 0 && t.length - dot - 1 > maxDecimals) return null;
       const v = Number(t);
       return isFinite(v) ? v : null;
@@ -427,4 +429,43 @@
     }
 
+    // [SEC:exact-math] Exact decimal arithmetic for half-up display rounding (fixes S2-1).
+    /**
+     * Split a decimal string already accepted by parseDecimal into digits and a decimal count.
+     * @param {string} raw - validated decimal text such as "0.35", ".5" or "5.".
+     * @returns {{n: bigint, s: number}} all digits as a BigInt and the number of decimals.
+     * EDGE: "007" gives 7n; "5." gives 5n with 0 decimals.
+     * WHY: BigInt products of the typed digits have no binary drift, so half-cent ties round the right way.
+     */
+    function toScaled(raw) {
+      const t = String(raw).trim();
+      const dot = t.indexOf(".");
+      const whole = dot < 0 ? t : t.slice(0, dot);
+      const frac = dot < 0 ? "" : t.slice(dot + 1);
+      return { n: BigInt((whole + frac) || "0"), s: frac.length };
+    }
+
+    /**
+     * Round the exact value n / 10^s half-up to dp decimals.
+     * @param {bigint} n - scaled integer value, >= 0.
+     * @param {number} s - number of decimals n carries.
+     * @param {number} dp - decimals wanted in the result (1 or more).
+     * @returns {number} the rounded value as a Number.
+     * EDGE: s <= dp pads with zeros, no rounding needed.
+     * WHY: cost = kWh x price is rounded from the unrounded product, as the spec requires.
+     */
+    function roundScaled(n, s, dp) {
+      let units;
+      if (s <= dp) {
+        units = n * BigInt(10) ** BigInt(dp - s);
+      } else {
+        const div = BigInt(10) ** BigInt(s - dp);
+        units = n / div;
+        if ((n % div) * BigInt(2) >= div) units += BigInt(1);
+      }
+      const txt = units.toString();
+      const padded = txt.length <= dp ? "0".repeat(dp + 1 - txt.length) + txt : txt;
+      return Number(padded.slice(0, padded.length - dp) + "." + padded.slice(padded.length - dp));
+    }
+
     // [SEC:format] US number formatting with grouping and a fixed decimal count.
     /**
@@ -469,5 +510,5 @@
 
       let watts = null;
-      const p = parseDecimal(raw && raw.power, LIMITS.POWER_MAX_DECIMALS);
+      const p = parseDecimal(raw && raw.power, null);
       if (p === null) {
         errors.power = unit === "kW" ? MSG.powerKW : MSG.powerW;
@@ -505,5 +546,5 @@
 
       let price = null;
-      const pr = parseDecimal(raw && raw.price, LIMITS.PRICE_MAX_DECIMALS);
+      const pr = parseDecimal(raw && raw.price, null);
       if (pr === null || pr < LIMITS.PRICE_MIN || pr > LIMITS.PRICE_MAX) {
         errors.price = MSG.price;
@@ -514,10 +555,19 @@
       if (Object.keys(errors).length > 0) return { ok: false, errors: errors };
 
-      const dailyKWh = watts / LIMITS.WH_PER_KWH * hours * units;
-      const monthlyKWh = dailyKWh * days;
-      const yearlyKWh = monthlyKWh * LIMITS.MONTHS_PER_YEAR;
-      const dailyCost = dailyKWh * price;
-      const monthlyCost = monthlyKWh * price;
-      const yearlyCost = yearlyKWh * price;
+      // Exact BigInt maths from the typed digits; each figure is rounded half-up once, from the unrounded product.
+      const sp = toScaled(raw.power);
+      const sh = toScaled(raw.hours);
+      const spr = toScaled(raw.price);
+      const kwhN = sp.n * sh.n * BigInt(units);
+      const kwhS = sp.s + sh.s + (unit === "kW" ? 0 : 3);
+      const monthN = kwhN * BigInt(days);
+      const yearN = monthN * BigInt(LIMITS.MONTHS_PER_YEAR);
+      const costS = kwhS + spr.s;
+      const dailyKWh = roundScaled(kwhN, kwhS, LIMITS.KWH_DAY_DP);
+      const monthlyKWh = roundScaled(monthN, kwhS, LIMITS.KWH_MONTH_DP);
+      const yearlyKWh = roundScaled(yearN, kwhS, LIMITS.KWH_MONTH_DP);
+      const dailyCost = roundScaled(kwhN * spr.n, costS, LIMITS.MONEY_DP);
+      const monthlyCost = roundScaled(monthN * spr.n, costS, LIMITS.MONEY_DP);
+      const yearlyCost = roundScaled(yearN * spr.n, costS, LIMITS.MONEY_DP);
       if (!isFinite(dailyKWh) || !isFinite(monthlyKWh) || !isFinite(yearlyKWh) ||
           !isFinite(dailyCost) || !isFinite(monthlyCost) || !isFinite(yearlyCost)) {
@@ -525,5 +575,5 @@
       }
 
-      const formula = formatShort(watts, LIMITS.POWER_MAX_DECIMALS) + " W \u00f7 1,000 \u00d7 " +
+      const formula = formatShort(roundScaled(unit === "kW" ? sp.n * BigInt(LIMITS.WATTS_PER_KW) : sp.n, sp.s, LIMITS.POWER_SHOW_DP), LIMITS.POWER_SHOW_DP) + " W \u00f7 1,000 \u00d7 " +
         formatShort(hours, LIMITS.HOURS_MAX_DECIMALS) + " h \u00d7 " + formatShort(units, 0) +
         " = " + formatNumber(roundDp(dailyKWh, LIMITS.KWH_DAY_DP), LIMITS.KWH_DAY_DP) + " kWh/day";
@@ -569,5 +619,5 @@
         v.formula,
         "Energy: " + kwhDay + "/day \u00b7 " + kwhMonth + "/month \u00b7 " + kwhYear + "/year",
-        "Cost at $" + formatShort(v.price, LIMITS.PRICE_MAX_DECIMALS) + "/kWh: " +
+        "Cost at $" + formatShort(v.price, LIMITS.PRICE_SHOW_DP) + "/kWh: " +
           costDay + "/day \u00b7 " + costMonth + "/month \u00b7 " + costYear + "/year",
         "Average rate only; excludes standing charges, time-of-use tariffs, tiered rates and taxes."
```
