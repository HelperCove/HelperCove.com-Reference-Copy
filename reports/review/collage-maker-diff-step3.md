# collage-maker source diff (step3)
Only src/collage-maker.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/collage-maker.html
+++ after/src/collage-maker.html
@@ -263,5 +263,5 @@
     /* ===== ZONE 3 START: Pure Logic Engine ===== */
     // [SEC:constants]
-    // [LIMIT] 24 images per join; gap 0..80 px; canvas side <= 16384 px and area <= 100 MP; preview box 560 x 300 px (max 2x); each file <= 50 MB; download name base <= 110 chars.
+    // [LIMIT] decoded source <= 100 MP each and <= 400 MP total; 24 images per join; gap 0..80 px; canvas side <= 16384 px and area <= 100 MP; preview box 560 x 300 px (max 2x); each file <= 50 MB; download name base <= 110 chars.
     /* Named limits. Layout numbers match the live Side-by-Side & Grid Image Joiner (assets/join.js); the file cap is new for v2. */
     const LIMITS = Object.freeze({
@@ -274,5 +274,7 @@
       PREVIEW_H: 300,                    // px, preview canvas max height (live)
       PREVIEW_SCALE_MAX: 2,              // tiny images upscale at most 2x in the preview (live)
-      FILE_BYTES_MAX: 50 * 1024 * 1024,  // 50 MB per source image; keeps decode memory bounded ([LIMIT] new in v2)
+      FILE_BYTES_MAX: 50 * 1024 * 1024,  // 50 MB per source image file size ([LIMIT] new in v2)
+      SOURCE_PIXELS_MAX: 100000000,      // px^2 = 100 MP per decoded source image; larger ones are closed and skipped
+      DECODED_PIXELS_TOTAL_MAX: 400000000, // px^2 = 400 MP kept decoded across all loaded images
       NAME_MAX: 110                      // characters kept from the first file name (live)
     });
@@ -299,4 +301,5 @@
       skipped: (count, names) => "Skipped " + count + (count === 1 ? " file" : " files") + " that could not be opened as an image: " + names + ".",
       tooBig: (name) => name + " is over " + formatBytes(LIMITS.FILE_BYTES_MAX) + " and was skipped.",
+      tooManyPixels: (names) => "Skipped because the picture is too large to hold in memory: " + names + ". Use smaller images or fewer of them.",
       done: (name, size, w, h, n) => "Joined image downloaded: " + name + " (" + size + ", " + w + " × " + h + " px, " + n + (n === 1 ? " image" : " images") + ").",
       imagesSelected: (n) => n + (n === 1 ? " image" : " images") + " selected",
@@ -378,5 +381,5 @@
       const images = cleanImages(opts.images);
       if (!images.length) return null;
-      const layout = LAYOUTS[opts.layout] ? opts.layout : DEFAULTS.layout;
+      const layout = Object.prototype.hasOwnProperty.call(LAYOUTS, opts.layout) ? opts.layout : DEFAULTS.layout;
       const gap = clampNumber(opts.gap, LIMITS.GAP_MIN, LIMITS.GAP_MAX, DEFAULTS.gap);
       const background = normalizeColor(opts.background);
@@ -527,5 +530,5 @@
 
     // [SEC:name]
-    // [SECURITY] The untrusted file name is used only as a download attribute value, after sanitizing to [a-z0-9-_ ] style text and cutting to 110 chars.
+    // [SECURITY] The untrusted file name is used only as a download attribute value, after replacing path, Windows-forbidden and control characters with "-" and cutting to 110 chars.
     /**
      * Make a safe base name from a file name for the download.
@@ -960,5 +963,5 @@
     // [SEC:file-load]
     // [SECURITY] Untrusted files from the picker or drop: type check, 50 MB cap, decode failure skip; names and messages go to the page with textContent only.
-    // [DECISION] 50 MB per-file cap is new in v2 (live had none); it bounds decode memory. Larger files are skipped with a message.
+    // [DECISION] 50 MB per-file cap is new in v2 (live had none); it limits file size only. Decoded memory is bounded by the 100 MP per-image and 400 MP total pixel limits, checked right after each decode (one decode at a time); rejected sources are closed.
     /**
      * Add picked or dropped files to the image list and refresh the view.
@@ -985,4 +988,5 @@
       const skipped = [];
       const tooBig = [];
+      const tooManyPx = [];
 
       state.busy = true;
@@ -1030,4 +1034,14 @@
             continue;
           }
+          let pixelsLoaded = 0;
+          for (let q = 0; q < state.items.length; q++) pixelsLoaded += state.items[q].width * state.items[q].height;
+          if (width * height > LIMITS.SOURCE_PIXELS_MAX || pixelsLoaded + width * height > LIMITS.DECODED_PIXELS_TOTAL_MAX) {
+            if (decoded.source && typeof decoded.source.close === "function") {
+              try { decoded.source.close(); } catch (error) {}
+            }
+            try { URL.revokeObjectURL(url); } catch (error) {}
+            tooManyPx.push(label);
+            continue;
+          }
           state.items.push({
             id: "img-" + (state.nextId++),
@@ -1057,4 +1071,9 @@
           if (tooBig.length > 3) shownBig += " and " + (tooBig.length - 3) + " more";
           messages.push(MSG.tooBig(shownBig));
+        }
+        if (tooManyPx.length) {
+          let shownPx = tooManyPx.slice(0, 3).join(", ");
+          if (tooManyPx.length > 3) shownPx += " and " + (tooManyPx.length - 3) + " more";
+          messages.push(MSG.tooManyPixels(shownPx));
         }
         if (overflow > 0) messages.push(MSG.tooManyExtra(overflow));
```
