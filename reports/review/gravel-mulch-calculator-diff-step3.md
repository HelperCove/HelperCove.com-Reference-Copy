# gravel-mulch-calculator source diff (step3)
Only src/gravel-mulch-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/gravel-mulch-calculator.html
+++ after/src/gravel-mulch-calculator.html
@@ -464,7 +464,7 @@
       errWidthMax: "Bed width must be 1,000,000 ft or less.",
       errDiameterMax: "Bed diameter must be 1,000,000 ft or less.",
-      errLengthMaxM: "Bed length must be 1,000,000 m or less.",
-      errWidthMaxM: "Bed width must be 1,000,000 m or less.",
-      errDiameterMaxM: "Bed diameter must be 1,000,000 m or less.",
+      errLengthMaxM: "Bed length must be 304,800 m or less.",
+      errWidthMaxM: "Bed width must be 304,800 m or less.",
+      errDiameterMaxM: "Bed diameter must be 304,800 m or less.",
       errDepth: "Depth must be greater than 0.",
       errDepthMax: "Depth must be 100 ft (1,200 in) or less.",
@@ -473,5 +473,6 @@
       errBag: "Bag size must be greater than 0.",
       errBagMax: "Bag yield must be 1,000 ft³ per bag or less. Check the bag label.",
-      errBagMaxM: "Bag yield must be 28,316 L per bag or less. Check the bag label.",
+      errBagMaxM: "Bag yield must be 28,316.8 L per bag or less. Check the bag label.",
+      errTooBig: "These numbers are too large to calculate. Check the size, depth and bag yield.",
       errBagPriceNum: "Price per bag must be a number.",
       errBagPrice: "Price per bag must be 0 or more.",
@@ -602,5 +603,5 @@
       }
       return units === "metric"
-        ? [{ value: 14.158423, label: "14.16 L (0.5 ft³)" }]
+        ? [{ value: 0.5 * CONV.FT3_TO_L, label: "14.16 L (0.5 ft³)" }]
         : [{ value: 0.5, label: "0.5 ft³" }];
     }
@@ -615,5 +616,5 @@
     function defaultBagText(material, units) {
       if (material === "mulch") return units === "metric" ? "50" : "2";
-      return units === "metric" ? "14.158423" : "0.5";
+      return units === "metric" ? String(0.5 * CONV.FT3_TO_L) : "0.5";
     }
 
@@ -643,5 +644,5 @@
      * @param {string} from - old unit system.
      * @param {string} to - new unit system.
-     * @returns {string} converted text, rounded to 6 decimals.
+     * @returns {string} converted text, plain decimal (no exponent), 15 significant digits to drop float noise.
      * EDGE: blank or unparseable text is returned unchanged.
      * WHY: the spec says the unit switch converts the numeric fields exactly.
@@ -652,5 +653,5 @@
       if (!p.ok) return String(raw);
       var n = p.value * unitFactor(field, from, to);
-      return String(Number(n.toFixed(6)));
+      return new Intl.NumberFormat("en-US", { useGrouping: false, maximumFractionDigits: 20 }).format(Number(n.toPrecision(15)));
     }
     // [SEC:round]
@@ -857,4 +858,11 @@
       }
       var warnings = [];
+      var derived = [areaFt2, areaM2, baseFt3, baseM3, withFt3, withM3, withL, bagL, bags, bagCost, mulchBulkTotal, weightLb];
+      if (bulk) derived.push(bulk.orderTons, bulk.excessTons, bulk.materialCost, bulk.bulkTotal, bulk.truckloads);
+      for (var di = 0; di < derived.length; di++) {
+        if (derived[di] !== null && !isFinite(derived[di])) {
+          return { ok: false, errors: { depth: MSG.errTooBig, bagYield: MSG.errTooBig } };
+        }
+      }
       if (metric ? depthCm > LIMITS.WARN_DEPTH_CM : depthIn > LIMITS.WARN_DEPTH_IN) warnings.push(MSG.warnDepthHigh);
       if (metric ? depthCm < LIMITS.WARN_MIN_DEPTH_CM : depthIn < LIMITS.WARN_MIN_DEPTH_IN) warnings.push(MSG.warnDepthLow);
```
