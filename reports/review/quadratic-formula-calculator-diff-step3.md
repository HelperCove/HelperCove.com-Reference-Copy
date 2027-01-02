# quadratic-formula-calculator source diff (step3)
Only src/quadratic-formula-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/quadratic-formula-calculator.html
+++ after/src/quadratic-formula-calculator.html
@@ -265,5 +265,5 @@
     // [SEC:constants]
     // [LIMIT] Input cap: 12 characters per box and |value| <= 1e9.
-    const LIMITS = Object.freeze({ MAX_CHARS: 12, MAX_ABS: 1e9, DECIMALS: 4 });
+    const LIMITS = Object.freeze({ MAX_CHARS: 12, MAX_ABS: 1e9, DECIMALS: 4, MAX_SHOWN: 1e20, EQ_DECIMALS: 12 });
     // [DECISION] Round half up with a tiny bias, and treat |D| < 1e-12 as exact zero.
     const ROUND_EPS = 1e-9;
@@ -277,4 +277,5 @@
       errNan: "Enter a number",
       errLarge: "Value is too large",
+      errResult: "Result is too large to show",
       errLinear: "a must not be 0 — with a = 0 the equation is linear, not quadratic.",
       twoReal: "D > 0: two real roots",
@@ -334,4 +335,18 @@
     // [SEC:equation]
     /**
+     * Format an input coefficient for the equation text without the 4 dp result rounding.
+     * @param {number} x - finite coefficient, |x| <= 1e9.
+     * @returns {string} text such as "0.00001", "2.5", "−0.5"; plain digits, no exponent unless the value is below 1e-12.
+     * EDGE: a non-zero value that is too small for 12 decimals falls back to String(x) so it never shows as 0.
+     * WHY: the equation must show what the user typed even when results are rounded to 4 dp.
+     */
+    function formatCoefficient(x) {
+      const abs = Math.abs(x);
+      let s = abs.toFixed(LIMITS.EQ_DECIMALS);
+      if (s.indexOf(".") >= 0) s = s.replace(/0+$/, "").replace(/\.$/, "");
+      if (s === "0" && abs !== 0) s = String(abs);
+      return (x < 0 ? MINUS : "") + s;
+    }
+    /**
      * Build the simplified equation text a·x² + b·x + c = 0.
      * @param {number} a - x² coefficient (non-zero).
@@ -346,13 +361,13 @@
       if (a === -1) parts.push(MINUS + "x\u00B2");
       else if (a === 1) parts.push("x\u00B2");
-      else parts.push(formatNumber(a) + "x\u00B2");
+      else parts.push(formatCoefficient(a) + "x\u00B2");
       if (b !== 0) {
         const sign = b < 0 ? " " + MINUS + " " : " + ";
         const abs = Math.abs(b);
-        parts.push(sign + (abs === 1 ? "" : formatNumber(abs)) + "x");
+        parts.push(sign + (abs === 1 ? "" : formatCoefficient(abs)) + "x");
       }
       if (c !== 0) {
         const sign = c < 0 ? " " + MINUS + " " : " + ";
-        parts.push(sign + formatNumber(Math.abs(c)));
+        parts.push(sign + formatCoefficient(Math.abs(c)));
       }
       return parts.join("") + " = 0";
@@ -400,4 +415,17 @@
     }
 
+    /**
+     * Tell whether any computed value is too large to show as plain digits.
+     * @param {object} res - result from quadraticRoots (ok true).
+     * @returns {boolean} true when D, a root or the vertex is non-finite or above LIMITS.MAX_SHOWN.
+     * EDGE: tiny a such as 1e-320 overflows to Infinity; 1e-21, -1e9, 0 gives a root near 1e30.
+     * WHY: toFixed switches to exponent text above 1e21, and Infinity must never be displayed.
+     */
+    function resultTooLarge(res) {
+      const vals = [res.D, res.vertex.h, res.vertex.k].concat(res.roots || []);
+      if (res.complex) vals.push(res.complex.p, res.complex.q);
+      return vals.some(function (v) { return !Number.isFinite(v) || Math.abs(v) > LIMITS.MAX_SHOWN; });
+    }
+
     // [SEC:format-roots]
     /**
@@ -481,4 +509,5 @@
       if (pa.value === 0) return { ok: false, state: "error", message: MSG.errLinear };
       const res = quadraticRoots(pa.value, pb.value, pc.value);
+      if (resultTooLarge(res)) return { ok: false, state: "error", message: MSG.errResult };
       return { ok: true, equation: formatEquation(pa.value, pb.value, pc.value), result: res };
     }
```
