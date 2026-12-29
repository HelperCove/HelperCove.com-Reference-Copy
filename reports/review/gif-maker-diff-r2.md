# gif-maker source diff (r2)
Only src/gif-maker.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/gif-maker.html
+++ after/src/gif-maker.html
@@ -1409,6 +1409,6 @@
      * WHY: enforces MAX_SOURCE_PIXELS before the decoder allocates full-resolution memory.
      */
-    function readHeaderSize(file) {
-      return file.slice(0, 1048576).arrayBuffer().then(function (buf) {
+    function readHeaderSize(file, full) {
+      return (full ? file : file.slice(0, 1048576)).arrayBuffer().then(function (buf) {
         var b = new Uint8Array(buf), n = b.length, i;
         function be32(o) { return ((b[o] << 24) >>> 0) + (b[o + 1] << 16) + (b[o + 2] << 8) + b[o + 3]; }
@@ -1416,5 +1416,33 @@
         function tag(o, s) { for (var k = 0; k < s.length; k++) { if (b[o + k] !== s.charCodeAt(k)) return false; } return true; }
         if (n >= 24 && b[0] === 0x89 && tag(1, "PNG")) return { w: be32(16), h: be32(20) };
-        if (n >= 10 && tag(0, "GIF8")) return { w: le16(6), h: le16(8) };
+        if (n >= 13 && tag(0, "GIF8")) {
+          /* Walk the GIF blocks and take the largest of the screen and every frame descriptor. */
+          var gw = le16(6), gh = le16(8), p = 13, c, s, trunc = false;
+          if (b[10] & 0x80) p += 3 * (1 << ((b[10] & 7) + 1));
+          var skipSub = function () {
+            while (true) {
+              if (p >= n) { trunc = true; return; }
+              s = b[p++];
+              if (s === 0) return;
+              p += s;
+            }
+          };
+          while (!trunc) {
+            if (p >= n) { trunc = true; break; }
+            c = b[p];
+            if (c === 0x3b) break;
+            if (c === 0x21) { p += 2; skipSub(); continue; }
+            if (c !== 0x2c) return null;
+            if (p + 10 > n) { trunc = true; break; }
+            gw = Math.max(gw, le16(p + 5));
+            gh = Math.max(gh, le16(p + 7));
+            var fl = b[p + 9];
+            p += 10 + ((fl & 0x80) ? 3 * (1 << ((fl & 7) + 1)) : 0) + 1;
+            skipSub();
+          }
+          if (trunc && p > n) trunc = true;
+          if (trunc && !full && file.size > n) return readHeaderSize(file, true);
+          return trunc ? null : { w: gw, h: gh };
+        }
         if (n >= 30 && tag(0, "RIFF") && tag(8, "WEBP")) {
           if (tag(12, "VP8X")) return { w: 1 + (b[24] | (b[25] << 8) | (b[26] << 16)), h: 1 + (b[27] | (b[28] << 8) | (b[29] << 16)) };
```
