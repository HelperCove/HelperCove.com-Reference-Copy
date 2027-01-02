# quadratic-formula-calculator source diff (r1)
Only src/quadratic-formula-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/quadratic-formula-calculator.html
+++ after/src/quadratic-formula-calculator.html
@@ -326,8 +326,19 @@
      * WHY: one formatter keeps the equation, roots and vertex consistent.
      */
+    function plainDigits(abs) {
+      const s = String(abs);
+      const m = /^(\d+)(?:\.(\d+))?e([+-]\d+)$/.exec(s);
+      if (!m) return s;
+      const int = m[1], frac = m[2] || "", e = parseInt(m[3], 10);
+      const digits = int + frac, point = int.length + e;
+      if (point <= 0) return "0." + "0".repeat(-point) + digits;
+      if (point >= digits.length) return digits + "0".repeat(point - digits.length);
+      return digits.slice(0, point) + "." + digits.slice(point);
+    }
     function formatNumber(x) {
       const v = roundTo(x);
       if (v === 0) return "0";
-      const abs = Math.abs(v).toFixed(LIMITS.DECIMALS).replace(/0+$/, "").replace(/\.$/, "");
+      const big = Math.abs(v) >= 1e21;
+      const abs = big ? plainDigits(Math.abs(v)) : Math.abs(v).toFixed(LIMITS.DECIMALS).replace(/0+$/, "").replace(/\.$/, "");
       return (v < 0 ? MINUS : "") + abs;
     }
@@ -342,8 +353,5 @@
      */
     function formatCoefficient(x) {
-      const abs = Math.abs(x);
-      let s = abs.toFixed(LIMITS.EQ_DECIMALS);
-      if (s.indexOf(".") >= 0) s = s.replace(/0+$/, "").replace(/\.$/, "");
-      if (s === "0" && abs !== 0) s = String(abs);
+      const s = plainDigits(Math.abs(x));
       return (x < 0 ? MINUS : "") + s;
     }
@@ -425,5 +433,5 @@
       const vals = [res.D, res.vertex.h, res.vertex.k].concat(res.roots || []);
       if (res.complex) vals.push(res.complex.p, res.complex.q);
-      return vals.some(function (v) { return !Number.isFinite(v) || Math.abs(v) > LIMITS.MAX_SHOWN; });
+      return vals.some(function (v) { return !Number.isFinite(v); });
     }
 
```
