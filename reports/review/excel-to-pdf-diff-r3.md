# excel-to-pdf source diff (r3)
Only src/excel-to-pdf.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/excel-to-pdf.html
+++ after/src/excel-to-pdf.html
@@ -793,4 +793,5 @@
      * EDGE: output is counted and thrown away chunk by chunk, so memory stays small; the read is cancelled the moment an entry passes its declared size or the total passes MAX_XLSX_UNPACKED.
      * WHY: declaredZipSize trusts the central directory; a 1-byte declaration over a larger deflate stream passed it.
+     * EDGE: each local header must match its central entry (flags, method, and sizes unless a data descriptor is flagged), so SheetJS inflates the same stream that was counted.
      */
     // [SECURITY] untrusted deflate data is only counted here, never parsed or run; any mismatch refuses the file.
@@ -815,4 +816,7 @@
         pos += 46 + dv.getUint16(pos + 28, true) + dv.getUint16(pos + 30, true) + dv.getUint16(pos + 32, true);
         if ((flags & 1) || local + 30 > bytes.length || dv.getUint32(local, true) !== 0x04034b50) return 0;
+        // Local and central headers must describe the same stream: SheetJS reads the local method, so any disagreement is refused.
+        if (dv.getUint16(local + 6, true) !== flags || dv.getUint16(local + 8, true) !== method) return 0;
+        if (!(flags & 8) && (dv.getUint32(local + 18, true) !== csize || dv.getUint32(local + 22, true) !== usize)) return 0;
         const start = local + 30 + dv.getUint16(local + 26, true) + dv.getUint16(local + 28, true);
         if (start + csize > bytes.length) return 0;
```
