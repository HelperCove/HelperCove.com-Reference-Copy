# grammar-checker source diff (step3)
Only src/grammar-checker.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/grammar-checker.html
+++ after/src/grammar-checker.html
@@ -494,11 +494,40 @@
      * WHY: links and addresses are not prose words and would flood the issue list.
      */
-    // [PERF] One regex pass, linear in the text length, capped by MAX_CHARS.
-    // [SECURITY] Fixed regex without nested quantifiers; input is user text, output is positions only.
+    // [PERF] URLs: one regex pass. Emails: one scan outward from each "@"; runs never overlap, so linear in the text length, capped by MAX_CHARS.
+    // [SECURITY] Fixed regex without nested quantifiers; email part uses no regex backtracking; input is user text, output is positions only.
     function skipRanges(text) {
       const rs = [];
-      const re = /https?:\/\/[^\s<>"']+|www\.[^\s<>"']+|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
+      const re = /https?:\/\/[^\s<>"']+|www\.[^\s<>"']+/g;
       let m;
       while ((m = re.exec(text))) rs.push([m.index, m.index + m[0].length]);
+      const isLocal = /[A-Za-z0-9._%+-]/;
+      const isDom = /[A-Za-z0-9.-]/;
+      const isLetter = /[A-Za-z]/;
+      let floor = 0;
+      let at = text.indexOf("@", 0);
+      while (at !== -1) {
+        let s = at;
+        while (s > floor && isLocal.test(text.charAt(s - 1))) s--;
+        let e = at + 1;
+        while (e < text.length && isDom.test(text.charAt(e))) e++;
+        if (s < at && e > at + 1) {
+          const d = text.slice(at + 1, e);
+          const lc = [];
+          for (let i = 0; i < d.length; i++) lc.push(isLetter.test(d.charAt(i)) ? (i ? lc[i - 1] : 0) + 1 : 0);
+          let end = -1;
+          for (let k = d.length; k >= 1; k--) {
+            const n = lc[k - 1];
+            const p = k - n - 1;
+            if (n >= 2 && p >= 1 && d.charAt(p) === ".") { end = at + 1 + k; break; }
+          }
+          if (end !== -1) {
+            rs.push([s, end]);
+            floor = end;
+            at = text.indexOf("@", end);
+            continue;
+          }
+        }
+        at = text.indexOf("@", at + 1);
+      }
       return rs;
     }
```
