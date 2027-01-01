# blood-pressure-log source diff (step3)
Only src/blood-pressure-log.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/blood-pressure-log.html
+++ after/src/blood-pressure-log.html
@@ -460,9 +460,10 @@
      * @param {*} value - field value (number or text).
      * @returns {string} escaped field text; inner double quotes are doubled.
-     * EDGE: null/undefined become empty; quotes without commas are still quoted.
-     * WHY: RFC 4180 rule: wrap in double quotes and double every inner quote.
+     * EDGE: null/undefined become empty; quotes without commas are still quoted; text starting with = + - @ tab or CR gets a leading apostrophe.
+     * WHY: RFC 4180 rule: wrap in double quotes and double every inner quote. [SECURITY] the apostrophe stops spreadsheets reading notes as formulas (S2-1/L3-1).
      */
     function csvField(value) {
       var s = value == null ? "" : String(value);
+      if (typeof value === "string" && /^[=+\-@\t\r]/.test(s)) s = "'" + s;
       if (/[",\r\n]/.test(s)) return "\"" + s.replace(/"/g, "\"\"") + "\"";
       return s;
```
