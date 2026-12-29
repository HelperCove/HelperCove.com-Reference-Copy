# excel-to-pdf source diff (r2)
Only src/excel-to-pdf.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/excel-to-pdf.html
+++ after/src/excel-to-pdf.html
@@ -787,4 +787,58 @@
     }
 
+    /**
+     * Inflate every entry of an already-validated zip and count the real output bytes, so declared sizes cannot lie.
+     * @param {Uint8Array} bytes - whole .xlsx file that declaredZipSize accepted.
+     * @returns {Promise<number>} 1 when every entry inflates to exactly its declared size within the cap, 0 when it is larger, smaller or unreadable, -1 when this browser cannot inflate safely.
+     * EDGE: output is counted and thrown away chunk by chunk, so memory stays small; the read is cancelled the moment an entry passes its declared size or the total passes MAX_XLSX_UNPACKED.
+     * WHY: declaredZipSize trusts the central directory; a 1-byte declaration over a larger deflate stream passed it.
+     */
+    // [SECURITY] untrusted deflate data is only counted here, never parsed or run; any mismatch refuses the file.
+    // [LIMIT] MAX_XLSX_UNPACKED actual bytes in total, and each entry's own declared size.
+    async function verifyZipInflate(bytes) {
+      if (typeof DecompressionStream !== "function") return -1;
+      const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.length);
+      let eocd = -1;
+      for (let p = bytes.length - 22; p >= 0 && p >= bytes.length - 22 - 65535; p--) {
+        if (dv.getUint32(p, true) === 0x06054b50) { eocd = p; break; }
+      }
+      if (eocd < 0) return 0;
+      let pos = dv.getUint32(eocd + 16, true);
+      const dirEnd = pos + dv.getUint32(eocd + 12, true);
+      let grand = 0;
+      while (pos < dirEnd) {
+        const flags = dv.getUint16(pos + 8, true);
+        const method = dv.getUint16(pos + 10, true);
+        const csize = dv.getUint32(pos + 20, true);
+        const usize = dv.getUint32(pos + 24, true);
+        const local = dv.getUint32(pos + 42, true);
+        pos += 46 + dv.getUint16(pos + 28, true) + dv.getUint16(pos + 30, true) + dv.getUint16(pos + 32, true);
+        if ((flags & 1) || local + 30 > bytes.length || dv.getUint32(local, true) !== 0x04034b50) return 0;
+        const start = local + 30 + dv.getUint16(local + 26, true) + dv.getUint16(local + 28, true);
+        if (start + csize > bytes.length) return 0;
+        if (method === 0) {
+          if (csize !== usize) return 0;
+          grand += usize;
+        } else if (method === 8) {
+          const reader = new Blob([bytes.subarray(start, start + csize)]).stream().pipeThrough(new DecompressionStream("deflate-raw")).getReader();
+          let n = 0;
+          try {
+            for (;;) {
+              const r = await reader.read();
+              if (r.done) break;
+              n += r.value.length;
+              if (n > usize || grand + n > MAX_XLSX_UNPACKED) { reader.cancel().catch(() => {}); return 0; }
+            }
+          } catch (err) { return 0; }
+          if (n !== usize) return 0;
+          grand += n;
+        } else {
+          return 0;
+        }
+        if (grand > MAX_XLSX_UNPACKED) return 0;
+      }
+      return 1;
+    }
+
     // [SEC:delimiter]
     /**
@@ -1635,4 +1689,6 @@
           if (declared === Infinity) throw new Error(MSG.file.xlsxTooLarge);
           if (declared < 0) throw new Error(MSG.file.xlsxBad);
+          const actual = await verifyZipInflate(new Uint8Array(buf));
+          if (actual !== 1) throw new Error(MSG.file.xlsxBad);
           let wb;
           try { wb = XLSX.read(new Uint8Array(buf), { type: "array", cellFormula: false, cellHTML: false, cellStyles: false }); }
```
