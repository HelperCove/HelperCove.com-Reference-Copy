# xml-formatter-validator source diff (step3)
Only src/xml-formatter-validator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/xml-formatter-validator.html
+++ after/src/xml-formatter-validator.html
@@ -284,4 +284,5 @@
         sameKey: "The attribute prefix and text key must be different.",
         jsonFailed: "Could not convert this document to JSON.",
+        tooDeep: "This document is nested too deeply to process. Flatten the structure and try again.",
         line: "Line {0}: {1}",
         bareAmp: "Invalid entity reference — '&' must start an entity such as &amp;.",
@@ -558,5 +559,5 @@
         pos = NAME_RE.lastIndex;
         const attrs = [];
-        const seen = {};
+        const seen = Object.create(null); // null prototype: an attribute named __proto__ is tracked like any other
         let selfClose = false;
         for (;;) {
@@ -1047,5 +1048,5 @@
       const text = textParts.join("").trim();
       if (el.attributes.length === 0 && elems.length === 0) return text;
-      const obj = {};
+      const obj = Object.create(null); // null prototype: XML names such as __proto__ stay ordinary own keys
       const prefix = opts.attrPrefix;
       /**
@@ -1108,5 +1109,5 @@
       if (textKey === attrPrefix) return failure(null, MSG.err.sameKey);
       const root = parsed.document.root;
-      const result = {};
+      const result = Object.create(null);
       result[root.name] = elementToJson(root, { attrPrefix: attrPrefix, textKey: textKey });
       let output;
@@ -1134,5 +1135,5 @@
      * @param {object} [options] - {action: "format"|"minify"|"validate"|"json", indent, attrPrefix}.
      * @returns {object} result from the chosen action, or failure() for an unknown action.
-     * EDGE: missing action means "format"; unknown actions return a message without a line.
+     * EDGE: missing action means "format"; unknown actions return a message without a line; a RangeError from very deep nesting returns the tooDeep failure.
      * WHY: one dispatch point so the controller and tests call the same path.
      */
@@ -1141,8 +1142,13 @@
       const action = options.action === undefined || options.action === null || options.action === "" ? "format" : String(options.action);
       if (ACTIONS.indexOf(action) < 0) return failure(null, msgFill(MSG.err.unknownAction, action));
-      if (action === "format") return formatXML(text, options);
-      if (action === "minify") return minifyXML(text);
-      if (action === "validate") return validateXML(text);
-      return convertXMLToJSON(text, options);
+      try {
+        if (action === "format") return formatXML(text, options);
+        if (action === "minify") return minifyXML(text);
+        if (action === "validate") return validateXML(text);
+        return convertXMLToJSON(text, options);
+      } catch (err) {
+        if (err instanceof RangeError) return failure(null, MSG.err.tooDeep);
+        throw err;
+      }
     }
     /* ===== ZONE 3 END ===== */
```
