# invoice-receipt-generator source diff (r1)
Only src/invoice-receipt-generator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/invoice-receipt-generator.html
+++ after/src/invoice-receipt-generator.html
@@ -542,6 +542,7 @@
     function parseAmountToCents(value) {
       const num = parseNumber(value, MAX_RATE_CENTS / 100);
-      // S2-1: shift the decimal point in text (exponent form) so 1.005 -> 101, not 100 (no float drift).
-      return Math.round(Number(num.toFixed(6) + "e2"));
+      // S2-1: shift the decimal point in the shortest text form (no toFixed pre-rounding), so 1.005 -> 101 and 1.0049999 -> 100.
+      const text = String(num);
+      return text.indexOf("e") === -1 ? Math.round(Number(text + "e2")) : Math.round(num * 100);
     }
 
```
