# sod-calculator source diff (step3)
Only src/sod-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/sod-calculator.html
+++ after/src/sod-calculator.html
@@ -303,5 +303,6 @@
     const FT2_PER_YD2 = 9;                  // 1 yd^2 in ft^2
     const PI = Math.PI;                     // circle area constant
-    const EPS = 1e-9;                       // float guard so an exact division never rounds up
+    const MAX_INPUT_CHARS = 40;             // [LIMIT] longest number text accepted (technical bound, S2-1)
+    const EPS = 1e-9;                      // float guard so an exact division never rounds up
     const DIM_MIN = { imperial: 1, metric: 0.3 };     // [LIMIT] smallest side or diameter (ft or m)
     const DIM_MAX = { imperial: 2000, metric: 600 };  // [LIMIT] largest side or diameter (ft or m)
@@ -328,4 +329,5 @@
       covRange: "Coverage must be between {min} and {max} {unit}.",
       priceBad: "Enter a price of 0 or more, or leave blank.",
+      priceHuge: "That price is too large to total. Enter a smaller price.",
       idle: "Enter your lawn size, then press Calculate.",
       calculated: "Done. Calculated on your device.",
@@ -347,7 +349,9 @@
      */
     function parseNumber(raw) {
-      const t = String(raw == null ? "" : raw).replace(/[,\s]/g, "");
+      const s = String(raw == null ? "" : raw);
+      if (s.length > MAX_INPUT_CHARS) return { ok: false, blank: false }; // S2-1: bound before regex work
+      const t = s.replace(/[,\s]/g, "");
       if (!t) return { ok: false, blank: true };
-      if (!/^[+-]?(\d+\.?\d*|\.\d+)$/.test(t)) return { ok: false, blank: false };
+      if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(t)) return { ok: false, blank: false }; // linear grammar
       const n = Number(t);
       if (!Number.isFinite(n)) return { ok: false, blank: false };
@@ -425,4 +429,5 @@
       const areaWithWasteYd2 = areaWithWasteFt2 / FT2_PER_YD2;
       const cost = price === null ? null : pieces * price;
+      if (cost !== null && !Number.isFinite(cost)) return { ok: false, errors: { price: MSG.priceHuge }, unit: unit, shape: shape }; // S2-2
       return { ok: true, unit: unit, shape: shape, result: {
         unit: unit, shape: shape, length: L, width: W, diameter: D, waste: waste, coverage: coverage, price: price,
```
