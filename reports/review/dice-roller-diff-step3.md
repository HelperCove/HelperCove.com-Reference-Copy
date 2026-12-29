# dice-roller source diff (step3)
Only src/dice-roller.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/dice-roller.html
+++ after/src/dice-roller.html
@@ -310,6 +310,6 @@
      */
     function normalizeCount(raw) {
-      const n = parseInt(raw, 10);
-      if (!Number.isFinite(n)) return DEFAULT_DICE;
+      const n = typeof raw === "string" && raw.trim() === "" ? NaN : Number(raw);
+      if (!Number.isFinite(n) || Math.floor(n) !== n) return DEFAULT_DICE;
       return Math.min(MAX_DICE, Math.max(MIN_DICE, n));
     }
@@ -324,5 +324,5 @@
      */
     function normalizeSides(raw) {
-      const n = parseInt(raw, 10);
+      const n = typeof raw === "string" && raw.trim() === "" ? NaN : Number(raw);
       return DIE_TYPES.indexOf(n) === -1 ? DEFAULT_SIDES : n;
     }
@@ -432,5 +432,5 @@
      * @param {number} value - rolled value from 1 to sides.
      * @returns {{kind:string,pips?:number[][],radius?:number,points?:string,facets?:string}} spec for Zone 4 to draw as DOM nodes.
-     * EDGE: out-of-range values show face 1 (d6 says 1, shapes say 1); unknown sides draw d20.
+     * EDGE: out-of-range values show face 1; unknown sides draw d6.
      * WHY: keeps shape data in Zone 3 so Zone 4 only makes nodes with textContent.
      */
```
