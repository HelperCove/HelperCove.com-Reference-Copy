# paver-calculator source diff (step3)
Only src/paver-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/paver-calculator.html
+++ after/src/paver-calculator.html
@@ -284,5 +284,5 @@
     /* Paver face presets per unit system: [length, width] in in (imperial) or cm (metric). */
     var PRESETS = { imperial: [[8, 4], [6, 3], [12, 12]], metric: [[20, 10], [30, 30]] };
-    /* Default field values per unit system; waste and price are unitless and are not reset on a unit switch. */
+    /* Default field values per unit system; waste (DEFAULT_WASTE) and a blank price are also restored on a unit switch. */
     var DEFAULTS = {
       imperial: { length: "12", width: "10", paverL: "8", paverW: "4", joint: "0.125", base: "4" },
@@ -625,11 +625,13 @@
 
       /**
-       * Load the default field values for the current unit system (waste and price stay as typed).
-       * @returns {void}
-       * EDGE: price is left blank only by Reset; a unit switch keeps it.
-       * WHY: the spec says a unit switch resets the unit-based fields to that system's defaults.
+       * Load the default field values for the current unit system (waste back to 5, price blank).
+       * @returns {void}
+       * EDGE: waste and price are unitless but are reset too, as the spec resets all numeric fields.
+       * WHY: the spec says a unit switch resets numeric fields to that system's defaults.
        */
       function loadUnitDefaults() {
         var d = DEFAULTS[state.unit];
+        $("waste").value = DEFAULT_WASTE;
+        $("price").value = "";
         $("patio-length").value = d.length;
         $("patio-width").value = d.width;
```
