# excel-to-pdf source diff (r1)
Only src/excel-to-pdf.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/excel-to-pdf.html
+++ after/src/excel-to-pdf.html
@@ -748,6 +748,6 @@
      * Add up the unpacked sizes a zip file declares in its central directory, without inflating anything.
      * @param {Uint8Array} bytes - whole .xlsx file.
-     * @returns {number} declared unpacked bytes in total, Infinity when the sizes or entry count are over the caps or use zip64, or -1 when no zip directory is found.
-     * EDGE: a truncated or non-zip file returns -1 so the XLSX reader reports it as unreadable.
+     * @returns {number} declared unpacked bytes in total, Infinity when the sizes or entry count are over the caps or use zip64, or -1 when no valid zip directory is found (missing, empty, or its entry count, size and start disagree).
+     * EDGE: a truncated, malformed or non-zip file returns -1 and the caller refuses it as unreadable (fail closed), so SheetJS never sees it.
      * WHY: SheetJS inflates every sheet before the row and column caps apply, so a small zip bomb is refused here first.
      */
@@ -764,10 +764,17 @@
       if (eocd < 0) return -1;
       const count = dv.getUint16(eocd + 10, true);
-      let pos = dv.getUint32(eocd + 16, true);
-      if (count === 0xffff || pos === 0xffffffff) return Infinity;
+      const dirSize = dv.getUint32(eocd + 12, true);
+      const dirStart = dv.getUint32(eocd + 16, true);
+      if (count === 0xffff || dirSize === 0xffffffff || dirStart === 0xffffffff) return Infinity;
       if (count > MAX_ZIP_ENTRIES) return Infinity;
+      // Fail closed: the directory must hold at least one entry and its stated size, start and count must agree.
+      if (count === 0 || dirSize === 0 || dirStart + dirSize > eocd) return -1;
+      const dirEnd = dirStart + dirSize;
+      let pos = dirStart;
       let total = 0;
-      for (let k = 0; k < count; k++) {
-        if (pos + 46 > len || dv.getUint32(pos, true) !== 0x02014b50) return -1;
+      let seen = 0;
+      while (pos < dirEnd) {
+        if (++seen > MAX_ZIP_ENTRIES) return Infinity;
+        if (pos + 46 > dirEnd || dv.getUint32(pos, true) !== 0x02014b50) return -1;
         const usize = dv.getUint32(pos + 24, true);
         if (usize === 0xffffffff) return Infinity;
@@ -776,4 +783,5 @@
         pos += 46 + dv.getUint16(pos + 28, true) + dv.getUint16(pos + 30, true) + dv.getUint16(pos + 32, true);
       }
+      if (pos !== dirEnd || seen !== count) return -1;
       return total;
     }
@@ -1626,4 +1634,5 @@
           const declared = declaredZipSize(new Uint8Array(buf));
           if (declared === Infinity) throw new Error(MSG.file.xlsxTooLarge);
+          if (declared < 0) throw new Error(MSG.file.xlsxBad);
           let wb;
           try { wb = XLSX.read(new Uint8Array(buf), { type: "array", cellFormula: false, cellHTML: false, cellStyles: false }); }
```
