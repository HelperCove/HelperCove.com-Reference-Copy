# xml-formatter-validator source diff (r2)
Only src/xml-formatter-validator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/xml-formatter-validator.html
+++ after/src/xml-formatter-validator.html
@@ -877,5 +877,6 @@
       if (kids.length === 0) return pad + tag + "/>";
       if (isTextOnly(kids)) {
-        return pad + tag + ">" + kids.map(function (c) { return escapeText(c.value); }).join("") + "</" + el.name + ">";
+        const textOut = kids.map(function (c) { spendOutput(c.value.length); const e = escapeText(c.value); spendOutput(e.length); return e; }).join("");
+        return pad + tag + ">" + textOut + "</" + el.name + ">";
       }
       const lines = [pad + tag + ">"];
@@ -884,5 +885,7 @@
         if (c.type !== "element") spendOutput(childPad.length + (c.value || "").length + (c.target || "").length + 8);
         if (c.type === "text") {
-          lines.push(childPad + escapeText(c.value.trim()));
+          const te = escapeText(c.value.trim());
+          spendOutput(te.length);
+          lines.push(childPad + te);
         } else if (c.type === "comment") {
           lines.push(childPad + "<!--" + c.value + "-->");
```
