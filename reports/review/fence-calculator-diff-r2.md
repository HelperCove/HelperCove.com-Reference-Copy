# fence-calculator source diff (r2)
Only src/fence-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/fence-calculator.html
+++ after/src/fence-calculator.html
@@ -389,10 +389,10 @@
      * @returns {number} rounded value.
      * EDGE: float noise on an exact half step (1.005 × 100 = 100.49999999999999) rounds up; a value truly below the half step (1.004999999) rounds down.
-     * WHY: the spec asks for display rounding half-up to 2 decimal places; 12 significant digits remove float noise without moving real values across the boundary.
+     * WHY: the spec asks for display rounding half-up to 2 decimal places; the shortest round-trip decimal string of v (no exponent between 0.005 and 1e15) is shifted by "e2" so no digits are dropped and no value crosses the boundary.
      */
     function round2(v) {
       if (!(v >= 0.005)) return 0;
       if (v >= 1e15) return v;
-      return Number(Math.round(Number(Number(v.toPrecision(15)) + "e2")) + "e-2");
+      return Number(Math.round(Number(String(v) + "e2")) + "e-2");
     }
 
```
