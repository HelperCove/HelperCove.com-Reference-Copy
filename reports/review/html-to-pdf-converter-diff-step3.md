# html-to-pdf-converter source diff (step3)
Only src/html-to-pdf-converter.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/html-to-pdf-converter.html
+++ after/src/html-to-pdf-converter.html
@@ -314,4 +314,5 @@
 function skipRawElement(lower, from, name) {
   var at = lower.indexOf("</" + name, from);
+  while (at >= 0 && /[a-z0-9:-]/.test(lower.charAt(at + 2 + name.length))) at = lower.indexOf("</" + name, at + 1);
   if (at < 0) return lower.length;
   var gt = lower.indexOf(">", at);
@@ -328,13 +329,32 @@
  */
 function skipTreeElement(lower, from, name) {
-  var re = /<\s*(\/?)\s*([a-z][a-z0-9:-]*)/g;
-  re.lastIndex = from;
-  var depth = 1, m;
-  while ((m = re.exec(lower)) !== null) {
-    if (m[2] !== name) continue;
-    if (m[1] === "/") { depth--; if (depth === 0) { var gt = lower.indexOf(">", re.lastIndex); return gt < 0 ? lower.length : gt + 1; } }
-    else depth++;
-  }
-  return lower.length;
+  var n = lower.length, i = from, depth = 1, lt, m, j, q, ch, end;
+  while (i < n) {
+    lt = lower.indexOf("<", i);
+    if (lt < 0) return n;
+    if (lower.substr(lt, 4) === "<!--") { end = lower.indexOf("-->", lt + 4); i = end < 0 ? n : end + 3; continue; }
+    m = /^<\s*(\/?)\s*([a-z][a-z0-9:-]*)/.exec(lower.slice(lt, lt + 80));
+    if (!m) { i = lt + 1; continue; }
+    j = lt + m[0].length; q = "";
+    while (j < n) { ch = lower.charAt(j); if (q) { if (ch === q) q = ""; } else if (ch === "\"" || ch === "'") q = ch; else if (ch === ">") break; j++; }
+    end = j < n ? j + 1 : n;
+    if (m[2] === name) {
+      if (m[1] === "/") { depth--; if (depth === 0) return end; }
+      else if (!/\/\s*$/.test(lower.slice(lt, j))) depth++;
+    }
+    i = end;
+  }
+  return n;
+}
+/**
+ * Check a tag name against a tag map using own properties only.
+ * @param {Object} map - tag lookup table such as VOID_TAGS.
+ * @param {string} name - lower-case tag name.
+ * @returns {boolean} true when the map lists the name itself (not an inherited key like "constructor").
+ * EDGE: names such as constructor or toString are unknown tags, so their text stays.
+ * WHY: plain-object lookups would otherwise treat inherited keys as real tags.
+ */
+function hasOwnTag(map, name) {
+  return Object.prototype.hasOwnProperty.call(map, name);
 }
 /**
@@ -346,5 +366,5 @@
  */
 function tokenizeHtml(src) {
-  var tokens = [], scripts = 0, i = 0, n = src.length, lower = src.toLowerCase();
+  var tokens = [], scripts = 0, i = 0, n = src.length, lower = src.replace(/[A-Z]/g, function (c) { return c.toLowerCase(); }); // ASCII-only lower-casing keeps every index aligned with src
   while (i < n) {
     var lt = src.indexOf("<", i);
@@ -375,6 +395,6 @@
       continue;
     }
-    if (SKIP_TREE_TAGS[name]) { i = skipTreeElement(lower, i, name); continue; }
-    var selfClose = /\/\s*$/.test(raw) || !!VOID_TAGS[name];
+    var selfClose = /\/\s*$/.test(raw) || hasOwnTag(VOID_TAGS, name);
+    if (hasOwnTag(SKIP_TREE_TAGS, name)) { if (!/\/\s*$/.test(raw)) i = skipTreeElement(lower, i, name); continue; }
     var href = "";
     if (name === "a") {
@@ -701,5 +721,5 @@
         continue;
       }
-      if (BLOCK_BREAK_TAGS[tag]) { flush(); walk(ch, fmt); flush(); continue; }
+      if (hasOwnTag(BLOCK_BREAK_TAGS, tag)) { flush(); walk(ch, fmt); flush(); continue; }
       walk(ch, fmt);
     }
@@ -1123,6 +1143,7 @@
  */
 function convertHtml(src, pageSizeKey) {
-  var text = cleanUnicode(typeof src === "string" ? src : "").replace(/\r\n?/g, "\n");
-  if (codePointCount(text) > MAX_HTML_CHARS) return { ok: false, error: MSG.tooLong };
+  var clean = cleanUnicode(typeof src === "string" ? src : "");
+  if (codePointCount(clean) > MAX_HTML_CHARS) return { ok: false, error: MSG.tooLong };
+  var text = clean.replace(/\r\n?/g, "\n");
   if (!text.replace(/[\s\u00A0]+/g, "").length) return { ok: false, error: MSG.empty };
   var key = pageSizeKey === "a4" ? "a4" : "letter";
```
