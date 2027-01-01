# office-metadata-cleaner source diff (r2)
Only src/office-metadata-cleaner.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/office-metadata-cleaner.html
+++ after/src/office-metadata-cleaner.html
@@ -3345,4 +3345,5 @@
      *       a directory that does not hold exactly that many entries, stored entries whose two sizes differ,
      *       local headers that are missing or disagree on method, and entry data ranges that overlap.
+     *       Any ZIP64 locator before the end record is rejected: fflate would follow it to an alternate directory (S2-2).
      * WHY: fflate trusts the directory; spec rejects encrypted ZIPs; shared or mis-sized payloads would beat the
      *      unpack budget (findings S2-1, S2-2). No decryption is attempted.
@@ -3357,4 +3358,5 @@
       }
       if (eocd < 0) return true;
+      if (eocd >= 20 && dv.getUint32(eocd - 20, true) === 0x07064b50) return true;
       var count = dv.getUint16(eocd + 10, true);
       if (dv.getUint16(eocd + 8, true) !== count) return true;
```
