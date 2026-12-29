# zip-unzip source diff (step3)
Only src/zip-unzip.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/zip-unzip.html
+++ after/src/zip-unzip.html
@@ -3066,5 +3066,6 @@
       MAX_TOTAL_BYTES: 2 * 1024 * 1024 * 1024,   // 2 GB total uncompressed (bytes)
       MAX_SINGLE_BYTES: 500 * 1024 * 1024,       // 500 MB single file (bytes)
-      MAX_ENTRIES: 20000,                        // entry-count cap (rows)
+      MAX_ARCHIVE_BYTES: 2 * 1024 * 1024 * 1024, // 2 GB chosen .zip file read into memory (bytes)
+      MAX_ENTRIES: 20000,                       // entry-count cap (rows)
       MAX_RATIO: 200,                            // single-entry compression ratio cap, applies over 10 MB
       MAX_TOTAL_RATIO: 100,                      // archive-wide ratio cap, applies over 50 MB
@@ -3084,4 +3085,5 @@
       ENCRYPTED: "Password-protected ZIP files are not supported yet.",
       TOO_MANY_ENTRIES: "This ZIP has more than 20,000 entries. That is over the safety limit.",
+      TOO_LARGE_ARCHIVE: "This ZIP file is larger than 2 GB. That is over the safety limit.",
       TOO_LARGE_TOTAL: "The files inside this ZIP are larger than 2 GB uncompressed. That is over the safety limit.",
       TOO_LARGE_SINGLE: "A file inside this ZIP is larger than 500 MB. That is over the safety limit.",
@@ -3285,20 +3287,27 @@
      */
     function listZipFallback(b) {
-      var raw;
+      var infos = [];
+      var tooMany = false;
       try {
-        raw = fflate.unzipSync(b, { filter: function () { return false; } });
+        // The filter only records headers (name, sizes) and returns false, so nothing is inflated.
+        fflate.unzipSync(b, {
+          filter: function (f) {
+            if (infos.length >= LIMITS.MAX_ENTRIES) { tooMany = true; return false; }
+            infos.push({ name: f.name, size: f.originalSize, compressedSize: f.size });
+            return false;
+          }
+        });
       } catch (e) {
         throw new ZipError(MSG.NOT_ZIP, "CORRUPT");
       }
+      if (tooMany) throw new ZipError(MSG.TOO_MANY_ENTRIES, "TOO_MANY_ENTRIES");
       var entries = [];
       var used = new Set();
-      var names = Object.keys(raw);
-      if (names.length > LIMITS.MAX_ENTRIES) throw new ZipError(MSG.TOO_MANY_ENTRIES, "TOO_MANY_ENTRIES");
-      for (var i = 0; i < names.length; i++) {
-        var originalName = names[i];
+      for (var i = 0; i < infos.length; i++) {
+        var originalName = infos[i].name;
         var san = sanitizeEntryPath(originalName);
         var path = san.path ? uniquePath(san.path, used) : "";
         entries.push({
-          originalName: originalName, path: path, name: path || originalName, size: raw[originalName].length, compressedSize: 0,
+          originalName: originalName, path: path, name: path || originalName, size: infos[i].size, compressedSize: infos[i].compressedSize,
           isDir: san.isDir, encrypted: false, method: 0, changed: san.changed, suspicious: san.suspicious, skipped: !path && !san.isDir
         });
@@ -3413,5 +3422,5 @@
       if (!list.length) throw new ZipError(MSG.NO_FILES, "NO_FILES");
       if (list.length > limits.MAX_ENTRIES) throw new ZipError(MSG.TOO_MANY_ENTRIES, "TOO_MANY_ENTRIES");
-      var obj = {};
+      var obj = Object.create(null); // no prototype: a file named __proto__ stays an ordinary key
       var used = new Set();
       var total = 0;
@@ -3653,4 +3662,9 @@
       if (!isZipName(file.name)) {
         showError(file.name + ": " + MSG.UNSUPPORTED_FORMAT);
+        return false;
+      }
+      if (file.size > LIMITS.MAX_ARCHIVE_BYTES) {
+        showError(MSG.TOO_LARGE_ARCHIVE);
+        setZipStatus(MSG.BLOCKED_STATUS);
         return false;
       }
```
