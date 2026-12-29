# collage-maker source diff (r2)
Only src/collage-maker.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/collage-maker.html
+++ after/src/collage-maker.html
@@ -301,4 +301,5 @@
       skipped: (count, names) => "Skipped " + count + (count === 1 ? " file" : " files") + " that could not be opened as an image: " + names + ".",
       tooBig: (name) => name + " is over " + formatBytes(LIMITS.FILE_BYTES_MAX) + " and was skipped.",
+      sizeUnknown: (names) => "Skipped because the picture size could not be checked safely: " + names + ". Use a PNG, JPEG, GIF or WebP file.",
       tooManyPixels: (names) => "Skipped because the picture is too large to hold in memory: " + names + ". Use smaller images or fewer of them.",
       done: (name, size, w, h, n) => "Joined image downloaded: " + name + " (" + size + ", " + w + " × " + h + " px, " + n + (n === 1 ? " image" : " images") + ").",
@@ -963,10 +964,10 @@
     // [SEC:file-load]
     // [SECURITY] Untrusted files from the picker or drop: type check, 50 MB cap, decode failure skip; names and messages go to the page with textContent only.
-    // [DECISION] 50 MB per-file cap is new in v2 (live had none); it limits file size only. Pixel limits (100 MP per image, 400 MP total) are checked from the PNG/GIF/JPEG/WebP header before decoding; formats the header reader cannot parse are checked right after decode, so decode-time memory is not guaranteed for those. One decode at a time; rejected sources are closed.
+    // [DECISION] 50 MB per-file cap is new in v2 (live had none); it limits file size only. Pixel limits (100 MP per image, 400 MP total) are checked from the PNG/GIF/JPEG/WebP header before decoding; a file whose size cannot be read from its header (other formats, or a JPEG with the size marker past the first 256 KB) is skipped and never decoded. One decode at a time; rejected sources are closed.
     /**
      * Read pixel count (width x height) from the first bytes of a file without decoding.
      * @param {File} file - picked file.
      * @returns {Promise<number>} pixel count, or 0 when the header is not recognised.
-     * EDGE: unknown or truncated headers return 0 and fall back to the post-decode check.
+     * EDGE: unknown or truncated headers return 0; handleFiles then skips the file before decoding.
      * WHY: rejects huge-dimension images before the browser allocates their pixels.
      */
@@ -1030,4 +1031,5 @@
       const tooBig = [];
       const tooManyPx = [];
+      const unverified = [];
 
       state.busy = true;
@@ -1056,5 +1058,9 @@
           for (let h = 0; h < state.items.length; h++) headLoaded += state.items[h].width * state.items[h].height;
           if (token !== state.token) return;
-          if (headPx > LIMITS.SOURCE_PIXELS_MAX || (headPx && headLoaded + headPx > LIMITS.DECODED_PIXELS_TOTAL_MAX)) {
+          if (!headPx) {
+            unverified.push(label);
+            continue;
+          }
+          if (headPx > LIMITS.SOURCE_PIXELS_MAX || headLoaded + headPx > LIMITS.DECODED_PIXELS_TOTAL_MAX) {
             tooManyPx.push(label);
             continue;
@@ -1127,4 +1133,9 @@
           messages.push(MSG.tooManyPixels(shownPx));
         }
+        if (unverified.length) {
+          let shownUv = unverified.slice(0, 3).join(", ");
+          if (unverified.length > 3) shownUv += " and " + (unverified.length - 3) + " more";
+          messages.push(MSG.sizeUnknown(shownUv));
+        }
         if (overflow > 0) messages.push(MSG.tooManyExtra(overflow));
         if (messages.length) showError(messages.join(" "));
```
