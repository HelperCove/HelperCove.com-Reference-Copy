# excel-to-pdf source diff (r4)
Only src/excel-to-pdf.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/excel-to-pdf.html
+++ after/src/excel-to-pdf.html
@@ -794,4 +794,5 @@
      * WHY: declaredZipSize trusts the central directory; a 1-byte declaration over a larger deflate stream passed it.
      * EDGE: each local header must match its central entry (flags, method, and sizes unless a data descriptor is flagged), so SheetJS inflates the same stream that was counted.
+     * EDGE: any ZIP64 extra field in a local or central header is refused, because the vendor reader lets it override the fixed sizes.
      */
     // [SECURITY] untrusted deflate data is only counted here, never parsed or run; any mismatch refuses the file.
@@ -808,5 +809,18 @@
       const dirEnd = pos + dv.getUint32(eocd + 12, true);
       let grand = 0;
+      // ZIP64 extra (id 0x0001) overrides the fixed sizes in the vendor reader; refuse it, and any extra block that overruns its span.
+      const badExtra = (off, len) => {
+        const end = off + len;
+        if (end > bytes.length) return true;
+        for (let q = off; q < end;) {
+          if (q + 4 > end) return true;
+          if (dv.getUint16(q, true) === 1) return true;
+          q += 4 + dv.getUint16(q + 2, true);
+        }
+        return false;
+      };
       while (pos < dirEnd) {
+        const cExtra = pos + 46 + dv.getUint16(pos + 28, true);
+        if (badExtra(cExtra, dv.getUint16(pos + 30, true))) return 0;
         const flags = dv.getUint16(pos + 8, true);
         const method = dv.getUint16(pos + 10, true);
@@ -819,4 +833,5 @@
         if (dv.getUint16(local + 6, true) !== flags || dv.getUint16(local + 8, true) !== method) return 0;
         if (!(flags & 8) && (dv.getUint32(local + 18, true) !== csize || dv.getUint32(local + 22, true) !== usize)) return 0;
+        if (badExtra(local + 30 + dv.getUint16(local + 26, true), dv.getUint16(local + 28, true))) return 0;
         const start = local + 30 + dv.getUint16(local + 26, true) + dv.getUint16(local + 28, true);
         if (start + csize > bytes.length) return 0;
```
