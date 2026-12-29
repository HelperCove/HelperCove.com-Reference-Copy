# favicon-generator source diff (step3)
Only src/favicon-generator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/favicon-generator.html
+++ after/src/favicon-generator.html
@@ -313,5 +313,6 @@
     const MAX_LETTERS = 2;                             // chars, letter tile [LIMIT]
     const MAX_ZIP_BYTES = 16 * 1024 * 1024;            // bytes, refuse to build a ZIP over 16 MB [LIMIT]
-    const ZIP_NAME = "helpercove-favicons.zip";        // fixed ZIP download name
+    const MAX_ZIP_NAME_BYTES = 200;                    // bytes, longest file name inside the ZIP [LIMIT]
+    const ZIP_NAME = "helpercove-favicons.zip";       // fixed ZIP download name
     const ZIP_FOLDER = "favicons";                     // folder inside the ZIP
     const MASKABLE_FILE = "android-chrome-maskable-512x512.png"; // maskable icon file name
@@ -750,5 +751,5 @@
         }
         const nameBytes = utf8Bytes(e.name);
-        if (nameBytes.length > 200) return { ok: false, error: "ZIP file name is too long." };
+        if (nameBytes.length > MAX_ZIP_NAME_BYTES) return { ok: false, error: "ZIP file name is too long." };
         files.push({ nameBytes: nameBytes, bytes: e.bytes, crc: crc32(e.bytes), offset: 0 });
         localTotal += 30 + nameBytes.length + e.bytes.length;
```
