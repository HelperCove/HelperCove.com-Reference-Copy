# regex-tester source diff (step3)
Only src/regex-tester.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/regex-tester.html
+++ after/src/regex-tester.html
@@ -275,4 +275,8 @@
     /** Hard cap on replacement length, in characters. */
     const MAX_REPLACE_CHARS = 400; // [LIMIT]
+    /** Hard cap on replace preview length, in UTF-16 code units. */
+    const MAX_OUTPUT_CHARS = 200000; // [LIMIT]
+    /** Marker thrown while building the preview when the output budget is passed. */
+    const OUTPUT_LIMIT = { outputLimit: true };
     /** Debounce delay for text edits, in milliseconds (same as the live tool). */
     const RENDER_DEBOUNCE_MS = 120;
@@ -304,4 +308,5 @@
       overText: "Sample text is too long (max " + MAX_TEXT_CHARS.toLocaleString("en-US") + " characters).",
       overReplace: "Replacement is too long (max " + MAX_REPLACE_CHARS + " characters).",
+      overOutput: "Replacement preview is too large (max " + MAX_OUTPUT_CHARS.toLocaleString("en-US") + " characters). Use a shorter replacement.",
       oneMatch: "1 match",
       manyMatches: " matches",
@@ -439,4 +444,77 @@
 
     // [SEC:compute]
+    /**
+     * Expand one replacement string for one match ($$, $&, $`, $', $n, $<name>), pushing pieces into a budgeted list.
+     * @param {string} repl - replacement text with tokens.
+     * @param {string} m - matched text.
+     * @param {Array} caps - capture group values (undefined when a group did not take part).
+     * @param {number} offset - match index in the input.
+     * @param {string} input - full sample text.
+     * @param {Object|undefined} named - named group values, if any.
+     * @param {Array} out - piece list to append to.
+     * @param {{n:number}} used - running output length; throws OUTPUT_LIMIT when it passes MAX_OUTPUT_CHARS.
+     * @returns {string} the expanded text for this match.
+     * EDGE: unknown or out-of-range tokens stay literal; unmatched groups give "".
+     * WHY: [LIMIT] counting the output while building it stops a huge expansion before it is allocated (finding S2-2).
+     */
+    function expandReplacement(repl, m, caps, offset, input, named, used) {
+      var parts = [];
+      var i = 0;
+      var piece;
+      var d;
+      var end;
+      while (i < repl.length) {
+        var c = repl.charAt(i);
+        piece = c;
+        if (c === "$" && i + 1 < repl.length) {
+          var nx = repl.charAt(i + 1);
+          if (nx === "$") { piece = "$"; i += 1; }
+          else if (nx === "&") { piece = m; i += 1; }
+          else if (nx === "`") { piece = input.slice(0, offset); i += 1; }
+          else if (nx === "'") { piece = input.slice(offset + m.length); i += 1; }
+          else if (/[0-9]/.test(nx)) {
+            d = /^[0-9]{2}$/.test(repl.substr(i + 1, 2)) ? parseInt(repl.substr(i + 1, 2), 10) : 0;
+            if (d >= 1 && d <= caps.length) { piece = caps[d - 1] === undefined ? "" : caps[d - 1]; i += 2; }
+            else {
+              d = parseInt(nx, 10);
+              if (d >= 1 && d <= caps.length) { piece = caps[d - 1] === undefined ? "" : caps[d - 1]; i += 1; }
+            }
+          } else if (nx === "<" && named) {
+            end = repl.indexOf(">", i + 2);
+            if (end !== -1) {
+              d = named[repl.slice(i + 2, end)];
+              piece = d === undefined ? "" : d;
+              i = end;
+            }
+          }
+        }
+        used.n += piece.length;
+        if (used.n > MAX_OUTPUT_CHARS) throw OUTPUT_LIMIT;
+        parts.push(piece);
+        i += 1;
+      }
+      return parts.join("");
+    }
+
+    /**
+     * Build the replace preview with a running output budget.
+     * @param {string} input - sample text.
+     * @param {RegExp} regex - compiled pattern (g decides all or first match).
+     * @param {string} repl - replacement text with tokens.
+     * @returns {string} the replaced text.
+     * EDGE: throws OUTPUT_LIMIT when the result would pass MAX_OUTPUT_CHARS.
+     * WHY: [LIMIT] String.replace with tokens could grow a 20,000-character text to billions of units; here the size is counted first.
+     */
+    function buildReplacePreview(input, regex, repl) {
+      var used = { n: input.length };
+      return input.replace(regex, function () {
+        var a = arguments;
+        var hasNamed = typeof a[a.length - 1] === "object";
+        var tail = hasNamed ? 3 : 2;
+        var caps = Array.prototype.slice.call(a, 1, a.length - tail);
+        return expandReplacement(repl, a[0], caps, a[a.length - tail], input, hasNamed ? a[a.length - 1] : undefined, used);
+      });
+    }
+
     // [ASSUME] The browser RegExp engine runs on the main thread; nested quantifiers can still backtrack, so text, pattern and replacement are capped and the list stops at MAX_MATCHES. The caps do not interrupt one slow exec call.
     // [DECISION] Main-thread regex keeps P0 (no worker, no WASM) and matches the live tool; the pattern is compiled data only and no dynamic code API is used.
@@ -499,7 +577,7 @@
         try {
           // [SECURITY] replace() returns plain text; string replacement tokens ($1, $&, $$) are standard JavaScript.
-          base.replace = { ok: true, text: input.replace(new RegExp(source, flagString), repl), error: null };
+          base.replace = { ok: true, text: buildReplacePreview(input, new RegExp(source, flagString), repl), error: null };
         } catch (err2) {
-          base.replace = { ok: false, text: "", error: cleanError(err2) };
+          base.replace = { ok: false, text: "", error: err2 === OUTPUT_LIMIT ? MSG.overOutput : cleanError(err2) };
         }
       }
@@ -998,4 +1076,10 @@
         return;
       }
+      if (!result.replace.ok) {
+        els.copyPreviewBtn.disabled = true;
+        setPlaceholder(els.replacePreview, result.replace.error);
+        setText(els.replaceNote, "");
+        return;
+      }
       setPrepared(els.replacePreview, result.replace.text);
       els.copyPreviewBtn.disabled = false;
```
