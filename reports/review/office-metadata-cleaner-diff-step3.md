# office-metadata-cleaner source diff (step3)
Only src/office-metadata-cleaner.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/office-metadata-cleaner.html
+++ after/src/office-metadata-cleaner.html
@@ -158,5 +158,5 @@
             <li><strong>docProps/app.xml</strong> is replaced with empty properties: company, manager, template and application.</li>
             <li><strong>docProps/custom.xml</strong> is removed, with its link in <strong>_rels/.rels</strong> and its entry in <strong>[Content_Types].xml</strong>.</li>
-            <li>Every other part is kept byte for byte and in the same order. Styles, themes, comments, tracked changes, sheets, slides, images and text are not touched.</li>
+            <li>The content of every other part is kept byte for byte and in the same order. Styles, themes, comments, tracked changes, sheets, slides, images and text are not touched.</li>
           </ul>
           <div class="actions">
@@ -176,5 +176,5 @@
         <h2>How Office Metadata Cleaner works</h2>
         <p>Choose a .docx, .xlsx or .pptx file up to 50 MB. A Word, Excel or PowerPoint file is a ZIP package. Office keeps hidden properties in three parts of it: core.xml (author, last modified by, dates, title, subject, keywords, category, comments), app.xml (company, manager, template, application) and custom.xml (custom properties).</p>
-        <p>The file is opened in your browser and checked. The name must end in .docx, .xlsx or .pptx. The ZIP must contain [Content_Types].xml and a main part: word/document.xml, xl/workbook.xml or ppt/presentation.xml. Then core.xml and app.xml are replaced with empty parts, and custom.xml is removed together with its link in _rels/.rels and its entry in [Content_Types].xml. Every other part is kept byte for byte and in the same order, including its stored or compressed form.</p>
+        <p>The file is opened in your browser and checked. The name must end in .docx, .xlsx or .pptx. The ZIP must contain [Content_Types].xml and a main part: word/document.xml, xl/workbook.xml or ppt/presentation.xml. Then core.xml and app.xml are replaced with empty parts, and custom.xml is removed together with its link in _rels/.rels and its entry in [Content_Types].xml. The content of every other part is kept byte for byte and in the same order; a stored part stays stored and a compressed part stays compressed (it may be compressed again, so the compressed bytes can differ).</p>
         <p>Styles, themes, comments, revisions, sheets, slides, images and the text itself are not touched. The cleaned file keeps the same package structure, so Word, Excel and PowerPoint open it normally. The file never leaves this tab: no upload, no storage, no tracking.</p>
         <p class="note">ZIP reading and writing use fflate 0.8.4, inlined unmodified under the MIT License (Copyright (c) 2020 Arjun Barrett).</p>
@@ -2983,6 +2983,10 @@
     var LIMITS = {
       MAX_BYTES: 50 * 1024 * 1024,   // chosen file size cap (bytes)
-      DOWNLOAD_REVOKE_MS: 30000       // Blob URL lifetime before revoke (ms)
-    };
+      DOWNLOAD_REVOKE_MS: 30000,      // Blob URL lifetime before revoke (ms)
+      // [LIMIT] [DECISION] Unpack budgets (not in the spec; added for finding S2-1): stops ZIP bombs before any inflate.
+      MAX_UNPACKED_BYTES: 200 * 1024 * 1024, // total declared size of all entries after unpacking (bytes)
+      MAX_ENTRIES: 5000                       // most entries one package may hold
+    };
+    var ERR_UNPACK_BUDGET = "unpack budget";  // internal error text thrown by zipEntries, mapped to MSG.TOO_EXPANDED
     // [LIMIT] File name endings and package parts accepted by the spec (case-insensitive endings).
     var ALLOWED_EXTS = [".docx", ".xlsx", ".pptx"];
@@ -3015,4 +3019,5 @@
       READ_ERR: "This file could not be read as a DOCX, XLSX or PPTX file.",
       TOO_LARGE: "File is too large (limit 50 MB).",
+      TOO_EXPANDED: "This file holds too much data once unpacked (limit 200 MB, 5,000 parts), so it was not opened.",
       REZIP_ERR: "The cleaned file could not be created. Nothing was changed.",
       NO_META: "No removable metadata found",
