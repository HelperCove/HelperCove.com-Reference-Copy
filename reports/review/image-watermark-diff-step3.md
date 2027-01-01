# image-watermark source diff (step3)
Only src/image-watermark.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/image-watermark.html
+++ after/src/image-watermark.html
@@ -276,4 +276,6 @@
     // [ASSUME] The 8 px floor wins when a very long label is wider than a small image; the canvas clips the edge text.
     const FONT_SHRINK_STEP_PX = 1;
+    // [DECISION] Each shrink step removes at least 1 px or 5% of the font, so 64 steps reach the 8 px floor from any size.
+    const FONT_SHRINK_RATIO = 0.95;
     const MAX_FONT_SHRINK_STEPS = 64;
     const CORNER_PADDING_FACTOR = 0.35;
@@ -680,5 +682,5 @@
         if (fitsCorner(text, w, h, fontPx)) break;
         if (fontPx <= MIN_CORNER_FONT_PX) break;
-        fontPx = Math.max(MIN_CORNER_FONT_PX, fontPx - FONT_SHRINK_STEP_PX);
+        fontPx = Math.max(MIN_CORNER_FONT_PX, Math.min(fontPx - FONT_SHRINK_STEP_PX, fontPx * FONT_SHRINK_RATIO));
         steps += 1;
       }
@@ -948,6 +950,11 @@
       if (item) ctx.drawImage(item.image, 0, 0, pvW, pvH);
       else drawSampleScene(ctx, pvW, pvH);
-      const plan = computeStampPlan(state.options, pvW, pvH);
+      // The plan uses the real image size (8 px floor and fit rules), then the context is scaled to the preview.
+      const dims = noteDimensions();
+      const plan = computeStampPlan(state.options, dims.w, dims.h);
+      ctx.save();
+      ctx.scale(pvW / dims.w, pvH / dims.h);
       drawWatermark(ctx, plan);
+      ctx.restore();
     }
     // [PERF] One queued animation frame at a time keeps window resize redraws cheap.
@@ -1064,18 +1071,24 @@
       const errors = [];
       let added = 0;
-      for (let i = 0; i < files.length; i += 1) {
-        if (state.files.length >= MAX_BATCH_FILES) { errors.push(MSG.errBatchFull); break; }
-        const file = files[i];
-        const meta = { name: file.name || "", type: file.type || "", size: file.size || 0 };
-        const check = validateImageMeta(meta);
-        if (!check.ok) { errors.push(check.error); continue; }
-        try {
-          const decoded = await decodeImageFile(file);
-          state.files.push({ name: meta.name, type: meta.type, size: meta.size, image: decoded.image, url: decoded.url, width: decoded.width, height: decoded.height });
-          if (state.selected < 0) state.selected = state.files.length - 1;
-          added += 1;
-        } catch (error) {
-          errors.push(fill(MSG.errDamaged, "name", meta.name));
+      // [SECURITY] Lock every control while files decode, so Reset, Remove and exports cannot change the batch mid-load.
+      setBusy(true);
+      try {
+        for (let i = 0; i < files.length; i += 1) {
+          if (state.files.length >= MAX_BATCH_FILES) { errors.push(MSG.errBatchFull); break; }
+          const file = files[i];
+          const meta = { name: file.name || "", type: file.type || "", size: file.size || 0 };
+          const check = validateImageMeta(meta);
+          if (!check.ok) { errors.push(check.error); continue; }
+          try {
+            const decoded = await decodeImageFile(file);
+            state.files.push({ name: meta.name, type: meta.type, size: meta.size, image: decoded.image, url: decoded.url, width: decoded.width, height: decoded.height });
+            if (state.selected < 0) state.selected = state.files.length - 1;
+            added += 1;
+          } catch (error) {
+            errors.push(fill(MSG.errDamaged, "name", meta.name));
+          }
         }
+      } finally {
+        setBusy(false);
       }
       showErrors(errors);
```
