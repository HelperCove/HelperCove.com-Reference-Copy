# photo-metadata-remover source diff (step3)
Only src/photo-metadata-remover.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/photo-metadata-remover.html
+++ after/src/photo-metadata-remover.html
@@ -702,4 +702,8 @@
           display = "0x" + hex.join("") + (total > lim ? " (" + total + " bytes)" : "");
         }
+        if (type === 1) {
+          raw = [];
+          for (var bi = 0; bi < Math.min(total, 8); bi++) raw.push(b[pos + bi]);
+        }
       } else {
         var vals = [], out = [], maxVals = Math.min(count, 8);
@@ -928,4 +932,30 @@
       }
       return -1;
+    }
+    // [SECURITY] Walks the entropy-coded data after SOS and lists APPn/COM segments hidden between scans.
+    /**
+     * Find the real EOI after a SOS header and list metadata segments met on the way.
+     * @param {Uint8Array} b - JPEG bytes.
+     * @param {number} from - first byte after the SOS header.
+     * @returns {Object} {eoi, meta:[[start,end],...]}; eoi is -1 when the walk is broken.
+     * EDGE: skips FF 00, FF 01, restart markers and fill bytes; a bad segment length gives eoi -1.
+     * WHY: progressive or hostile JPEGs can hide APPn/COM segments between scans.
+     */
+    function jpegScanMeta(b, from) {
+      var res = { eoi: -1, meta: [] };
+      var i = from;
+      while (i < b.length) {
+        if (b[i] !== 0xFF) { i += 1; continue; }
+        if (i + 1 >= b.length) return res;
+        var n = b[i + 1];
+        if (n === 0x00 || n === 0x01 || (n >= 0xD0 && n <= 0xD7)) { i += 2; continue; }
+        if (n === 0xFF) { i += 1; continue; }
+        if (n === 0xD9) { res.eoi = i + 2; return res; }
+        var l = readU16BE(b, i + 2);
+        if (!(l >= 2 && i + 2 + l <= b.length)) return res;
+        if ((n >= 0xE0 && n <= 0xEF) || n === 0xFE) res.meta.push([i, i + 2 + l]);
+        i += 2 + l;
+      }
+      return res;
     }
     /**
@@ -982,6 +1012,11 @@
           }
         } else if (marker === 0xDA) {
-          var eoi = findJpegEoi(b, pos + len);
+          var scan = jpegScanMeta(b, pos + len);
+          var eoi = scan.eoi;
           if (eoi < 0) return info;
+          if (scan.meta.length > 0) {
+            info.hasComment = true;
+            info.tags.push({ group: "JPEG", id: 0, name: "Metadata after image data", value: scan.meta.length + " APPn/COM segment(s) between scans", raw: null, type: 0 });
+          }
           info.sosHeaderPos = pos;
           info.eoiEnd = eoi;
@@ -1002,10 +1037,11 @@
      * @param {Uint8Array} b - original JPEG bytes.
      * @returns {Uint8Array|null} clean JPEG, or null when the structure is broken.
-     * EDGE: keeps every other marker and all bytes from SOS through EOI; null on a bad length.
+     * EDGE: keeps every other marker and all bytes from SOS through EOI, except APPn/COM segments
+     *        hidden between scans (dropped too); null on a bad length.
      * WHY: dropping APPn/COM removes EXIF, XMP, IPTC, ICC and comments without touching pixels.
      */
     function stripJpeg(b) {
       if (b.length < 4 || b[0] !== 0xFF || b[1] !== 0xD8) return null;
-      var out = [0xFF, 0xD8];
+      var ranges = [[0, 2]], total = 2;
       var pos = 2, segs = 0;
       while (pos + 2 <= b.length && segs < LIMITS.MAX_JPEG_SEGMENTS) {
@@ -1018,5 +1054,5 @@
         if (marker === 0xD9) return null;
         if (marker === 0x01 || marker === 0xD8 || (marker >= 0xD0 && marker <= 0xD7)) {
-          for (var s = ffPos; s < pos; s++) out.push(b[s]);
+          ranges.push([ffPos, pos]); total += pos - ffPos;
           continue;
         }
@@ -1024,11 +1060,21 @@
         if (len < 2 || pos + len > b.length) return null;
         if (marker === 0xDA) {
-          var eoi = findJpegEoi(b, pos + len);
-          if (eoi < 0) return null;
-          for (var k = ffPos; k < eoi; k++) out.push(b[k]);
-          return new Uint8Array(out);
+          var scan = jpegScanMeta(b, pos + len);
+          if (scan.eoi < 0) return null;
+          var cs = ffPos;
+          for (var m = 0; m < scan.meta.length; m++) {
+            if (scan.meta[m][0] > cs) { ranges.push([cs, scan.meta[m][0]]); total += scan.meta[m][0] - cs; }
+            cs = scan.meta[m][1];
+          }
+          ranges.push([cs, scan.eoi]); total += scan.eoi - cs;
+          var res = new Uint8Array(total), off = 0;
+          for (var r = 0; r < ranges.length; r++) {
+            res.set(b.subarray(ranges[r][0], ranges[r][1]), off);
+            off += ranges[r][1] - ranges[r][0];
+          }
+          return res;
         }
         if (!(marker >= 0xE0 && marker <= 0xEF) && marker !== 0xFE) {
-          for (var j = ffPos; j < pos + len; j++) out.push(b[j]);
+          ranges.push([ffPos, pos + len]); total += pos + len - ffPos;
         }
         pos += len;
@@ -1116,5 +1162,5 @@
           var value = "";
           if (c.type === "tEXt") {
-            value = capText(decodeBytes(b, Math.min(kEnd + 1, e), Math.max(0, e - kEnd - 1)));
+            value = capText(decodeBytes(b, Math.min(kEnd + 1, e), Math.min(Math.max(0, e - kEnd - 1), LIMITS.MAX_VALUE_CHARS + 1)));
           } else if (c.type === "zTXt") {
             value = "(compressed text)";
@@ -1126,5 +1172,5 @@
             var transEnd = findNul(b, Math.min(langEnd + 1, e), e);
             if (compFlag === 1) value = "(compressed text)";
-            else value = capText(decodeUtf8(b, Math.min(transEnd + 1, e), Math.max(0, e - transEnd - 1)));
+            else value = capText(decodeUtf8(b, Math.min(transEnd + 1, e), Math.min(Math.max(0, e - transEnd - 1), LIMITS.MAX_VALUE_CHARS * 4 + 4)));
           }
           info.tags.push({ group: "PNG text", id: 0, name: keyword || "(no keyword)", value: value, raw: value, type: 0 });
@@ -1188,5 +1234,6 @@
       var riffSize = readU32LE(b, 4);
       if (riffSize < 4) return res;
-      var end = Math.min(b.length, 8 + riffSize);
+      var end = 8 + riffSize;
+      if (end > b.length) return res;
       var pos = 12, guard = 0;
       while (pos + 8 <= end && guard < LIMITS.MAX_WEBP_CHUNKS) {
@@ -1196,10 +1243,12 @@
         if (size < 0 || size > 2147483647) return { ok: false, chunks: [] };
         var dataStart = pos + 8;
-        if (dataStart + size > b.length) return { ok: false, chunks: [] };
+        if (dataStart + size > end) return { ok: false, chunks: [] };
         var total = 8 + size + (size & 1);
-        if (dataStart + size + (size & 1) > b.length) return { ok: false, chunks: [] };
+        if (dataStart + size + (size & 1) > end) return { ok: false, chunks: [] };
         res.chunks.push({ fourcc: fourcc, start: pos, dataStart: dataStart, size: size, total: total });
         pos = dataStart + size + (size & 1);
       }
+      // [SECURITY] A walk stopped by the chunk cap or by leftover bytes is incomplete: fail closed.
+      if (pos !== end) return { ok: false, chunks: [] };
       res.ok = res.chunks.length > 0;
       return res;
@@ -1283,5 +1332,5 @@
         if (wc.chunks[i].fourcc === "EXIF" || wc.chunks[i].fourcc === "XMP ") { hasMeta = true; break; }
       }
-      if (!hasMeta) return b.slice(0);
+      if (!hasMeta && 8 + readU32LE(b, 4) === b.length) return b.slice(0);
       var parts = [], total = 0;
       for (var j = 0; j < wc.chunks.length; j++) {
@@ -1813,6 +1862,7 @@
           // Modern browsers apply EXIF orientation when decoding, so the decoded size is already upright for 5-8.
           // [ASSUME] Only when the decoded size still equals the raw SOF size do we apply the 5-8 transform ourselves.
+          // A square image cannot be told apart by size, so it is treated as already rotated by the browser.
           var raw = info.format === "jpeg" ? (info.orientation || 1) : 1;
-          var needsTransform = raw >= 5 && raw <= 8 && info.width > 0 && info.height > 0 && sw === info.width && sh === info.height;
+          var needsTransform = raw >= 5 && raw <= 8 && info.width > 0 && info.height > 0 && info.width !== info.height && sw === info.width && sh === info.height;
           var orient = needsTransform ? raw : 1;
           var swap = orient >= 5 && orient <= 8;
```
