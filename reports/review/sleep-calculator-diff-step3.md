# sleep-calculator source diff (step3)
Only src/sleep-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/sleep-calculator.html
+++ after/src/sleep-calculator.html
@@ -340,4 +340,5 @@
      * Format minutes after midnight as a 12-hour or 24-hour clock string.
      * @param {number} minutes - minutes after midnight, any finite number.
+     * @param {boolean} use24 - true for a 24-hour clock, false for 12-hour AM/PM.
      * @returns {string} "HH:MM" for 24-hour mode, or "h:mm AM"/"h:mm PM" for 12-hour mode.
      * EDGE: midnight shows 12:00 AM, noon shows 12:00 PM; values wrap into the day first.
```
