# case-converter source diff (step3)
Only src/case-converter.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/case-converter.html
+++ after/src/case-converter.html
@@ -380,5 +380,5 @@
       s = s.normalize("NFKD").replace(/\p{M}+/gu, "");
       s = s.replace(/([a-z0-9])([A-Z])/g, "$1 $2");
-      s = s.replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2");
+      s = s.replace(/([A-Z])(?=[A-Z][a-z])/g, "$1 ");
       s = s.replace(/([A-Za-z])([0-9])/g, "$1 $2");
       s = s.replace(/([0-9])([A-Za-z])/g, "$1 $2");
@@ -428,7 +428,20 @@
      */
     function splitAffixes(word) {
-      var m = String(word).match(/^([^\p{L}\p{N}]*)([\s\S]*?)([^\p{L}\p{N}]*)$/u);
-      if (!m) return { prefix: "", core: word, suffix: "" };
-      return { prefix: m[1], core: m[2], suffix: m[3] };
+      var chars = Array.from(String(word));
+      var isCore = /[\p{L}\p{N}]/u;
+      var first = -1;
+      var last = -1;
+      for (var i = 0; i < chars.length; i++) {
+        if (isCore.test(chars[i])) {
+          if (first < 0) first = i;
+          last = i;
+        }
+      }
+      if (first < 0) return { prefix: chars.join(""), core: "", suffix: "" };
+      return {
+        prefix: chars.slice(0, first).join(""),
+        core: chars.slice(first, last + 1).join(""),
+        suffix: chars.slice(last + 1).join("")
+      };
     }
 
@@ -455,5 +468,5 @@
         }
         var lower = seg.toLowerCase();
-        var isSmall = !!SMALL_WORDS[lower];
+        var isSmall = Object.prototype.hasOwnProperty.call(SMALL_WORDS, lower);
         var segForce = forceCap && segIndex === 0;
         if (isSmall && !segForce && (segIndex > 0 || segments.length === 1)) out += lower;
```
