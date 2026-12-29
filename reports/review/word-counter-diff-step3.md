# word-counter source diff (step3)
Only src/word-counter.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/word-counter.html
+++ after/src/word-counter.html
@@ -437,5 +437,5 @@
      */
     function clampWpm(value, min, max, fallback) {
-      let n = typeof value === "number" ? value : parseFloat(value);
+      let n = typeof value === "string" && value.trim() === "" ? NaN : Number(value);
       if (!isFinite(n)) n = fallback;
       n = Math.round(n);
@@ -999,5 +999,5 @@
     (function hideWebOnlyOnFile() {
       if (location.protocol !== "file:") return;
-      document.querySelectorAll("[data-web-only]").forEach(function (el) { el.hidden = true; });
+      document.querySelectorAll("[data-web-only]").forEach(function (node) { node.hidden = true; });
       document.querySelectorAll(".brand, a[data-category]").forEach(function (a) { a.removeAttribute("href"); });
     })();
```
