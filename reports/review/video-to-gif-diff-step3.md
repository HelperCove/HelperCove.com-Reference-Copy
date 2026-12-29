# video-to-gif source diff (step3)
Only src/video-to-gif.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/video-to-gif.html
+++ after/src/video-to-gif.html
@@ -306,5 +306,9 @@
       MAX_PALETTE_SAMPLES: 12,
       SEEK_TIMEOUT_MS: 8000,
-      MAX_URLS: 4
+      MAX_URLS: 4,
+      // [LIMIT] Input and output caps: source file bytes, decoded source pixels (8K UHD), GIF output bytes.
+      MAX_FILE_BYTES: 2147483648,
+      MAX_SOURCE_PIXELS: 33177600,
+      MAX_OUTPUT_BYTES: 268435456
     };
     var FRAME_RATES = [8, 10, 12, 15];
@@ -325,4 +329,7 @@
       badLength: "Could not read this video's length.",
       badSize: "Could not read this video's dimensions.",
+      fileTooLarge: "This video file is larger than 2 GB. Choose a smaller file or trim it first.",
+      sourceTooLarge: "This video is larger than 8K (33 million pixels per frame). Choose a smaller video.",
+      outputTooLarge: "The GIF would be larger than 256 MB. Reduce width, fps, or trim length.",
       badCodec: "This browser can't decode this video's codec. Try MP4 (H.264) or WebM.",
       planIdle: "Load a video to see the output plan.",
@@ -1140,4 +1147,18 @@
       }
 
+      var chunks = [];
+      var total = 0;
+      /**
+       * Store one finished chunk as bytes and enforce the output byte cap.
+       * @param {number[]} part - bytes of the header or one frame.
+       * @returns {void}
+       * EDGE: over MAX_OUTPUT_BYTES throws MSG.outputTooLarge.
+       * WHY: bounded typed chunks avoid one huge number array.
+       */
+      function flush(part) {
+        total += part.length;
+        if (total > LIMITS.MAX_OUTPUT_BYTES) throw new Error(MSG.outputTooLarge);
+        chunks.push(new Uint8Array(part));
+      }
       var out = [];
       pushString(out, "GIF89a");
@@ -1150,4 +1171,5 @@
         pushBytes(out, loopExtensionBytes(loop));
       }
+      flush(out);
 
       frames.forEach(function (frame, index) {
@@ -1157,4 +1179,5 @@
         }
         var delayCs = clamp(Math.round((Number(frame.delayMs) || 80) / 10), LIMITS.MIN_DELAY_CS, LIMITS.MAX_DELAY_CS);
+        out = [];
         out.push(0x21, 0xF9, 0x04, 0x04);
         writeU16(out, delayCs);
@@ -1168,8 +1191,15 @@
         out.push(8);
         pushBytes(out, lzwEncode(indices, 8));
+        flush(out);
       });
 
-      out.push(0x3B);
-      return new Uint8Array(out);
+      flush([0x3B]);
+      var result = new Uint8Array(total);
+      var offset = 0;
+      for (var k = 0; k < chunks.length; k++) {
+        result.set(chunks[k], offset);
+        offset += chunks[k].length;
+      }
+      return result;
     }
     /* ===== ZONE 3 END ===== */
@@ -1351,4 +1381,8 @@
         return;
       }
+      if (Number(file.size) > LIMITS.MAX_FILE_BYTES) {
+        setStatus(MSG.fileTooLarge, "err");
+        return;
+      }
       clearMedia();
       clearResult();
@@ -1386,4 +1420,8 @@
       if (!srcW || !srcH) {
         failLoad(MSG.badSize);
+        return;
+      }
+      if (srcW * srcH > LIMITS.MAX_SOURCE_PIXELS) {
+        failLoad(MSG.sourceTooLarge);
         return;
       }
```
