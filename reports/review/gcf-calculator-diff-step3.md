# gcf-calculator source diff (step3)
Only src/gcf-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/gcf-calculator.html
+++ after/src/gcf-calculator.html
@@ -386,5 +386,5 @@
      * @returns {{ok:boolean,numbers?:bigint[],error?:string}} numbers, or the first error message.
      * EDGE: empty, one value, more than MAX_COUNT values, text over MAX_RAW, negative, decimal, letters, over MAX_NUM and all zeros are rejected; never throws.
-     * WHY: BigInt keeps values up to 1 trillion exact; [] lists are split on whitespace and commas only.
+     * WHY: BigInt keeps values up to 1 trillion exact; lists are split on whitespace and commas only.
      */
     function parseList(raw) {
```
