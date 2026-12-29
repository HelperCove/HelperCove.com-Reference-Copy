# gif-maker source diff (step3)
Only src/gif-maker.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/gif-maker.html
+++ after/src/gif-maker.html
@@ -356,4 +356,7 @@
     const ACCEPTED_EXT = /\.(png|jpe?g|webp|gif)$/i; // fallback check by file name when type is empty
     const ERR_JOIN = " · ";              // separator between several file errors
+    const MAX_FILE_BYTES = 25 * 1024 * 1024; // bytes, largest single input file
+    const MAX_SOURCE_PIXELS = 50000000;  // pixels, largest single decoded input image
+    const MAX_TOTAL_SOURCE_PIXELS = 200000000; // pixels, all retained input images together
 
     // [SEC:messages]
@@ -379,4 +382,6 @@
       errBadImage: "{name}: could not be read as an image",
       errNoSize: "{name}: could not read image size",
+      errTooBig: "{name}: image is too large (max 25 MB and 50 million pixels per image)",
+      errTotalBig: "{name}: too many image pixels in total, remove some frames first",
       summaryReady: "GIF ready: {w} × {h} px, {n} frames, {delay}, {loop}, {size}.",
       summaryPerFrameDelay: "per-frame delays",
@@ -1419,8 +1424,29 @@
             return;
           }
+          if (file.size > MAX_FILE_BYTES) {
+            errors.push(fillMsg(MSG.errTooBig, { name: file.name }));
+            return;
+          }
           return decodeImage(file).then(function (decoded) {
             if (!decoded.width || !decoded.height) {
               decoded.close();
               errors.push(fillMsg(MSG.errNoSize, { name: file.name }));
+              return;
+            }
+            if (decoded.width * decoded.height > MAX_SOURCE_PIXELS) {
+              decoded.close();
+              errors.push(fillMsg(MSG.errTooBig, { name: file.name }));
+              return;
+            }
+            if (state.frames.length >= MAX_FRAMES) {
+              decoded.close();
+              errors.push(MSG.maxFrames);
+              return;
+            }
+            var totalPx = decoded.width * decoded.height;
+            state.frames.forEach(function (f) { totalPx += f.width * f.height; });
+            if (totalPx > MAX_TOTAL_SOURCE_PIXELS) {
+              decoded.close();
+              errors.push(fillMsg(MSG.errTotalBig, { name: file.name }));
               return;
             }
```
