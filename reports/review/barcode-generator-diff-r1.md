# barcode-generator source diff (r1)
Only src/barcode-generator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/barcode-generator.html
+++ after/src/barcode-generator.html
@@ -568,9 +568,9 @@
  * @param {string} d13 - 13 digits.
  * @returns {number} check digit 0..9.
- * EDGE: weights 1,3 from the left (GS1).
+ * EDGE: weights 3,1 from the left (GS1; rightmost data digit has weight 3).
  * WHY: GTIN-14 check digit.
  */
 function checkDigitItf14(d13) {
-  return mod10Check(d13, [1, 3]);
+  return mod10Check(d13, [3, 1]);
 }
 
```
