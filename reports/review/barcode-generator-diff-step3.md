# barcode-generator source diff (step3)
Only src/barcode-generator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/barcode-generator.html
+++ after/src/barcode-generator.html
@@ -1053,9 +1053,11 @@
  * @param {{autoCheck?:boolean}} [opts] - check-digit option.
  * @returns {{ok:boolean,error?:string,rows?:Array<object>,valid?:number,invalid?:number,truncated?:boolean}} parsed batch.
- * EDGE: blank lines skipped; more than 500 checked lines sets truncated; empty text returns ok:false.
+ * EDGE: blank lines skipped; text past LIMITS.batchTextMaxChars is cut before splitting; more than 500 checked lines or a cut sets truncated; empty text returns ok:false.
  * WHY: line number is the original textarea line, and every line uses the same validate() as the preview.
  */
 function parseBatch(input, format, opts) {
-  const lines = String(input == null ? "" : input).split(/\r?\n/);
+  const full = String(input == null ? "" : input);
+  const cutText = full.length > LIMITS.batchTextMaxChars;
+  const lines = (cutText ? full.slice(0, LIMITS.batchTextMaxChars) : full).split(/\r?\n/);
   const rows = [];
   let valid = 0;
@@ -1071,5 +1073,5 @@
   }
   if (!rows.length) return { ok: false, error: MSG.batchEmpty, rows: [], valid: 0, invalid: 0 };
-  return { ok: true, rows: rows, valid: valid, invalid: rows.length - valid, truncated: nonBlank > LIMITS.batchMaxLines };
+  return { ok: true, rows: rows, valid: valid, invalid: rows.length - valid, truncated: cutText || nonBlank > LIMITS.batchMaxLines };
 }
 
```
