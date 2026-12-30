# html-to-pdf-converter source diff (r2)
Only src/html-to-pdf-converter.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/html-to-pdf-converter.html
+++ after/src/html-to-pdf-converter.html
@@ -314,5 +314,5 @@
 function skipRawElement(lower, from, name) {
   var at = lower.indexOf("</" + name, from);
-  while (at >= 0 && /[^\s\/>]/.test(lower.charAt(at + 2 + name.length))) at = lower.indexOf("</" + name, at + 1);
+  while (at >= 0 && /[^ \t\n\f\r\/>]/.test(lower.charAt(at + 2 + name.length))) at = lower.indexOf("</" + name, at + 1);
   if (at < 0) return lower.length;
   var gt = lower.indexOf(">", at);
@@ -339,5 +339,5 @@
     while (j < n) { ch = lower.charAt(j); if (q) { if (ch === q) q = ""; } else if (ch === "\"" || ch === "'") q = ch; else if (ch === ">") break; j++; }
     end = j < n ? j + 1 : n;
-    if (!m[1] && (m[2] === "script" || m[2] === "style" || m[2] === "title") && !/\/\s*$/.test(lower.slice(lt, j))) { i = skipRawElement(lower, end, m[2]); continue; }
+    if (!m[1] && (m[2] === "script" || m[2] === "style" || m[2] === "title")) { i = skipRawElement(lower, end, m[2]); continue; }
     if (m[2] === name) {
       if (m[1] === "/") { depth--; if (depth === 0) return end; }
```
