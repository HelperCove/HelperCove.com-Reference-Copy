# gravel-mulch-calculator source diff (r1)
Only src/gravel-mulch-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/gravel-mulch-calculator.html
+++ after/src/gravel-mulch-calculator.html
@@ -653,5 +653,11 @@
       if (!p.ok) return String(raw);
       var n = p.value * unitFactor(field, from, to);
-      return new Intl.NumberFormat("en-US", { useGrouping: false, maximumFractionDigits: 20 }).format(Number(n.toPrecision(15)));
+      var t = Number(n.toPrecision(15)).toString();
+      var m = /^(-?)(\d+)(?:\.(\d+))?e([+-]\d+)$/.exec(t);
+      if (!m) return t;
+      var digits = m[2] + (m[3] || ""), pos = m[2].length + Number(m[4]);
+      if (pos <= 0) return m[1] + "0." + new Array(1 - pos).join("0") + digits;
+      if (pos >= digits.length) return m[1] + digits + new Array(pos - digits.length + 1).join("0");
+      return m[1] + digits.slice(0, pos) + "." + digits.slice(pos);
     }
     // [SEC:round]
@@ -859,4 +865,5 @@
       var warnings = [];
       var derived = [areaFt2, areaM2, baseFt3, baseM3, withFt3, withM3, withL, bagL, bags, bagCost, mulchBulkTotal, weightLb];
+      if (comparison.ready) derived.push(bagCents, bulkCents, Math.abs(bulkCents - bagCents));
       if (bulk) derived.push(bulk.orderTons, bulk.excessTons, bulk.materialCost, bulk.bulkTotal, bulk.truckloads);
       for (var di = 0; di < derived.length; di++) {
```
