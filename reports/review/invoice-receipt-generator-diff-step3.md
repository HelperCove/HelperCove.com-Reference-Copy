# invoice-receipt-generator source diff (step3)
Only src/invoice-receipt-generator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/invoice-receipt-generator.html
+++ after/src/invoice-receipt-generator.html
@@ -415,4 +415,6 @@
     // [LIMIT] Logo limits: 5 MB file, 300 px output width, 1.5 MB data URL in memory (live rules).
     const LOGO_MAX_WIDTH = 300;                   // widest logo kept, in px
+    const LOGO_MAX_SOURCE_PIXELS = 25000000;      // largest decoded source (w*h) drawn to a canvas
+    const LOGO_MAX_HEIGHT = 300;                  // tallest logo kept, in px
     const MAX_LOGO_DATA_URL_LENGTH = 1500000;     // data URL characters kept in memory
     const MAX_LOGO_FILE_BYTES = 5 * 1024 * 1024;  // largest logo file accepted (bytes)
@@ -461,4 +463,5 @@
       logoRead: "Could not read that logo image. Choose a PNG or JPG file.",
       logoCanvas: "Could not resize that logo in this browser.",
+      logoPixels: "That logo has too many pixels. Choose a smaller PNG or JPG.",
       logoBig: "That logo is too large to keep in memory. Try a smaller image.",
       logoAdded: "Logo added to the sheet.",
@@ -539,5 +542,6 @@
     function parseAmountToCents(value) {
       const num = parseNumber(value, MAX_RATE_CENTS / 100);
-      return Math.round(num * 100);
+      // S2-1: shift the decimal point in text (exponent form) so 1.005 -> 101, not 100 (no float drift).
+      return Math.round(Number(num.toFixed(6) + "e2"));
     }
 
@@ -1549,8 +1553,20 @@
         logoObjectUrl = "";
       }
-      const target = logoTargetSize(img.naturalWidth || img.width, img.naturalHeight || img.height, LOGO_MAX_WIDTH);
+      const srcW = img.naturalWidth || img.width;
+      const srcH = img.naturalHeight || img.height;
+      // S2-2: reject huge decoded images before any canvas is allocated.
+      if (srcW * srcH > LOGO_MAX_SOURCE_PIXELS) {
+        setNotice(MSG.logoPixels, "err");
+        return;
+      }
+      const target = logoTargetSize(srcW, srcH, LOGO_MAX_WIDTH);
       if (!target.width || !target.height) {
         setNotice(MSG.logoRead, "err");
         return;
+      }
+      if (target.height > LOGO_MAX_HEIGHT) {
+        const shrink = LOGO_MAX_HEIGHT / target.height;
+        target.width = Math.max(1, Math.round(target.width * shrink));
+        target.height = LOGO_MAX_HEIGHT;
       }
       const canvas = document.createElement("canvas");
@@ -1562,8 +1578,14 @@
         return;
       }
-      ctx.drawImage(img, 0, 0, target.width, target.height);
-      const isJpeg = /jpe?g/i.test(mime);
-      let dataUrl = isJpeg ? canvas.toDataURL("image/jpeg", LOGO_JPEG_QUALITY) : canvas.toDataURL("image/png");
-      if (dataUrl.length > MAX_LOGO_DATA_URL_LENGTH) dataUrl = canvas.toDataURL("image/jpeg", LOGO_JPEG_FALLBACK_QUALITY);
+      let dataUrl = "";
+      try {
+        ctx.drawImage(img, 0, 0, target.width, target.height);
+        const isJpeg = /jpe?g/i.test(mime);
+        dataUrl = isJpeg ? canvas.toDataURL("image/jpeg", LOGO_JPEG_QUALITY) : canvas.toDataURL("image/png");
+        if (dataUrl.length > MAX_LOGO_DATA_URL_LENGTH) dataUrl = canvas.toDataURL("image/jpeg", LOGO_JPEG_FALLBACK_QUALITY);
+      } catch (error) {
+        setNotice(MSG.logoCanvas, "err");
+        return;
+      }
       if (cleanLogo(dataUrl) === "") {
         setNotice(MSG.logoBig, "err");
```
