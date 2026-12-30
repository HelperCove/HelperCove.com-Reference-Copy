# wallpaper-calculator source diff (step3)
Only src/wallpaper-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/wallpaper-calculator.html
+++ after/src/wallpaper-calculator.html
@@ -301,5 +301,8 @@
       copied: "Copied the summary.",
       copyBlocked: "Copy is blocked in this browser — select the summary text and copy it.",
-      cleared: "Cleared."
+      cleared: "Cleared.",
+      unitsSet: "Units set to {name}. Defaults filled in.",
+      calcFirst: "Calculate first, then copy the summary.",
+      tooBig: "These numbers are too large to calculate. Enter smaller values."
     };
 
@@ -376,4 +379,5 @@
       const drops = Math.ceil(widthS / rollWidthS - EPS);
       const cutLength = cutLengthFor(heightS, repeatS);
+      if (!Number.isFinite(cutLength)) return { ok: false, field: null, error: MSG.tooBig };
       const dropsPerRoll = Math.floor(rollLengthS / cutLength + EPS);
       if (dropsPerRoll === 0) {
@@ -383,4 +387,5 @@
       const wallArea = values.width * values.height;
       const cost = price === null ? null : rolls * price;
+      if (cost !== null && !(Math.abs(cost) < 1e300)) return { ok: false, field: "price", error: MSG.tooBig };
       const u = sys.smallUnit;
       const formula = "Drops = ceil(" + formatMeasure(widthS, u) + " ÷ " + formatMeasure(rollWidthS, u) + ") = " + drops +
@@ -394,4 +399,20 @@
     // [SEC:format-number]
     /**
+     * Round half-up to a fixed count of decimals using decimal-string shifting (no float scaling).
+     * @param {number} n - finite number.
+     * @param {number} decimals - digits after the point, 0 to 4.
+     * @returns {number} rounded value.
+     * EDGE: 10.075 to 2 dp gives 10.08; magnitudes of 1e15 and above are already whole and returned as is.
+     * WHY: multiplying by 100 first turns 10.075 into 1007.4999999999999 and rounds the wrong way.
+     */
+    function roundHalfUp(n, decimals) {
+      if (Math.abs(n) >= 1e15) return n;
+      const clean = Number(n.toPrecision(15));
+      if (String(clean).indexOf("e") !== -1) return Math.round(clean * Math.pow(10, decimals)) / Math.pow(10, decimals);
+      const shifted = Number(Math.round(Number(clean + "e" + decimals)) + "e-" + decimals);
+      return shifted;
+    }
+
+    /**
      * Format a number with a fixed count of decimals, half-up, with thousands separators.
      * @param {number} n - finite number.
@@ -402,6 +423,5 @@
      */
     function formatNumber(n, decimals) {
-      const f = Math.pow(10, decimals);
-      const rounded = Math.round((n + Number.EPSILON) * f) / f;
+      const rounded = roundHalfUp(n, decimals);
       return new Intl.NumberFormat("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(rounded);
     }
@@ -415,5 +435,5 @@
      */
     function formatTrim(n) {
-      const rounded = Math.round((n + Number.EPSILON) * 100) / 100;
+      const rounded = roundHalfUp(n, 2);
       return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(rounded);
     }
@@ -581,5 +601,5 @@
         byId("result").hidden = true;
         byId("summary").value = "";
-        if (announce) status("Units set to " + SYSTEMS[systemId].name + ". Defaults filled in.", "");
+        if (announce) status(MSG.unitsSet.replace("{name}", SYSTEMS[systemId].name), "");
       }
 
@@ -744,5 +764,5 @@
       function copySummary() {
         const box = byId("summary");
-        if (!box.value) { status("Calculate first, then copy the summary.", ""); return; }
+        if (!box.value) { status(MSG.calcFirst, ""); return; }
         if (navigator.clipboard && navigator.clipboard.writeText) {
           navigator.clipboard.writeText(box.value).then(copyDone, copyFallback);
```
