# powerpoint-to-pdf source diff (r2)
Only src/powerpoint-to-pdf.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/powerpoint-to-pdf.html
+++ after/src/powerpoint-to-pdf.html
@@ -1570,10 +1570,11 @@
  * @param {number} w - EMU width.
  * @param {number} h - EMU height.
- * @returns {{x:number,y:number,w:number,h:number}} same rectangle.
+ * @returns {{x:number,y:number,w:number,h:number}} rectangle in points.
  * EDGE: none.
- * WHY: top-level shapes map 1:1; groups need a scaling mapper.
+ * WHY: top-level shapes map 1:1 in scale (EMU to pt); groups need a scaling mapper whose group box is already in points.
  */
 function identityMap(x, y, w, h) {
-  return { x: x, y: y, w: w, h: h };
+  // Q5-2: top-level EMU geometry becomes points here; render code works in points.
+  return { x: x / LIMITS.EMU_PER_PT, y: y / LIMITS.EMU_PER_PT, w: w / LIMITS.EMU_PER_PT, h: h / LIMITS.EMU_PER_PT };
 }
 
```
