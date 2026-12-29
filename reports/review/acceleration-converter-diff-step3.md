# acceleration-converter source diff (step3)
Only src/acceleration-converter.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/acceleration-converter.html
+++ after/src/acceleration-converter.html
@@ -422,4 +422,5 @@
     const SCI_LOW = 1e-6; // Auto mode switches to scientific notation below this magnitude
     const SCI_HIGH = 1e10; // Auto mode switches to scientific notation at or above this magnitude
+    const OUT_OF_RANGE_TEXT = "Out of range"; // table cell text when one unit overflows or underflows
     const SCI_DIGITS = 9; // decimals kept in the mantissa of scientific notation
     const NUMBER_RE = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/; // plain or scientific number text
@@ -579,6 +580,8 @@
       const base = value * from.factor;
       if (!Number.isFinite(base)) return { ok: false, code: "large" };
+      if (value !== 0 && base === 0) return { ok: false, code: "small" };
       let result = base / to.factor;
       if (!Number.isFinite(result)) return { ok: false, code: "large" };
+      if (base !== 0 && result === 0) return { ok: false, code: "small" };
       if (result === 0) result = 0;
       return { ok: true, value: result, base: base };
@@ -601,5 +604,5 @@
           symbol: unit.symbol,
           ok: conv.ok,
-          text: conv.ok ? formatNumber(conv.value, precision) + " " + unit.symbol : "Out of range"
+          text: conv.ok ? formatNumber(conv.value, precision) + " " + unit.symbol : OUT_OF_RANGE_TEXT
         };
       });
@@ -642,9 +645,12 @@
       const vTo = speedToMps(toSpeed, unit);
       if (!Number.isFinite(vFrom) || !Number.isFinite(vTo)) return { ok: false, code: "large" };
+      if ((fromSpeed !== 0 && vFrom === 0) || (toSpeed !== 0 && vTo === 0)) return { ok: false, code: "small" };
       let mps2 = (vTo - vFrom) / seconds;
       if (!Number.isFinite(mps2)) return { ok: false, code: "large" };
+      if (vTo !== vFrom && mps2 === 0) return { ok: false, code: "small" };
       if (mps2 === 0) mps2 = 0;
       let g = mps2 / STANDARD_GRAVITY;
       if (!Number.isFinite(g)) return { ok: false, code: "large" };
+      if (mps2 !== 0 && g === 0) return { ok: false, code: "small" };
       if (g === 0) g = 0;
       return { ok: true, mps2: mps2, g: g, deceleration: mps2 < 0 };
@@ -866,5 +872,5 @@
       const conv = convertValue(parsed.value, fromUnit.id, toUnit.id);
       if (!conv.ok) {
-        showMainError(MSG.large, true);
+        showMainError(conv.code === "small" ? MSG.small : MSG.large, true);
         return;
       }
@@ -1068,4 +1074,5 @@
         if (avg.code === "time-nonpositive") showHelperError(MSG.helperTimePositive, helperTime);
         else if (avg.code === "negative-speed") showHelperError(MSG.helperNegativeSpeed, helperFromSpeed);
+        else if (avg.code === "small") showHelperError(MSG.small, null);
         else showHelperError(MSG.helperRange, null);
         return;
```
