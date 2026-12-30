# fence-calculator source diff (r1)
Only src/fence-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/fence-calculator.html
+++ after/src/fence-calculator.html
@@ -392,5 +392,7 @@
      */
     function round2(v) {
-      return Math.round(Number((v * 100).toPrecision(12))) / 100;
+      if (!(v >= 0.005)) return 0;
+      if (v >= 1e15) return v;
+      return Number(Math.round(Number(Number(v.toPrecision(15)) + "e2")) + "e-2");
     }
 
@@ -475,6 +477,4 @@
       var pRail = parseDecimal(raw.priceRail, { label: MSG.labPriceRail, optional: true, nonNegative: true });
       if (!pRail.ok) errors.priceRail = pRail.error;
-      if (Object.keys(errors).length === 0 && pPost.value !== null && !isFinite(pPost.value * 10001 * BAGS_MAX)) errors.pricePost = fmt(MSG.needNumber, { label: MSG.labPricePost });
-      if (Object.keys(errors).length === 0 && pRail.value !== null && !isFinite(pRail.value * 10001 * 4 * RAILS_MAX)) errors.priceRail = fmt(MSG.needNumber, { label: MSG.labPriceRail });
       if (Object.keys(errors).length > 0) return { ok: false, errors: errors };
 
@@ -491,4 +491,11 @@
         if (pPost.value !== null) { cost += posts * pPost.value; parts.push(fmt(MSG.fCostPost, { posts: posts, pricePost: money(pPost.value) })); }
         if (pRail.value !== null) { cost += railCount * pRail.value; parts.push(fmt(MSG.fCostRail, { rails: railCount, priceRail: money(pRail.value) })); }
+        if (!isFinite(cost)) {
+          var costErrors = {};
+          if (pPost.value !== null && !isFinite(posts * pPost.value)) costErrors.pricePost = fmt(MSG.needNumber, { label: MSG.labPricePost });
+          if (pRail.value !== null && !isFinite(railCount * pRail.value)) costErrors.priceRail = fmt(MSG.needNumber, { label: MSG.labPriceRail });
+          if (Object.keys(costErrors).length === 0) costErrors[pPost.value !== null ? "pricePost" : "priceRail"] = fmt(MSG.needNumber, { label: pPost.value !== null ? MSG.labPricePost : MSG.labPriceRail });
+          return { ok: false, errors: costErrors };
+        }
         cost = round2(cost);
       }
```
