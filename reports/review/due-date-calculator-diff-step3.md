# due-date-calculator source diff (step3)
Only src/due-date-calculator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/due-date-calculator.html
+++ after/src/due-date-calculator.html
@@ -870,6 +870,7 @@
      */
     function legacyCopy(text) {
+      let ta = null;
       try {
-        const ta = document.createElement("textarea");
+        ta = document.createElement("textarea");
         ta.value = text;
         ta.setAttribute("readonly", "");
@@ -878,9 +879,9 @@
         document.body.appendChild(ta);
         ta.select();
-        const ok = typeof document.execCommand === "function" && document.execCommand("copy");
-        ta.remove();
-        return Boolean(ok);
+        return Boolean(typeof document.execCommand === "function" && document.execCommand("copy"));
       } catch (err) {
         return false;
+      } finally {
+        if (ta) ta.remove();
       }
     }
```
