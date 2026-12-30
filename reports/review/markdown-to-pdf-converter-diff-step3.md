# markdown-to-pdf-converter source diff (step3)
Only src/markdown-to-pdf-converter.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/markdown-to-pdf-converter.html
+++ after/src/markdown-to-pdf-converter.html
@@ -260,4 +260,6 @@
     var FONT_HELVETICA = "F1", FONT_BOLD = "F2", FONT_COURIER = "F3";
     var PDF_FILE = "markdown.pdf";
+    var FILE_EXTS = [".md", ".markdown", ".txt"]; // file types the spec accepts
+    var MAX_FILE_BYTES = MAX_CHARS * 4; // [LIMIT] UTF-8 uses at most 4 bytes per character, so a larger file always holds more than MAX_CHARS characters
 
     // [SEC:messages]
@@ -274,4 +276,5 @@
       saved: "Saved markdown.pdf to your device.",
       readFail: "Could not read that file.",
+      badType: "Use a .md, .markdown or .txt file.",
       statsLabel: "Words {words} · Blocks {blocks} · Pages {pages} · PDF {bytes} bytes",
       summaryLine: "Markdown to PDF: {blocks} blocks, {pages} pages, {words} words, PDF {bytes} bytes.",
@@ -299,4 +302,7 @@
     var WIDTH_HELVETICA_BOLD = [278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584];
     var COURIER_WIDTH = 600;
+    // [ASSUME] Adobe core AFM widths for the 12 WinAnsi extras (euro, ellipsis, quotes, bullet, dashes, pound, copyright, degree), keyed by WinAnsi code.
+    var WIDTH_EXTRA_HELVETICA = { 128: 556, 133: 1000, 145: 222, 146: 222, 147: 333, 148: 333, 149: 350, 150: 556, 151: 1000, 163: 556, 169: 737, 176: 400 };
+    var WIDTH_EXTRA_BOLD = { 128: 556, 133: 1000, 145: 278, 146: 278, 147: 500, 148: 500, 149: 350, 150: 556, 151: 1000, 163: 556, 169: 737, 176: 400 };
 
     // [SEC:winansi]
@@ -330,4 +336,5 @@
       if (font === FONT_COURIER) return COURIER_WIDTH;
       var code = winAnsiCode(ch);
+      if (code > 126) return font === FONT_BOLD ? WIDTH_EXTRA_BOLD[code] : WIDTH_EXTRA_HELVETICA[code];
       if (font === FONT_BOLD) return WIDTH_HELVETICA_BOLD[code - 32];
       return WIDTH_HELVETICA[code - 32];
