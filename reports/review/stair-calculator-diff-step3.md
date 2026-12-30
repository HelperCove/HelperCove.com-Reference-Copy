# stair-calculator source diff (step3)
Only src/stair-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/stair-calculator.html
+++ after/src/stair-calculator.html
@@ -561,10 +561,10 @@
      * @param {string} message - error text, or "" to clear.
      * @returns {void}
-     * EDGE: ids follow the pattern in-<key> and err-<key>.
+     * EDGE: ids follow the pattern in-<key> and err-<key>; the maxRiser field uses err-riser (matches the markup and hint-riser).
      * WHY: inline errors sit under the label the user just edited.
      */
     function setFieldError(key, message) {
       var input = byId("in-" + key);
-      var err = byId("err-" + key);
+      var err = byId("err-" + (key === "maxRiser" ? "riser" : key));
       if (!input || !err) return;
       if (message) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
```
