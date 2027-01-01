# screenshot-annotator source diff (step3)
Only src/screenshot-annotator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/screenshot-annotator.html
+++ after/src/screenshot-annotator.html
@@ -1464,7 +1464,7 @@
      * @returns {void}
      * EDGE: asks for confirmation when the current image has annotations; shows a message on every failure.
-     * WHY: type, size, decode and pixel limits are checked in a fixed order.
-     */
-    // [SECURITY] file type, byte size and pixel count are checked before decoding.
+     * WHY: type and byte size are checked before reading; the pixel count is checked right after decode, before the image is accepted.
+     */
+    // [SECURITY] file type and byte size are checked before reading; the pixel count is checked after decode and before acceptImage.
     // [ASSUME] the browser decodes a GIF through HTMLImageElement as its first frame.
     function handleFile(file) {
@@ -1635,5 +1635,5 @@
       const edit = state.editing;
       const ed = $("text-editor");
-      const text = ed.value.replace(/\s+$/, "");
+      const text = ed.value.trimEnd(); // linear trim, same whitespace set as \s
       state.editing = null;
       ed.hidden = true;
@@ -1925,12 +1925,12 @@
       if (!state.image) { setStatus(MSG.emptyExport, "err"); return; }
       const fmt = state.format === "jpg" || state.format === "webp" ? state.format : "png";
-      const canvas = document.createElement("canvas");
-      canvas.width = state.imageW;
-      canvas.height = state.imageH;
-      const ctx = canvas.getContext("2d");
-      if (fmt === "jpg") { ctx.fillStyle = INK_LIGHT; ctx.fillRect(0, 0, canvas.width, canvas.height); }
-      renderComposite(ctx, state.objects, state.image, 1);
       const name = formatExportName(new Date(), fmt);
       try {
+        const canvas = document.createElement("canvas");
+        canvas.width = state.imageW;
+        canvas.height = state.imageH;
+        const ctx = canvas.getContext("2d");
+        if (fmt === "jpg") { ctx.fillStyle = INK_LIGHT; ctx.fillRect(0, 0, canvas.width, canvas.height); }
+        renderComposite(ctx, state.objects, state.image, 1);
         const blob = await encodeCanvas(canvas, MIME_TYPES[fmt], state.quality);
         downloadBlob(blob, name);
@@ -1950,9 +1950,9 @@
       if (!state.image) { setStatus(MSG.emptyExport, "err"); return; }
       if (!navigator.clipboard || typeof ClipboardItem === "undefined") { setStatus(MSG.copyFailed, "err"); return; }
-      const canvas = document.createElement("canvas");
-      canvas.width = state.imageW;
-      canvas.height = state.imageH;
-      renderComposite(canvas.getContext("2d"), state.objects, state.image, 1);
       try {
+        const canvas = document.createElement("canvas");
+        canvas.width = state.imageW;
+        canvas.height = state.imageH;
+        renderComposite(canvas.getContext("2d"), state.objects, state.image, 1);
         const blob = await encodeCanvas(canvas, MIME_TYPES.png, state.quality);
         await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
```
