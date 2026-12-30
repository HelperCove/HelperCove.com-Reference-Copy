# fence-calculator source diff (r3)
Only src/fence-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/fence-calculator.html
+++ after/src/fence-calculator.html
@@ -389,10 +389,19 @@
      * @returns {number} rounded value.
      * EDGE: float noise on an exact half step (1.005 × 100 = 100.49999999999999) rounds up; a value truly below the half step (1.004999999) rounds down.
-     * WHY: the spec asks for display rounding half-up to 2 decimal places; the shortest round-trip decimal string of v (no exponent between 0.005 and 1e15) is shifted by "e2" so no digits are dropped and no value crosses the boundary.
+     * WHY: the spec asks for display rounding half-up to 2 decimal places; the shortest round-trip decimal string of v (no exponent between 0.005 and 1e15) is split into whole and fraction digits and rounded half-up in whole cents with BigInt, then rebuilt as a decimal string, so large values keep their cents without binary float drift.
      */
     function round2(v) {
       if (!(v >= 0.005)) return 0;
       if (v >= 1e15) return v;
-      return Number(Math.round(Number(String(v) + "e2")) + "e-2");
+      var s = String(v);
+      var dot = s.indexOf(".");
+      var whole = dot < 0 ? s : s.slice(0, dot);
+      var frac = dot < 0 ? "" : s.slice(dot + 1);
+      while (frac.length < 3) frac += "0";
+      var cents = BigInt(whole + frac.slice(0, 2));
+      if (frac.charCodeAt(2) >= 53) cents += BigInt(1);
+      var txt = cents.toString();
+      while (txt.length < 3) txt = "0" + txt;
+      return Number(txt.slice(0, txt.length - 2) + "." + txt.slice(txt.length - 2));
     }
 
```
