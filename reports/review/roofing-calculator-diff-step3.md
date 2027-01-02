# roofing-calculator source diff (step3)
Only src/roofing-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/roofing-calculator.html
+++ after/src/roofing-calculator.html
@@ -349,4 +349,5 @@
       BUNDLES: "Bundles per square must be between 1 and 10.",
       PRICE: "Price per bundle cannot be negative.",
+      TOO_LARGE: "These numbers are too large to calculate. Use smaller values.",
       READY: "Estimate updated on your device.",
       UNITS_CHANGED: "Units changed to {word}. Enter dimensions in {word} and press Calculate.",
@@ -487,4 +488,20 @@
     }
 
+    /**
+     * Check that every derived number of a result is finite.
+     * @param {object} res - result from calculateRoof.
+     * @returns {boolean} true when area, squares, waste, bundles and cost can be shown.
+     * EDGE: huge finite inputs (for example 1e308) overflow to Infinity or NaN; a null cost (no price) is fine.
+     * WHY: no invented size limits; the page only refuses results it cannot show truthfully.
+     */
+    function resultIsFinite(res) {
+      const nums = [res.pitchFactor, res.areaNative, res.areaFt2, res.areaM2, res.squares, res.squaresWithWaste, res.extraSquares, res.bundles];
+      if (res.cost !== null) nums.push(res.cost);
+      for (let i = 0; i < nums.length; i++) {
+        if (!Number.isFinite(nums[i])) return false;
+      }
+      return true;
+    }
+
     // [SEC:format-area]
     /**
@@ -755,4 +772,9 @@
       }
       const res = calculateRoof(check.values, check.units);
+      if (!resultIsFinite(res)) {
+        clearResults();
+        setStatus(MSG.TOO_LARGE, "err");
+        return;
+      }
       renderResult(res);
       setStatus(MSG.READY, "ok");
```
