# heic-to-jpg source diff (r2)
Only src/heic-to-jpg.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/heic-to-jpg.html
+++ after/src/heic-to-jpg.html
@@ -555,12 +555,22 @@
           }
           // Metadata-only size check: read the width/height of every "ispe" box before any pixel is decoded.
+          // Fails closed: a file with no well-formed ispe box (size 20, non-zero width and height) is rejected before decode.
           var meta = new DataView(buffer);
+          var ispeSeen = 0;
           for (var q = 4; q + 16 <= meta.byteLength; q++) {
             if (meta.getUint8(q) === 0x69 && meta.getUint8(q + 1) === 0x73 && meta.getUint8(q + 2) === 0x70 && meta.getUint8(q + 3) === 0x65) {
-              if (meta.getUint32(q + 8) * meta.getUint32(q + 12) > MAX_PIXELS) {
+              var ispeW = meta.getUint32(q + 8);
+              var ispeH = meta.getUint32(q + 12);
+              if (meta.getUint32(q - 4) !== 20 || ispeW < 1 || ispeH < 1) continue; // not a real ispe box (random bytes)
+              ispeSeen++;
+              if (ispeW * ispeH > MAX_PIXELS) {
                 resolve({ ok: false, error: MSG.tooManyPixels });
                 return;
               }
             }
+          }
+          if (!ispeSeen) {
+            resolve({ ok: false, error: MSG.decodeError });
+            return;
           }
           var decoder = new window.libheif.HeifDecoder();
```
