# drywall-calculator source diff (r1)
Only src/drywall-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/drywall-calculator.html
+++ after/src/drywall-calculator.html
@@ -501,5 +501,5 @@
       for (let i = 0; i < list.length; i++) {
         const p = list[i];
-        if (Math.abs(p.width - width) < 0.0001 && Math.abs(p.length - length) < 0.0001) return p.key;
+        if (Math.abs(p.width - width) < 1e-9 && Math.abs(p.length - length) < 1e-9) return p.key;
       }
       return "custom";
@@ -578,5 +578,7 @@
       if (!isFinite(sheetAreaRaw) || sheetAreaRaw <= 0 || !isFinite(wasteAreaRaw) || !isFinite(sheets)) return { ok: false, error: MSG.errTooBig };
       const hasPrice = input.price !== null && input.price !== undefined;
-      const cost = hasPrice ? roundTo(sheets * input.price, 2) : null;
+      const costRaw = hasPrice ? sheets * input.price : 0;
+      const cost = hasPrice ? roundTo(costRaw, 2) : null;
+      if (hasPrice && (!isFinite(costRaw) || !isFinite(cost))) return { ok: false, error: MSG.errTooBig };
       const u = UNIT_LABELS[unit];
       const formula = isRoom
```
