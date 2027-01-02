# drywall-calculator source diff (step3)
Only src/drywall-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/drywall-calculator.html
+++ after/src/drywall-calculator.html
@@ -501,5 +501,5 @@
       for (let i = 0; i < list.length; i++) {
         const p = list[i];
-        if (Math.abs(p.width - width) < 0.01 && Math.abs(p.length - length) < 0.01) return p.key;
+        if (Math.abs(p.width - width) < 0.0001 && Math.abs(p.length - length) < 0.0001) return p.key;
       }
       return "custom";
@@ -576,4 +576,5 @@
       const sheetAreaRaw = input.sheetWidth * input.sheetLength;
       const sheets = netRaw === 0 ? 0 : Math.ceil(wasteAreaRaw / sheetAreaRaw - 1e-9);
+      if (!isFinite(sheetAreaRaw) || sheetAreaRaw <= 0 || !isFinite(wasteAreaRaw) || !isFinite(sheets)) return { ok: false, error: MSG.errTooBig };
       const hasPrice = input.price !== null && input.price !== undefined;
       const cost = hasPrice ? roundTo(sheets * input.price, 2) : null;
@@ -753,6 +754,6 @@
       sel.value = key;
       if (key === "custom") {
-        $("fSheetW").value = width === null || !isFinite(width) ? "" : String(roundTo(width, 2));
-        $("fSheetL").value = length === null || !isFinite(length) ? "" : String(roundTo(length, 2));
+        $("fSheetW").value = width === null || !isFinite(width) ? "" : String(width);
+        $("fSheetL").value = length === null || !isFinite(length) ? "" : String(length);
       } else {
         for (let i = 0; i < list.length; i++) {
@@ -850,10 +851,10 @@
         const el = $(fields[i][0]);
         const v = parseNumber(el.value);
-        if (v !== null) el.value = String(roundTo(convertLength(v, from, unit), 2));
+        if (v !== null) el.value = String(convertLength(v, from, unit));
       }
       const openVal = parseNumber($("fOpenings").value);
-      if (openVal !== null) $("fOpenings").value = String(roundTo(convertArea(openVal, from, unit), 2));
-      const newW = roundTo(convertLength(oldSheet.width, from, unit), 2);
-      const newL = roundTo(convertLength(oldSheet.length, from, unit), 2);
+      if (openVal !== null) $("fOpenings").value = String(convertArea(openVal, from, unit));
+      const newW = convertLength(oldSheet.width, from, unit);
+      const newL = convertLength(oldSheet.length, from, unit);
       let pickW = oldSheet.width === null ? null : newW;
       let pickL = oldSheet.length === null ? null : newL;
```
