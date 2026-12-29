# html-tag-entity-stripper source diff (step3)
Only src/html-tag-entity-stripper.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/html-tag-entity-stripper.html
+++ after/src/html-tag-entity-stripper.html
@@ -516,4 +516,75 @@
     // [SEC:strip-parse]
     /**
+     * Lower-case ASCII letters only, so the result keeps the same length as the input.
+     * @param {string} letters - a run of ASCII capital letters.
+     * @returns {string} the same run in lower case.
+     * EDGE: none; used as a replace callback so non-ASCII characters never change length.
+     * WHY: indexes found in the lower-cased copy must still match the original text.
+     */
+    function lowerAscii(letters) {
+      return letters.toLowerCase();
+    }
+
+    /**
+     * Find where a closing tag (name, optional spaces, ">") ends, searching forward from an index.
+     * @param {string} lower - ASCII-lower-cased copy of the text.
+     * @param {string} close - closing token such as "</noscript" or "-->".
+     * @param {number} from - index to start searching.
+     * @param {boolean} isComment - true when close is the full comment end "-->".
+     * @returns {number} index just after the closing tag, or -1 when none follows.
+     * EDGE: a "</name" followed by other characters before ">" is skipped; every search moves forward only.
+     * WHY: replaces a lazy regex that rescanned to the end of the text for each unclosed opener.
+     */
+    function findBlockEnd(lower, close, from, isComment) {
+      if (isComment) {
+        const k = lower.indexOf(close, from);
+        return k < 0 ? -1 : k + close.length;
+      }
+      const tail = /\s*>/y;
+      let j = lower.indexOf(close, from);
+      while (j >= 0) {
+        tail.lastIndex = j + close.length;
+        if (tail.test(lower)) return tail.lastIndex;
+        j = lower.indexOf(close, j + 1);
+      }
+      return -1;
+    }
+
+    /**
+     * Replace every complete block of one element (or every comment) with a single space.
+     * @param {string} text - raw HTML text.
+     * @param {string} name - lower-case tag name such as "noscript"; ignored for comments.
+     * @param {boolean} isComment - true to drop "<!-- ... -->" comments instead of an element.
+     * @returns {string} text with each complete block replaced by a space.
+     * EDGE: an opener with no closer later in the text stays as it is and ends the scan, because no later opener can have a closer either.
+     * WHY: linear-time scan so many unclosed openers in a large paste cannot freeze the page.
+     */
+    function dropBlocks(text, name, isComment) {
+      const open = isComment ? "<!--" : "<" + name;
+      const close = isComment ? "-->" : "</" + name;
+      const lower = text.replace(/[A-Z]+/g, lowerAscii);
+      let out = "";
+      let copied = 0;
+      let from = 0;
+      for (;;) {
+        const i = lower.indexOf(open, from);
+        if (i < 0) break;
+        let bodyStart = i + open.length;
+        if (!isComment) {
+          if (/[a-z0-9_]/.test(lower.charAt(bodyStart))) { from = i + 1; continue; }
+          const gt = lower.indexOf(">", bodyStart);
+          if (gt < 0) break;
+          bodyStart = gt + 1;
+        }
+        const end = findBlockEnd(lower, close, bodyStart, isComment);
+        if (end < 0) break;
+        out += text.slice(copied, i) + " ";
+        copied = end;
+        from = end;
+      }
+      return out + text.slice(copied);
+    }
+
+    /**
      * Strip tags by parsing the input as an inert HTML document and walking its body.
      * @param {string} text - raw HTML input.
@@ -524,5 +595,5 @@
     function stripWithDom(text) {
       // [SECURITY] The parsed document is inert (scripts never run, images and styles never load); only text node values are copied out.
-      const source = text.replace(/<noscript\b[^>]*>[\s\S]*?<\/noscript\s*>/gi, " ");
+      const source = dropBlocks(text, "noscript", false);
       const doc = new DOMParser().parseFromString(source, "text/html");
       const body = doc.body;
@@ -544,6 +615,9 @@
       // [SECURITY] Regex runs on a plain string; no markup is written to the live DOM.
       let s = String(text == null ? "" : text);
-      s = s.replace(/<!--[\s\S]*?-->/g, " ");
-      s = s.replace(/<(script|style|noscript|template)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, " ");
+      s = dropBlocks(s, "", true);
+      s = dropBlocks(s, "script", false);
+      s = dropBlocks(s, "style", false);
+      s = dropBlocks(s, "noscript", false);
+      s = dropBlocks(s, "template", false);
       s = s.replace(/<(br|hr)\b[^>]*\/?>/gi, "\n");
       s = s.replace(/<li\b[^>]*>/gi, "\n\u2022 ");
```
