# pdf-page-numbers source diff (step3)
Only src/pdf-page-numbers.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/pdf-page-numbers.html
+++ after/src/pdf-page-numbers.html
@@ -506,10 +506,10 @@
      * @param {function(string, number):number} [measure] - text width function (label, size) -> points.
      * @returns {{displayWidth:number, displayHeight:number, rotation:number, fontSize:number, textWidth:number, x:number, y:number, drawX:number, drawY:number}} x/y are the baseline start in displayed points from the bottom-left; drawX/drawY are the same point on the unrotated page; rotation is also the drawText angle (degrees, counterclockwise).
-     * EDGE: 90/270 swap displayed width and height; a label wider than displayWidth - 2*margin scales the font down; bad numbers fall back to defaults.
+     * EDGE: 90/270 swap displayed width and height; a label wider than displayWidth - 2*margin scales the font down; on pages smaller than 2.5x the margin the margin shrinks to 40% of that side and the font is capped at half the page height, so the stamp stays on the page; bad or non-finite numbers fall back to defaults.
      * WHY: [ASSUME] text drawn at angle = page rotation reads upright on screen, because /Rotate turns the page clockwise and pdf-lib degrees are counterclockwise.
      */
     function computeLayout(width, height, rotation, label, fontSize, margin, position, measure) {
-      const w = Math.max(1, Number(width) || 1);
-      const h = Math.max(1, Number(height) || 1);
+      const w = Number.isFinite(Number(width)) ? Math.max(1, Number(width)) : 1;
+      const h = Number.isFinite(Number(height)) ? Math.max(1, Number(height)) : 1;
       const rot = normalizeRotation(rotation);
       const swap = rot === 90 || rot === 270;
@@ -520,9 +520,12 @@
       const text = String(label == null ? "" : label);
       const ruler = typeof measure === "function" ? measure : estimateTextWidth;
-      const maxWidth = Math.max(1, displayWidth - 2 * gap);
-      let used = size;
+      // [S2-3] on undersized pages the margin shrinks to 40% of that side so the stamp stays on the page.
+      const gapX = Math.min(gap, 0.4 * displayWidth);
+      const gapY = Math.min(gap, 0.4 * displayHeight);
+      const maxWidth = Math.max(1, displayWidth - 2 * gapX);
+      let used = Math.min(size, 0.5 * displayHeight);
       let textWidth = ruler(text, used);
       if (textWidth > maxWidth && textWidth > 0) {
-        used = Math.max(0.1, Math.floor(size * maxWidth / textWidth * 100) / 100);
+        used = Math.max(0.01, Math.floor(used * maxWidth / textWidth * 100) / 100);
         textWidth = ruler(text, used);
       }
@@ -530,11 +533,11 @@
       const centered = pos === "bottom-center" || pos === "top-center";
       const right = pos === "bottom-right" || pos === "top-right";
-      let x = gap;
+      let x = gapX;
       if (centered) x = (displayWidth - textWidth) / 2;
-      else if (right) x = displayWidth - gap - textWidth;
-      x = Math.max(gap, Math.min(x, displayWidth - gap - textWidth));
+      else if (right) x = displayWidth - gapX - textWidth;
+      x = Math.max(gapX, Math.min(x, displayWidth - gapX - textWidth));
       const atTop = pos === "top-left" || pos === "top-center" || pos === "top-right";
       // [DECISION] the top baseline sits one font size below the margin, so the text top lands near the margin line.
-      const y = atTop ? displayHeight - gap - used : gap;
+      const y = atTop ? displayHeight - gapY - used : gapY;
       const page = displayToPage(x, y, rot, w, h);
       return {
@@ -625,4 +628,6 @@
       // [LIMIT] preview canvas pixel width cap [PERF].
       const PREVIEW_MAX_PX = 360;
+      // [LIMIT] preview canvas pixel height cap [PERF] (S2-2).
+      const PREVIEW_MAX_HEIGHT_PX = 640;
 
       // [SEC:messages-status]
@@ -742,5 +747,6 @@
       function drawPreview(layout, label) {
         const canvas = els.canvas;
-        const scale = PREVIEW_MAX_PX / layout.displayWidth;
+        // [S2-2] bound both canvas dimensions while keeping the aspect ratio.
+        const scale = Math.min(PREVIEW_MAX_PX / layout.displayWidth, PREVIEW_MAX_HEIGHT_PX / layout.displayHeight);
         const pxW = Math.max(48, Math.round(layout.displayWidth * scale));
         const pxH = Math.max(48, Math.round(layout.displayHeight * scale));
@@ -871,19 +877,33 @@
           return;
         }
+        // [S2-1] inspect every page before any state changes; a malformed page keeps the old file.
+        let inspected;
+        try {
+          inspected = list.map(function (p) {
+            const size = p.getSize();
+            const rotation = normalizeRotation(p.getRotation().angle);
+            if (!(Number.isFinite(size.width) && Number.isFinite(size.height) && size.width > 0 && size.height > 0)) throw new Error("bad page size");
+            const swap = rotation === 90 || rotation === 270;
+            return {
+              width: size.width, height: size.height, rotation: rotation,
+              displayWidth: swap ? size.height : size.width, displayHeight: swap ? size.width : size.height
+            };
+          });
+        } catch (pageErr) {
+          setStatus(MSG.damaged, "err");
+          els.fileInput.value = "";
+          return;
+        }
         state.bytes = bytes;
         state.name = file.name || "document.pdf";
-        state.pages = list.map(function (p) {
-          const size = p.getSize();
-          const rotation = normalizeRotation(p.getRotation().angle);
-          const swap = rotation === 90 || rotation === 270;
-          return {
-            width: size.width, height: size.height, rotation: rotation,
-            displayWidth: swap ? size.height : size.width, displayHeight: swap ? size.width : size.height
-          };
-        });
+        state.pages = inspected;
         state.previewIndex = 0;
-        await ensureMeasureFont();
-        setStatus(fillTemplate(MSG.loaded, { name: state.name, pages: String(state.pages.length) }), "ok");
-        await updatePreview();
+        try {
+          await ensureMeasureFont();
+          setStatus(fillTemplate(MSG.loaded, { name: state.name, pages: String(state.pages.length) }), "ok");
+          await updatePreview();
+        } catch (previewErr) {
+          setStatus(MSG.damaged, "err");
+        }
       }
 
```
