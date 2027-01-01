# office-metadata-cleaner source diff (r1)
Only src/office-metadata-cleaner.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/office-metadata-cleaner.html
+++ after/src/office-metadata-cleaner.html
@@ -3115,8 +3115,8 @@
      */
     function decodeEntities(s) {
-      var out = s.replace(/&#x([0-9a-fA-F]{1,6});/g, function (_m, h) { return fromCodePointSafe(parseInt(h, 16)); });
-      out = out.replace(/&#([0-9]{1,7});/g, function (_m, d) { return fromCodePointSafe(parseInt(d, 10)); });
-      out = out.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&apos;/g, "'");
-      return out.replace(/&amp;/g, "&");
+      var named = { lt: "<", gt: ">", quot: "\"", apos: "'", amp: "&" };
+      return s.replace(/&(?:#x([0-9a-fA-F]{1,6})|#([0-9]{1,7})|(lt|gt|quot|apos|amp));/g, function (_m, h, d, n) {
+        return h !== undefined ? fromCodePointSafe(parseInt(h, 16)) : d !== undefined ? fromCodePointSafe(parseInt(d, 10)) : named[n];
+      });
     }
 
@@ -3154,8 +3154,15 @@
       if (typeof xml !== "string" || typeof local !== "string" || !local) return "";
       var tag = "(?:[A-Za-z_][\\w.-]*:)?" + local;
-      var re = new RegExp("<" + tag + "(?=[\\s/>])[^>]*>([\\s\\S]*?)<\\/" + tag + "\\s*>");
-      var m = xml.match(re);
-      if (!m) return "";
-      return xmlTextParts(m[1], true).trim();
+      var open = new RegExp("<" + tag + "(?=[\\s/>])(?:\"[^\"]*\"|'[^']*'|[^>\"'])*>").exec(xml);
+      if (!open) return "";
+      if (open[0].charAt(open[0].length - 2) === "/") return "";
+      var start = open.index + open[0].length;
+      var scan = new RegExp("<!\\[CDATA\\[[\\s\\S]*?\\]\\]>|<\\/" + tag + "\\s*>", "g");
+      scan.lastIndex = start;
+      var m;
+      while ((m = scan.exec(xml)) !== null) {
+        if (m[0].charAt(1) !== "!") return xmlTextParts(xml.slice(start, m.index), true).trim();
+      }
+      return "";
     }
 
@@ -3332,12 +3339,15 @@
     // [SECURITY] untrusted ZIP bytes are read only through fflate.unzipSync in a try/catch by the caller.
     /**
-     * True when any ZIP entry is marked encrypted in its central or local header.
+     * True when the ZIP directory is unsafe to unpack: encrypted, inconsistent or overlapping entries.
      * @param {Uint8Array} b - the whole ZIP file.
-     * @returns {boolean} true when general-purpose flag bit 0 (encrypted) or bit 6 (strong encryption) is set.
-     * EDGE: bounds are checked on every read; a damaged directory returns false and fflate then reports the error.
-     * WHY: spec rejects encrypted ZIPs; fflate does not check the flag (finding S2-2). No decryption is attempted.
-     */
-    function zipHasEncryption(b) {
-      if (!(b instanceof Uint8Array) || b.length < 22) return false;
+     * @returns {boolean} true when any check below fails; false when the directory is clean.
+     * EDGE: rejects flag bit 0 or 6 (encryption) in central or local headers, unequal end-record entry counts,
+     *       a directory that does not hold exactly that many entries, stored entries whose two sizes differ,
+     *       local headers that are missing or disagree on method, and entry data ranges that overlap.
+     * WHY: fflate trusts the directory; spec rejects encrypted ZIPs; shared or mis-sized payloads would beat the
+     *      unpack budget (findings S2-1, S2-2). No decryption is attempted.
+     */
+    function zipIsUnsafe(b) {
+      if (!(b instanceof Uint8Array) || b.length < 22) return true;
       var dv = new DataView(b.buffer, b.byteOffset, b.byteLength);
       var eocd = -1;
@@ -3346,13 +3356,31 @@
         if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
       }
-      if (eocd < 0) return false;
+      if (eocd < 0) return true;
       var count = dv.getUint16(eocd + 10, true);
+      if (dv.getUint16(eocd + 8, true) !== count) return true;
       var p = dv.getUint32(eocd + 16, true);
+      var ranges = [];
       for (i = 0; i < count; i++) {
-        if (p + 46 > b.length || dv.getUint32(p, true) !== 0x02014b50) return false;
+        if (p + 46 > eocd || dv.getUint32(p, true) !== 0x02014b50) return true;
         if (dv.getUint16(p + 8, true) & 0x41) return true;
+        var method = dv.getUint16(p + 10, true);
+        var csize = dv.getUint32(p + 20, true);
+        var usize = dv.getUint32(p + 24, true);
         var lo = dv.getUint32(p + 42, true);
-        if (lo + 30 <= b.length && dv.getUint32(lo, true) === 0x04034b50 && (dv.getUint16(lo + 6, true) & 0x41)) return true;
+        if (csize === 0xffffffff || usize === 0xffffffff || lo === 0xffffffff) return true;
+        if (method === 0 && csize !== usize) return true;
+        if (lo + 30 > b.length || dv.getUint32(lo, true) !== 0x04034b50) return true;
+        if (dv.getUint16(lo + 6, true) & 0x41) return true;
+        if (dv.getUint16(lo + 8, true) !== method) return true;
+        var end = lo + 30 + dv.getUint16(lo + 26, true) + dv.getUint16(lo + 28, true) + csize;
+        if (end > b.length) return true;
+        ranges.push([lo, end]);
         p += 46 + dv.getUint16(p + 28, true) + dv.getUint16(p + 30, true) + dv.getUint16(p + 32, true);
+        if (p > eocd) return true;
+      }
+      if (p !== dv.getUint32(eocd + 16, true) + dv.getUint32(eocd + 12, true)) return true;
+      ranges.sort(function (x, y) { return x[0] - y[0]; });
+      for (i = 1; i < ranges.length; i++) {
+        if (ranges[i][0] < ranges[i - 1][1]) return true;
       }
       return false;
@@ -3371,9 +3399,9 @@
       var seen = Object.create(null);
       var total = 0;
-      if (zipHasEncryption(zipBytes)) throw new Error("encrypted entry");
+      if (zipIsUnsafe(zipBytes)) throw new Error("unsafe zip directory");
       var files = fflate.unzipSync(zipBytes, {
         filter: function (info) {
           if (seen[info.name]) throw new Error("duplicate entry");
-          total += isNum(info.originalSize) ? info.originalSize : Infinity;
+          total += isNum(info.originalSize) && isNum(info.size) ? Math.max(info.originalSize, info.size) : Infinity;
           if (order.length >= LIMITS.MAX_ENTRIES || total > LIMITS.MAX_UNPACKED_BYTES) throw new Error(ERR_UNPACK_BUDGET);
           seen[info.name] = true;
```