@@ -450,5 +457,5 @@
      */
     function scanInline(s, bold, italic) {
-      var out = [], buf = "", i = 0, ch, j, m;
+      var out = [], buf = "", i = 0, ch, j, m, closeAt = -2, stopAt = -2, stopRe = /[\s)]/g;
       /**
        * Flush the literal text buffer into a plain run.
@@ -472,11 +479,15 @@
           }
         } else if (ch === "[") {
-          m = /^\[([^\]]+)\]\(([^)\s]+)\)/.exec(s.slice(i));
-          if (m && s.charAt(i - 1) !== "!") {
-            flush();
-            appendRuns(out, scanInline(m[1], bold, italic));
-            pushMerged(out, makeRun(" (" + m[2] + ")", false, false, false));
-            i += m[0].length;
-            continue;
+          // Delimiters are found with cached forward scans so total work stays linear (S2-2).
+          if (closeAt !== -1 && closeAt <= i) closeAt = s.indexOf("]", i + 1);
+          if (closeAt > i + 1 && s.charAt(closeAt + 1) === "(" && s.charAt(i - 1) !== "!") {
+            if (stopAt !== -1 && stopAt < closeAt + 2) { stopRe.lastIndex = closeAt + 2; m = stopRe.exec(s); stopAt = m ? m.index : -1; }
+            if (stopAt > closeAt + 2 && s.charAt(stopAt) === ")") {
+              flush();
+              appendRuns(out, scanInline(s.slice(i + 1, closeAt), bold, italic));
+              pushMerged(out, makeRun(" (" + s.slice(closeAt + 2, stopAt) + ")", false, false, false));
+              i = stopAt + 1;
+              continue;
+            }
           }
         }
@@ -556,6 +567,8 @@
             m = /^\s{0,3}(\d+)\.\s+(.*)$/.exec(lines[i]);
             if (!m) break;
-            it = parseInt(m[1], 10);
-            items.push({ num: it, marker: it + ".", runs: parseInline(m[2].trim()) });
+            it = Number(m[1]);
+            // A marker that is not a safe integer (hundreds of digits) keeps its digits as written and has no numeric value.
+            if (Number.isSafeInteger(it)) items.push({ num: it, marker: it + ".", runs: parseInline(m[2].trim()) });
+            else items.push({ num: null, marker: m[1] + ".", runs: parseInline(m[2].trim()) });
             i++;
           }
@@ -604,10 +617,10 @@
      * Detect Markdown features that stay as plain text: tables, images and raw HTML.
      * @param {string} text - normalized Markdown text.
-     * @returns {boolean} true when at least one such line exists outside code fences.
-     * EDGE: lines inside fenced code blocks are ignored; < followed by a letter and > counts as HTML.
+     * @returns {boolean} true when at least one such line exists outside code fences (tables, images, HTML, nested lists, reference links).
+     * EDGE: lines inside fenced code blocks are ignored; < followed by a letter and > counts as HTML; a deeper-indented list item counts as a nested list; "[id]: url" and "[text][id]" count as reference links.
      * WHY: the page shows one note telling the user what is not supported.
      */
     function detectUnsupported(text) {
-      var lines = text.split("\n"), i, inFence = null, line, m;
+      var lines = text.split("\n"), i, inFence = null, line, m, k, listIndent = -1;
       for (i = 0; i < lines.length; i++) {
         line = lines[i];
@@ -618,4 +631,13 @@
         }
         if (inFence !== null) continue;
+        // Nested list: a list item indented deeper than the list item before it (blank lines keep the list open).
+        m = /^(\s*)(?:[-*]|\d+\.)\s+/.exec(line);
+        if (m) {
+          if (listIndent !== -1 && m[1].length > listIndent) return true;
+          listIndent = m[1].length;
+        } else if (line.trim() !== "") listIndent = -1;
+        // Reference link: a definition line "[id]: url" or a use "[text][id]".
+        k = line.indexOf("][");
+        if (/^\s{0,3}\[[^\]]+\]:\s+\S/.test(line) || (k > 0 && line.lastIndexOf("[", k - 1) !== -1)) return true;
         if (/^\s*\|.*\|\s*$/.test(line)) return true;
         if (/!\[[^\]]*\]\([^)]*\)/.test(line)) return true;
@@ -981,7 +1003,8 @@
      */
     function convertMarkdown(rawText, pageSizeKey) {
-      var text = normalizeInput(rawText), page, parsed, laid, pdf;
+      var raw = String(rawText == null ? "" : rawText), text, page, parsed, laid, pdf;
+      if (raw.length > MAX_CHARS) return { ok: false, error: MSG.tooLong }; // limit counts the raw input, before tabs expand or CRLF folds (S2-4)
+      text = normalizeInput(raw);
       if (text.trim() === "") return { ok: true, empty: true };
-      if (text.length > MAX_CHARS) return { ok: false, error: MSG.tooLong };
       page = PAGE_SIZES[pageSizeKey] || PAGE_SIZES.letter;
       parsed = parseMarkdown(text);
@@ -1100,5 +1123,5 @@
           for (j = 0; j < block.items.length; j++) {
             li = document.createElement("li");
-            if (block.type === "ol") li.value = block.items[j].num;
+            if (block.type === "ol" && block.items[j].num !== null) li.value = block.items[j].num;
             appendDomRuns(li, block.items[j].runs);
             list.appendChild(li);
@@ -1179,10 +1202,14 @@
      * @param {File} file - chosen file (.md, .markdown or .txt).
      * @returns {void}
-     * EDGE: read failure shows the read error and keeps the old text; size and type limits apply after load.
+     * EDGE: a wrong extension or a file over MAX_FILE_BYTES shows an error and is never read; read failure shows the read error and keeps the old text; the character limit applies after load.
      * WHY: file text enters the same pure convert path as typed text, so no upload is needed.
      */
     function handleFile(file) {
-      var reader;
+      var reader, name, ok;
       if (!file) return;
+      name = String(file.name || "").toLowerCase();
+      ok = FILE_EXTS.some(function (ext) { return name.length > ext.length && name.slice(-ext.length) === ext; });
+      if (!ok) { setStatus(MSG.badType, "err"); return; }
+      if (file.size > MAX_FILE_BYTES) { setStatus(MSG.tooLong, "err"); return; }
       try {
         reader = new FileReader();
```
