# yaml-json-toml-converter source diff (step3)
Only src/yaml-json-toml-converter.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/yaml-json-toml-converter.html
+++ after/src/yaml-json-toml-converter.html
@@ -207,4 +207,11 @@
         <p>The YAML parser covers block mappings, block sequences, flow lists and maps, quoted strings, comments and the YAML 1.2 core scalar types. The TOML parser covers keys, dotted keys, tables, arrays of tables, strings, numbers, booleans, arrays and inline tables. Anchors, tags, block scalars and TOML dates are not supported and show one clear error line.</p>
         <p class="note">Limits: input up to 1 MB, nesting up to 64 levels, arrays up to 100,000 items. Numbers use standard browser doubles, the same as JSON.</p>
+        <h2>FAQ</h2>
+        <h3>Is my data uploaded?</h3>
+        <p>No. All parsing and conversion runs in your browser; nothing leaves your device.</p>
+        <h3>Which YAML and TOML features are supported?</h3>
+        <p>Maps, lists, nested values, comments and the common scalar types. Anchors, tags, block scalars and TOML dates are not supported and show a clear error.</p>
+        <h3>Why can TOML not take my JSON?</h3>
+        <p>TOML has no null value and needs a table (object) at the top level, so nulls and top-level arrays give an error.</p>
       </div>
       <p class="note fun-fact">Fun fact: Once this page loads, you can even turn off your Wi-Fi—the tool will keep working right on your device.</p>
@@ -313,9 +320,10 @@
      * @param {*} e - thrown value.
      * @returns {string} "Line N: message" for conversion errors, or a generic message.
-     * EDGE: unknown throws never show a stack trace.
+     * EDGE: unknown throws never show a stack trace; a stack-overflow RangeError from very deep input shows the depth message.
      * WHY: the UI shows one error line only.
      */
     function formatError(e) {
       if (e && e.conv) return (e.line > 0 ? "Line " + e.line + ": " : "") + e.message;
+      if (e instanceof RangeError) return MSG.tooDeep;
       return "Something went wrong while converting.";
     }
```