@@ -3099,11 +3104,41 @@
      */
     function decodeXmlText(s) {
-      if (typeof s !== "string") return "";
-      var out = s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1");
-      out = out.replace(/&#x([0-9a-fA-F]{1,6});/g, function (_m, h) { return fromCodePointSafe(parseInt(h, 16)); });
+      return xmlTextParts(s, false);
+    }
+
+    /**
+     * Decode entities in plain character data (no CDATA in the input).
+     * @param {string} s - text with no CDATA sections.
+     * @returns {string} decoded text.
+     * EDGE: unknown entities stay as written; bad code points give "".
+     * WHY: CDATA text is literal and must never pass through this decoder.
+     */
+    function decodeEntities(s) {
+      var out = s.replace(/&#x([0-9a-fA-F]{1,6});/g, function (_m, h) { return fromCodePointSafe(parseInt(h, 16)); });
       out = out.replace(/&#([0-9]{1,7});/g, function (_m, d) { return fromCodePointSafe(parseInt(d, 10)); });
       out = out.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&apos;/g, "'");
-      out = out.replace(/&amp;/g, "&");
-      return out;
+      return out.replace(/&amp;/g, "&");
+    }
+
+    /**
+     * Turn element content into text: CDATA kept literally, other text entity-decoded in order.
+     * @param {string} s - raw inner content of an XML element.
+     * @param {boolean} stripTags - true to drop nested tags from the non-CDATA parts.
+     * @returns {string} resulting text.
+     * EDGE: "<![CDATA[Jane &amp; Doe]]>" gives "Jane &amp; Doe"; tags inside CDATA are kept as text.
+     * WHY: CDATA must be unwrapped before tag stripping and must not be entity-decoded (finding S2-4).
+     */
+    function xmlTextParts(s, stripTags) {
+      if (typeof s !== "string") return "";
+      var out = "";
+      var last = 0;
+      var re = /<!\[CDATA\[([\s\S]*?)\]\]>/g;
+      var m;
+      var plain = function (seg) { return decodeEntities(stripTags ? seg.replace(/<[^>]*>/g, "") : seg); };
+      while ((m = re.exec(s)) !== null) {
+        out += plain(s.slice(last, m.index)) + m[1];
+        last = re.lastIndex;
+      }
+      return out + plain(s.slice(last));
     }
 
@@ -3122,5 +3157,5 @@
       var m = xml.match(re);
       if (!m) return "";
-      return decodeXmlText(m[1].replace(/<[^>]*>/g, "")).trim();
+      return xmlTextParts(m[1], true).trim();
     }
 
@@ -3201,4 +3236,21 @@
     // [SECURITY] removes one package part and its relationship and content-type entries by tag matching.
     /**
+     * Read one attribute value from a single XML start tag, entity-decoded.
+     * @param {string} tag - text of one start tag, e.g. '<Relationship Type="..." Target="..."/>'.
+     * @param {string} name - attribute name, matched exactly (case-sensitive, as XML).
+     * @returns {string} decoded value, or "" when the attribute is absent.
+     * EDGE: single or double quotes; ">" or another attribute name inside a quoted value is skipped as value text.
+     * WHY: raw regexes missed entity-encoded values and quoted ">" (finding S2-3).
+     */
+    function xmlAttr(tag, name) {
+      var re = /([^\s=\/<>"']+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
+      var m;
+      while ((m = re.exec(tag)) !== null) {
+        if (m[1] === name) return decodeEntities(m[2] !== undefined ? m[2] : m[3]);
+      }
+      return "";
+    }
+
+    /**
      * Remove the custom-properties link from _rels/.rels.
      * @param {string} relsXml - XML text of _rels/.rels.
@@ -3210,8 +3262,7 @@
       var changed = false;
       if (typeof relsXml !== "string") return { xml: relsXml, changed: false };
-      var re = /<(?:[A-Za-z_][\w.-]*:)?Relationship\b[^>]*?(?:\/>|>\s*<\/(?:[A-Za-z_][\w.-]*:)?Relationship\s*>)/g;
+      var re = /<(?:[A-Za-z_][\w.-]*:)?Relationship\b(?:[^>"']|"[^"]*"|'[^']*')*?(?:\/>|>\s*<\/(?:[A-Za-z_][\w.-]*:)?Relationship\s*>)/g;
       var xml = relsXml.replace(re, function (tag) {
-        var m = tag.match(/\bType\s*=\s*(?:"([^"]*)"|'([^']*)')/);
-        var type = m ? (m[1] !== undefined ? m[1] : m[2]) : "";
+        var type = xmlAttr(tag, "Type").trim();
         if (/\/custom-properties$/.test(type)) { changed = true; return ""; }
         return tag;
@@ -3230,8 +3281,7 @@
       var changed = false;
       if (typeof ctXml !== "string") return { xml: ctXml, changed: false };
-      var re = /<(?:[A-Za-z_][\w.-]*:)?Override\b[^>]*?(?:\/>|>\s*<\/(?:[A-Za-z_][\w.-]*:)?Override\s*>)/g;
+      var re = /<(?:[A-Za-z_][\w.-]*:)?Override\b(?:[^>"']|"[^"]*"|'[^']*')*?(?:\/>|>\s*<\/(?:[A-Za-z_][\w.-]*:)?Override\s*>)/g;
       var xml = ctXml.replace(re, function (tag) {
-        var m = tag.match(/\bPartName\s*=\s*(?:"([^"]*)"|'([^']*)')/);
-        var part = m ? (m[1] !== undefined ? m[1] : m[2]) : "";
+        var part = xmlAttr(tag, "PartName");
         if (part.trim().toLowerCase() === "/" + CUSTOM_PART.toLowerCase()) { changed = true; return ""; }
         return tag;
@@ -3282,4 +3332,32 @@
     // [SECURITY] untrusted ZIP bytes are read only through fflate.unzipSync in a try/catch by the caller.
     /**
+     * True when any ZIP entry is marked encrypted in its central or local header.
+     * @param {Uint8Array} b - the whole ZIP file.
+     * @returns {boolean} true when general-purpose flag bit 0 (encrypted) or bit 6 (strong encryption) is set.
+     * EDGE: bounds are checked on every read; a damaged directory returns false and fflate then reports the error.
+     * WHY: spec rejects encrypted ZIPs; fflate does not check the flag (finding S2-2). No decryption is attempted.
+     */
+    function zipHasEncryption(b) {
+      if (!(b instanceof Uint8Array) || b.length < 22) return false;
+      var dv = new DataView(b.buffer, b.byteOffset, b.byteLength);
+      var eocd = -1;
+      var i;
+      for (i = b.length - 22; i >= 0 && i >= b.length - 22 - 65535; i--) {
+        if (dv.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
+      }
+      if (eocd < 0) return false;
+      var count = dv.getUint16(eocd + 10, true);
+      var p = dv.getUint32(eocd + 16, true);
+      for (i = 0; i < count; i++) {
+        if (p + 46 > b.length || dv.getUint32(p, true) !== 0x02014b50) return false;
+        if (dv.getUint16(p + 8, true) & 0x41) return true;
+        var lo = dv.getUint32(p + 42, true);
+        if (lo + 30 <= b.length && dv.getUint32(lo, true) === 0x04034b50 && (dv.getUint16(lo + 6, true) & 0x41)) return true;
+        p += 46 + dv.getUint16(p + 28, true) + dv.getUint16(p + 30, true) + dv.getUint16(p + 32, true);
+      }
+      return false;
+    }
+
+    /**
      * Read ZIP bytes into an ordered list of entries with their compression method.
      * @param {Uint8Array} zipBytes - the whole ZIP file.
@@ -3292,7 +3370,11 @@
       var methods = {};
       var seen = Object.create(null);
+      var total = 0;
+      if (zipHasEncryption(zipBytes)) throw new Error("encrypted entry");
       var files = fflate.unzipSync(zipBytes, {
         filter: function (info) {
           if (seen[info.name]) throw new Error("duplicate entry");
+          total += isNum(info.originalSize) ? info.originalSize : Infinity;
+          if (order.length >= LIMITS.MAX_ENTRIES || total > LIMITS.MAX_UNPACKED_BYTES) throw new Error(ERR_UNPACK_BUDGET);
           seen[info.name] = true;
           order.push(info.name);
@@ -3403,5 +3485,7 @@
       if (sizeErr) return { ok: false, error: sizeErr };
       var files;
-      try { files = zipEntries(input); } catch (e) { return { ok: false, error: MSG.READ_ERR }; }
+      try { files = zipEntries(input); } catch (e) {
+        return { ok: false, error: e && e.message === ERR_UNPACK_BUDGET ? MSG.TOO_EXPANDED : MSG.READ_ERR };
+      }
       var names = [];
       for (var i = 0; i < files.length; i++) names.push(files[i].name);
@@ -3713,4 +3797,6 @@
       setBusy(true);
       setStatus(MSG.BUSY, "");
+      // Clear the picker after the File is taken so choosing the same file again still fires change (L3-2).
+      $("fileInput").value = "";
       var reading;
       try { reading = file.arrayBuffer(); } catch (e) { reading = Promise.reject(e); }
```
