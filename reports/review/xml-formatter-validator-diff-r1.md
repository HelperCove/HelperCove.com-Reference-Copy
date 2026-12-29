# xml-formatter-validator source diff (r1)
Only src/xml-formatter-validator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/xml-formatter-validator.html
+++ after/src/xml-formatter-validator.html
@@ -266,4 +266,18 @@
     const ENTITY_NAME_RE = /^[A-Za-z_:][A-Za-z0-9_.:-]*$/;
     const ACTIONS = ["format", "minify", "validate", "json"];
+    const MAX_OUTPUT_CHARS = 5000000; // [LIMIT] output budget in characters for format and JSON; checked before strings are built
+    const OUTPUT_LIMIT = { limit: true }; // sentinel thrown when the output budget is spent
+    let outputBudget = MAX_OUTPUT_CHARS;
+    /**
+     * Spend part of the output budget.
+     * @param {number} n - estimated characters about to be built.
+     * @returns {void}
+     * EDGE: throws OUTPUT_LIMIT when the budget runs out; transformXML turns it into MSG.err.tooBig.
+     * WHY: indentation can make output far larger than the input.
+     */
+    function spendOutput(n) {
+      outputBudget -= n;
+      if (outputBudget < 0) throw OUTPUT_LIMIT;
+    }
 
     // [SEC:messages]
@@ -284,4 +298,5 @@
         sameKey: "The attribute prefix and text key must be different.",
         jsonFailed: "Could not convert this document to JSON.",
+        tooBig: "The result would be too large (over {0} characters). Use a smaller indent or flatten the structure.",
         tooDeep: "This document is nested too deeply to process. Flatten the structure and try again.",
         line: "Line {0}: {1}",
@@ -856,4 +871,5 @@
       const pad = repeat(indent, level);
       const tag = openTag(el);
+      spendOutput(2 * pad.length + 2 * tag.length + 8);
       const kids = el.children.filter(function (c) {
         return !(c.type === "text" && c.value.trim() === "");
@@ -866,4 +882,5 @@
       const childPad = repeat(indent, level + 1);
       kids.forEach(function (c) {
+        if (c.type !== "element") spendOutput(childPad.length + (c.value || "").length + (c.target || "").length + 8);
         if (c.type === "text") {
           lines.push(childPad + escapeText(c.value.trim()));
@@ -1039,5 +1056,8 @@
      * WHY: live JSON rules; strings stay strings so leading zeros and large IDs are kept.
      */
-    function elementToJson(el, opts) {
+    function elementToJson(el, opts, depth) {
+      depth = depth || 0;
+      spendOutput(4 * depth + 2 * el.name.length + 8);
+      el.attributes.forEach(function (a) { spendOutput(4 * depth + a.name.length + a.value.length + 8); });
       const elems = [];
       const textParts = [];
@@ -1047,4 +1067,5 @@
       });
       const text = textParts.join("").trim();
+      spendOutput(text.length);
       if (el.attributes.length === 0 && elems.length === 0) return text;
       const obj = Object.create(null); // null prototype: XML names such as __proto__ stay ordinary own keys
@@ -1059,5 +1080,5 @@
       function addChild(ch) {
         const key = ch.name;
-        const val = elementToJson(ch, opts);
+        const val = elementToJson(ch, opts, depth + 1);
         if (Object.prototype.hasOwnProperty.call(obj, key)) {
           if (Array.isArray(obj[key])) obj[key].push(val);
@@ -1142,4 +1163,5 @@
       const action = options.action === undefined || options.action === null || options.action === "" ? "format" : String(options.action);
       if (ACTIONS.indexOf(action) < 0) return failure(null, msgFill(MSG.err.unknownAction, action));
+      outputBudget = MAX_OUTPUT_CHARS;
       try {
         if (action === "format") return formatXML(text, options);
@@ -1148,4 +1170,5 @@
         return convertXMLToJSON(text, options);
       } catch (err) {
+        if (err === OUTPUT_LIMIT) return failure(null, msgFill(MSG.err.tooBig, formatInt(MAX_OUTPUT_CHARS)));
         if (err instanceof RangeError) return failure(null, MSG.err.tooDeep);
         throw err;
```
