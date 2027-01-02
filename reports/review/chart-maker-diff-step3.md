# chart-maker source diff (step3)
Only src/chart-maker.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/chart-maker.html
+++ after/src/chart-maker.html
@@ -385,9 +385,9 @@
      * @param {string} s - raw text (user data allowed).
      * @returns {string} text with & < > " ' replaced by XML entities.
-     * EDGE: null or undefined becomes an empty string.
+     * EDGE: null or undefined becomes an empty string; XML-illegal control characters (U+0000-0008, 000B, 000C, 000E-001F, FFFE, FFFF) are dropped.
      * WHY: every user string in the SVG passes through this one function before it enters SVG text.
      */
     function esc(s) {
-      return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
+      return String(s == null ? "" : s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
     }
 
@@ -896,10 +896,10 @@
         for (const t of yt) {
           const y = sy(t);
-          out.push('<line x1="' + M.left + '" y1="' + y.toFixed(1) + '" x2="' + (M.left + pw) + '" y2="' + y.toFixed(1) + '" stroke="#dddddd" stroke-width="1"/>');
+          if (cfg.grid) out.push('<line x1="' + M.left + '" y1="' + y.toFixed(1) + '" x2="' + (M.left + pw) + '" y2="' + y.toFixed(1) + '" stroke="#dddddd" stroke-width="1"/>');
           out.push('<text x="' + (M.left - 6) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" ' + font + ' font-size="11" fill="#555555">' + esc(fmt(t)) + "</text>");
         }
         for (const t of xt) {
           const x = sx(t);
-          out.push('<line x1="' + x.toFixed(1) + '" y1="' + M.top + '" x2="' + x.toFixed(1) + '" y2="' + (M.top + ph) + '" stroke="#dddddd" stroke-width="1"/>');
+          if (cfg.grid) out.push('<line x1="' + x.toFixed(1) + '" y1="' + M.top + '" x2="' + x.toFixed(1) + '" y2="' + (M.top + ph) + '" stroke="#dddddd" stroke-width="1"/>');
           out.push('<text x="' + x.toFixed(1) + '" y="' + (M.top + ph + 18) + '" text-anchor="middle" ' + font + ' font-size="11" fill="#555555">' + esc(fmt(t)) + "</text>");
         }
@@ -928,5 +928,5 @@
         for (const t of ticks) {
           const x = sx(t);
-          out.push('<line x1="' + x.toFixed(1) + '" y1="' + M.top + '" x2="' + x.toFixed(1) + '" y2="' + (M.top + ph) + '" stroke="#dddddd" stroke-width="1"/>');
+          if (cfg.grid && t !== 0) out.push('<line x1="' + x.toFixed(1) + '" y1="' + M.top + '" x2="' + x.toFixed(1) + '" y2="' + (M.top + ph) + '" stroke="#dddddd" stroke-width="1"/>');
           out.push('<text x="' + x.toFixed(1) + '" y="' + (M.top + ph + 18) + '" text-anchor="middle" ' + font + ' font-size="11" fill="#555555">' + esc(fmt(t)) + "</text>");
         }
@@ -1215,5 +1215,5 @@
       const insertSvg = function (svgText) {
         const doc = new DOMParser().parseFromString(svgText, "image/svg+xml");
-        if (!doc || !doc.documentElement || doc.documentElement.nodeName === "parsererror") return false;
+        if (!doc || !doc.documentElement || doc.documentElement.nodeName !== "svg" || doc.querySelector("parsererror")) return false;
         const node = document.importNode(doc.documentElement, true);
         $("chart-host").replaceChildren(node);
```
