# fraction-calculator source diff (step3)
Only src/fraction-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/fraction-calculator.html
+++ after/src/fraction-calculator.html
@@ -380,5 +380,5 @@
       if (!w.ok || !n.ok) return { ok: false, error: fill(MSG.wholeInvalid, { label: label, max: MAX_DIGITS }) };
       if (!d.ok) {
-        if (/^-\d{1,6}$/.test(rawDen)) return { ok: false, error: fill(MSG.denZero, { label: label }) };
+        if (DIGITS_RE.test(rawDen) && rawDen.charAt(0) === "-") return { ok: false, error: fill(MSG.denZero, { label: label }) };
         return { ok: false, error: fill(MSG.denInvalid, { label: label, maxDen: NUMBER_FMT.format(MAX_DEN) }) };
       }
```
