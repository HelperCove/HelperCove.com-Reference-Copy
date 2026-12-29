# collage-maker source diff (r1)
Only src/collage-maker.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/collage-maker.html
+++ after/src/collage-maker.html
@@ -963,5 +963,46 @@
     // [SEC:file-load]
     // [SECURITY] Untrusted files from the picker or drop: type check, 50 MB cap, decode failure skip; names and messages go to the page with textContent only.
-    // [DECISION] 50 MB per-file cap is new in v2 (live had none); it limits file size only. Decoded memory is bounded by the 100 MP per-image and 400 MP total pixel limits, checked right after each decode (one decode at a time); rejected sources are closed.
+    // [DECISION] 50 MB per-file cap is new in v2 (live had none); it limits file size only. Pixel limits (100 MP per image, 400 MP total) are checked from the PNG/GIF/JPEG/WebP header before decoding; formats the header reader cannot parse are checked right after decode, so decode-time memory is not guaranteed for those. One decode at a time; rejected sources are closed.
+    /**
+     * Read pixel count (width x height) from the first bytes of a file without decoding.
+     * @param {File} file - picked file.
+     * @returns {Promise<number>} pixel count, or 0 when the header is not recognised.
+     * EDGE: unknown or truncated headers return 0 and fall back to the post-decode check.
+     * WHY: rejects huge-dimension images before the browser allocates their pixels.
+     */
+    async function peekPixels(file) {
+      const buf = await file.slice(0, 262144).arrayBuffer();
+      const b = new Uint8Array(buf);
+      const dv = new DataView(buf);
+      const n = b.length;
+      if (n > 24 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4E && b[3] === 0x47) {
+        return dv.getUint32(16) * dv.getUint32(20);
+      }
+      if (n > 10 && b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46) {
+        return dv.getUint16(6, true) * dv.getUint16(8, true);
+      }
+      if (n > 4 && b[0] === 0xFF && b[1] === 0xD8) {
+        let p = 2;
+        while (p + 9 < n) {
+          if (b[p] !== 0xFF) { p++; continue; }
+          const m = b[p + 1];
+          if (m === 0xFF) { p++; continue; }
+          if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) {
+            return dv.getUint16(p + 5) * dv.getUint16(p + 7);
+          }
+          if (m === 0xD8 || m === 0x01 || (m >= 0xD0 && m <= 0xD7)) { p += 2; continue; }
+          p += 2 + dv.getUint16(p + 2);
+        }
+        return 0;
+      }
+      if (n > 30 && b[0] === 0x52 && b[1] === 0x49 && b[8] === 0x57 && b[9] === 0x45) {
+        const t = String.fromCharCode(b[12], b[13], b[14], b[15]);
+        if (t === "VP8X") return (1 + (b[24] | (b[25] << 8) | (b[26] << 16))) * (1 + (b[27] | (b[28] << 8) | (b[29] << 16)));
+        if (t === "VP8L") { const v = dv.getUint32(21, true); return ((v & 0x3FFF) + 1) * (((v >> 14) & 0x3FFF) + 1); }
+        if (t === "VP8 ") return (dv.getUint16(26, true) & 0x3FFF) * (dv.getUint16(28, true) & 0x3FFF);
+      }
+      return 0;
+    }
+
     /**
      * Add picked or dropped files to the image list and refresh the view.
@@ -1008,4 +1049,13 @@
           if (file.size > LIMITS.FILE_BYTES_MAX) {
             tooBig.push(label);
+            continue;
+          }
+          let headPx = 0;
+          try { headPx = await peekPixels(file); } catch (error) { headPx = 0; }
+          let headLoaded = 0;
+          for (let h = 0; h < state.items.length; h++) headLoaded += state.items[h].width * state.items[h].height;
+          if (token !== state.token) return;
+          if (headPx > LIMITS.SOURCE_PIXELS_MAX || (headPx && headLoaded + headPx > LIMITS.DECODED_PIXELS_TOTAL_MAX)) {
+            tooManyPx.push(label);
             continue;
           }
```
