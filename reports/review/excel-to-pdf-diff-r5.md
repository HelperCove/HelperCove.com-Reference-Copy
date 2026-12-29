# excel-to-pdf source diff (r5)
Only src/excel-to-pdf.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/excel-to-pdf.html
+++ after/src/excel-to-pdf.html
@@ -817,4 +817,5 @@
           if (dv.getUint16(q, true) === 1) return true;
           q += 4 + dv.getUint16(q + 2, true);
+          if (q > end) return true;
         }
         return false;
@@ -832,5 +833,10 @@
         // Local and central headers must describe the same stream: SheetJS reads the local method, so any disagreement is refused.
         if (dv.getUint16(local + 6, true) !== flags || dv.getUint16(local + 8, true) !== method) return 0;
-        if (!(flags & 8) && (dv.getUint32(local + 18, true) !== csize || dv.getUint32(local + 22, true) !== usize)) return 0;
+        // With a data descriptor the local sizes may be zero placeholders; any nonzero local size must still equal the central size.
+        const lc = dv.getUint32(local + 18, true);
+        const lu = dv.getUint32(local + 22, true);
+        if (flags & 8) {
+          if ((lc !== 0 && lc !== csize) || (lu !== 0 && lu !== usize)) return 0;
+        } else if (lc !== csize || lu !== usize) return 0;
         if (badExtra(local + 30 + dv.getUint16(local + 26, true), dv.getUint16(local + 28, true))) return 0;
         const start = local + 30 + dv.getUint16(local + 26, true) + dv.getUint16(local + 28, true);
```
