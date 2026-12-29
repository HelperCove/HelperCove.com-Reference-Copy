# gif-maker source diff (r1)
Only src/gif-maker.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/gif-maker.html
+++ after/src/gif-maker.html
@@ -1403,4 +1403,41 @@
 
     /**
+     * Read image width and height from the file header before any decode (PNG, GIF, WebP, JPEG).
+     * @param {File} file - accepted image file.
+     * @returns {Promise<{w:number,h:number}|null>} header size, or null when it cannot be read.
+     * EDGE: unreadable or unknown headers return null and the caller rejects the file.
+     * WHY: enforces MAX_SOURCE_PIXELS before the decoder allocates full-resolution memory.
+     */
+    function readHeaderSize(file) {
+      return file.slice(0, 1048576).arrayBuffer().then(function (buf) {
+        var b = new Uint8Array(buf), n = b.length, i;
+        function be32(o) { return ((b[o] << 24) >>> 0) + (b[o + 1] << 16) + (b[o + 2] << 8) + b[o + 3]; }
+        function le16(o) { return b[o] | (b[o + 1] << 8); }
+        function tag(o, s) { for (var k = 0; k < s.length; k++) { if (b[o + k] !== s.charCodeAt(k)) return false; } return true; }
+        if (n >= 24 && b[0] === 0x89 && tag(1, "PNG")) return { w: be32(16), h: be32(20) };
+        if (n >= 10 && tag(0, "GIF8")) return { w: le16(6), h: le16(8) };
+        if (n >= 30 && tag(0, "RIFF") && tag(8, "WEBP")) {
+          if (tag(12, "VP8X")) return { w: 1 + (b[24] | (b[25] << 8) | (b[26] << 16)), h: 1 + (b[27] | (b[28] << 8) | (b[29] << 16)) };
+          if (tag(12, "VP8L")) return { w: 1 + (le16(21) & 0x3fff), h: 1 + (((b[22] >> 6) | (b[23] << 2) | (b[24] << 10)) & 0x3fff) };
+          if (tag(12, "VP8 ")) return { w: le16(26) & 0x3fff, h: le16(28) & 0x3fff };
+          return null;
+        }
+        if (n >= 4 && b[0] === 0xff && b[1] === 0xd8) {
+          i = 2;
+          while (i + 9 < n) {
+            if (b[i] !== 0xff) { i++; continue; }
+            var m = b[i + 1];
+            if (m === 0xff) { i++; continue; }
+            if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
+              return { w: (b[i + 7] << 8) | b[i + 8], h: (b[i + 5] << 8) | b[i + 6] };
+            }
+            i += 2 + ((b[i + 2] << 8) | b[i + 3]);
+          }
+        }
+        return null;
+      });
+    }
+
+    /**
      * Add chosen or dropped files as frames (one by one, in order), then re-render and re-encode.
      * @param {FileList|Array<File>} fileList - files to add.
@@ -1428,5 +1465,16 @@
             return;
           }
-          return decodeImage(file).then(function (decoded) {
+          return readHeaderSize(file).catch(function () { return null; }).then(function (hs) {
+            if (!hs || !hs.w || !hs.h) {
+              errors.push(fillMsg(MSG.errBadImage, { name: file.name }));
+              return null;
+            }
+            if (hs.w * hs.h > MAX_SOURCE_PIXELS) {
+              errors.push(fillMsg(MSG.errTooBig, { name: file.name }));
+              return null;
+            }
+            return decodeImage(file);
+          }).then(function (decoded) {
+            if (!decoded) return;
             if (!decoded.width || !decoded.height) {
               decoded.close();
```
