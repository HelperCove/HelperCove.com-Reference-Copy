# standard-deviation-calculator source diff (step3)
Only src/standard-deviation-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/standard-deviation-calculator.html
+++ after/src/standard-deviation-calculator.html
@@ -189,4 +189,11 @@
           </tbody>
         </table>
+        <h2>Common questions</h2>
+        <h3>What is the difference between population and sample standard deviation?</h3>
+        <p>Population divides by n; sample divides by n − 1 (Bessel's correction) and is the usual choice for data you sampled from a larger group.</p>
+        <h3>How do I enter my data?</h3>
+        <p>Paste numbers separated by commas, spaces, semicolons or new lines. Do not use thousands separators: write 1000, not 1,000.</p>
+        <h3>What does standard deviation tell me?</h3>
+        <p>How far the values typically sit from the mean. A small value means the data is tightly clustered; a large value means it is spread out. Everything runs in your browser.</p>
         <p>Limits: up to 100,000 values per list. Each number must be 1e12 or smaller in size and 20 characters or shorter, written without thousands separators. Display values are rounded: mean to 4 decimal places, variance, standard deviation and the squared-deviation sum to 6 decimal places. Nothing is uploaded and nothing is stored.</p>
       </div>
@@ -350,10 +357,12 @@
      * Format one data value for the substituted formula.
      * @param {number} x - data value.
-     * @returns {string} the value with up to 6 decimals and no trailing zeros.
-     * EDGE: "-0" becomes "0"; exponent values stay readable.
-     * WHY: the formula should show the numbers the user typed, not padded decimals.
+     * @returns {string} the value with up to 10 significant digits and no trailing zeros.
+     * EDGE: "-0" becomes "0"; tiny values like 1e-7 keep their digits (JS exponent text); non-finite shows "—".
+     * WHY: the formula should show the numbers the user typed; the 6 dp display rule is for results only.
      */
     function formatValue(x) {
-      return fmt(x, LIMITS.DP);
+      if (typeof x !== "number" || !isFinite(x)) return "—";
+      if (x === 0) return "0";
+      return String(Number(x.toPrecision(10)));
     }
 
@@ -383,5 +392,5 @@
     function buildFormulaLines(s, values) {
       const sumTerms = values.map(formatValue);
-      const devTerms = values.map(function (x) { return "(" + formatValue(x) + " − " + fmt(s.mean, LIMITS.MEAN_DP) + ")²"; });
+      const devTerms = values.map(function (x) { return "(" + formatValue(x) + " − " + formatValue(s.mean) + ")²"; });
       const lines = [];
       lines.push("Mean: μ = (" + joinTerms(sumTerms, " + ") + ") / " + s.n + " = " + fmt(s.mean, LIMITS.MEAN_DP));
```
