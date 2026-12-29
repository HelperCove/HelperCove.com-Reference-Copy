# split-pdf source diff (step3)
Only src/split-pdf.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/split-pdf.html
+++ after/src/split-pdf.html
@@ -281,4 +281,7 @@
     const MAX_NAME_BASE = 80;                  // characters kept from the input file name
     const DASH_RE = /[\u2010-\u2015\u2212]/g; // unicode dashes turned into ASCII hyphen inside ranges
+    const MAX_RANGE_CHARS = 2000;              // longest range text that is parsed
+    const MAX_RANGE_WORK = 2000000;            // total page numbers a range text may expand to before it is refused
+    const MAX_EXPORT_BYTES = 256 * 1024 * 1024; // cumulative single-page PDF bytes allowed in one ZIP job
 
     // [SEC:messages]
@@ -309,4 +312,6 @@
       errRangePast: function (high, total) { return "Page " + high + " is past the end of this " + total + "-page PDF (use 1-" + total + ")."; },
       errRangeNone: "This PDF has no pages.",
+      errRangeLong: "That page range is too long. Use shorter ranges such as 1-3, 5.",
+      errExportBig: "The single-page PDFs for these pages would be too large to pack in one ZIP. Select fewer pages, or use Download Selected Pages.",
       stLoaded: function (name, pages) { return "Loaded " + name + " (" + pages + ")."; },
       stLoadedExtra: " This tool uses one PDF at a time, so only the first file was loaded.",
@@ -441,4 +446,5 @@
       const name = String((err && err.name) || "");
       const message = String((err && err.message) || err || "");
+      if (name === "ExportTooBigError") return MSG.errExportBig;
       if (/EncryptedPDFError/i.test(name) || /encrypt|password/i.test(name + " " + message)) return MSG.errPassword;
       if (/empty|0 bytes/i.test(message)) return MSG.errEmptyFile("That file");
@@ -453,5 +459,5 @@
      * @param {number} pageCount - total pages of the loaded PDF (>= 1).
      * @returns {{ok: boolean, pages: number[], error: string}} pages sorted ascending and unique; error text when ok is false.
-     * EDGE: unicode dashes, spaces around "-", empty text, zero, reversed ranges, numbers past the end, repeated pages.
+     * EDGE: unicode dashes, spaces around "-", empty text, zero, reversed ranges, numbers past the end, repeated pages; text over MAX_RANGE_CHARS or expanding past MAX_RANGE_WORK is refused.
      * WHY: copied from the live tool's calc.js so range rules stay the same.
      */
@@ -459,6 +465,7 @@
       const total = Math.floor(Number(pageCount));
       if (!isFinite(total) || total < 1) return { ok: false, pages: [], error: MSG.errRangeNone };
-      let source = String(input == null ? "" : input).replace(DASH_RE, "-");
-      source = source.replace(/\s*-\s*/g, "-").trim();
+      let source = String(input == null ? "" : input);
+      if (source.length > MAX_RANGE_CHARS) return { ok: false, pages: [], error: MSG.errRangeLong };
+      source = source.replace(DASH_RE, "-").replace(/\s+/g, " ").replace(/ ?- ?/g, "-").trim();
       if (!source) return { ok: false, pages: [], error: MSG.errRangeEmpty };
       const tokens = source.split(/[\s,;]+/).filter(Boolean);
@@ -466,4 +473,5 @@
       const seen = Object.create(null);
       const pages = [];
+      let work = 0;
       for (let i = 0; i < tokens.length; i++) {
         const token = tokens[i];
@@ -476,4 +484,6 @@
         const highest = Math.max(start, end);
         if (highest > total) return { ok: false, pages: [], error: MSG.errRangePast(highest, total) };
+        work += end - start + 1;
+        if (work > MAX_RANGE_WORK) return { ok: false, pages: [], error: MSG.errRangeLong };
         for (let p = start; p <= end; p++) {
           if (!seen[p]) { seen[p] = true; pages.push(p); }
@@ -561,5 +571,5 @@
      * @param {number[]} pages - 1-based page numbers, unique and sorted ascending.
      * @returns {Promise<Uint8Array>} bytes of the ZIP archive (stored, no extra compression).
-     * EDGE: throws when pdf-lib fails; entry names come from singlePageFileName, so they are unique and safe.
+     * EDGE: throws when pdf-lib fails or the cumulative output passes MAX_EXPORT_BYTES (ExportTooBigError); entry names come from singlePageFileName, so they are unique and safe.
      * WHY: one loaded source document is reused for every page; ZIP_LEVEL 0 avoids re-compressing PDF data.
      */
@@ -567,4 +577,5 @@
       const src = await PDFLib.PDFDocument.load(bytes.slice(), { ignoreEncryption: false, updateMetadata: false });
       const entries = {};
+      let total = 0;
       for (let i = 0; i < pages.length; i++) {
         const pageNo = pages[i];
@@ -572,5 +583,12 @@
         const copied = await out.copyPages(src, [pageNo - 1]);
         out.addPage(copied[0]);
-        entries[singlePageFileName(base, pageNo)] = await out.save();
+        const saved = await out.save();
+        total += saved.length;
+        if (total > MAX_EXPORT_BYTES) {
+          const big = new Error("ZIP output over budget");
+          big.name = "ExportTooBigError";
+          throw big;
+        }
+        entries[singlePageFileName(base, pageNo)] = saved;
       }
       return fflate.zipSync(entries, { level: ZIP_LEVEL });
```
