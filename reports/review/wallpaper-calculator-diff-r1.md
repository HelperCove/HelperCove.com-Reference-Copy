# wallpaper-calculator source diff (r1)
Only src/wallpaper-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/wallpaper-calculator.html
+++ after/src/wallpaper-calculator.html
@@ -387,5 +387,5 @@
       const wallArea = values.width * values.height;
       const cost = price === null ? null : rolls * price;
-      if (cost !== null && !(Math.abs(cost) < 1e300)) return { ok: false, field: "price", error: MSG.tooBig };
+      if (cost !== null && !Number.isFinite(cost)) return { ok: false, field: "price", error: MSG.tooBig };
       const u = sys.smallUnit;
       const formula = "Drops = ceil(" + formatMeasure(widthS, u) + " ÷ " + formatMeasure(rollWidthS, u) + ") = " + drops +
@@ -408,8 +408,8 @@
     function roundHalfUp(n, decimals) {
       if (Math.abs(n) >= 1e15) return n;
-      const clean = Number(n.toPrecision(15));
-      if (String(clean).indexOf("e") !== -1) return Math.round(clean * Math.pow(10, decimals)) / Math.pow(10, decimals);
-      const shifted = Number(Math.round(Number(clean + "e" + decimals)) + "e-" + decimals);
-      return shifted;
+      const sign = n < 0 ? -1 : 1;
+      const parts = String(Math.abs(n)).split("e");
+      const shiftedIn = Number(parts[0] + "e" + ((parts.length > 1 ? Number(parts[1]) : 0) + decimals));
+      return sign * Number(Math.round(shiftedIn) + "e-" + decimals);
     }
 
```
