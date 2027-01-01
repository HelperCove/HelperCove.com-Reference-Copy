# pdf-page-numbers source diff (r1)
Only src/pdf-page-numbers.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/pdf-page-numbers.html
+++ after/src/pdf-page-numbers.html
@@ -510,6 +510,6 @@
      */
     function computeLayout(width, height, rotation, label, fontSize, margin, position, measure) {
-      const w = Number.isFinite(Number(width)) ? Math.max(1, Number(width)) : 1;
-      const h = Number.isFinite(Number(height)) ? Math.max(1, Number(height)) : 1;
+      const w = Number.isFinite(Number(width)) && Number(width) > 0 ? Number(width) : 1;
+      const h = Number.isFinite(Number(height)) && Number(height) > 0 ? Number(height) : 1;
       const rot = normalizeRotation(rotation);
       const swap = rot === 90 || rot === 270;
@@ -523,9 +523,10 @@
       const gapX = Math.min(gap, 0.4 * displayWidth);
       const gapY = Math.min(gap, 0.4 * displayHeight);
-      const maxWidth = Math.max(1, displayWidth - 2 * gapX);
+      const maxWidth = displayWidth - 2 * gapX;
       let used = Math.min(size, 0.5 * displayHeight);
       let textWidth = ruler(text, used);
       if (textWidth > maxWidth && textWidth > 0) {
-        used = Math.max(0.01, Math.floor(used * maxWidth / textWidth * 100) / 100);
+        // [S2-3] no floor: scale to the real usable width (slightly under, so rounding never overshoots).
+        used = used * maxWidth / textWidth * 0.999;
         textWidth = ruler(text, used);
       }
```
