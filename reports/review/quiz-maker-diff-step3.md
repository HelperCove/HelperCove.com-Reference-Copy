# quiz-maker source diff (step3)
Only src/quiz-maker.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/quiz-maker.html
+++ after/src/quiz-maker.html
@@ -144,8 +144,9 @@
     #printArea{display:none}
     @media print{
+      @page{margin:12mm}
       body{background:#ffffff;color:#000000}
       body > *:not(#printArea){display:none!important}
       #printArea{display:block}
-      #printArea pre{white-space:pre-wrap;overflow-wrap:anywhere;font:11pt/1.4 "Courier New",Courier,monospace;margin:0;page-break-after:always;break-after:page}
+      #printArea pre{white-space:pre-wrap;overflow-wrap:anywhere;font:10pt/1.4 "Courier New",Courier,monospace;margin:0;page-break-after:always;break-after:page}
       #printArea pre:last-child{page-break-after:auto;break-after:auto}
     }
@@ -1073,5 +1074,5 @@
       const contHead = [];
       wrapLine(fmt(MSG.continuedHeading, { title: title }), maxChars).forEach(function (t) { contHead.push({ text: t, kind: "head" }); });
-      wrapLine(meta.versionLine, maxChars).forEach(function (t) { contHead.push({ text: t, kind: "meta" }); });
+      if (meta.versionLine) wrapLine(meta.versionLine, maxChars).forEach(function (t) { contHead.push({ text: t, kind: "meta" }); });
       const body = [];
       content.forEach(function (e) { wrapLine(e.text, maxChars).forEach(function (t) { body.push({ text: t, kind: e.kind }); }); });
@@ -1133,5 +1134,5 @@
         pushVersionPages(pages, {
           kind: "student", version: version.label, versionLabel: version.label,
-          footerText: fmt(MSG.footerVersion, { v: version.label }), versionLine: vLine,
+          footerText: fmt(MSG.footerVersion, { v: version.label }), versionLine: multiple ? vLine : "",
           head: head
         }, content, title, maxLines, maxChars);
@@ -1508,12 +1509,17 @@
       /**
        * Add a new page and reset the cursor to the top margin.
+       * @param {boolean} [continued] - true on overflow pages of a student quiz: draws the "Title (continued)" heading.
        * @returns {object} the new pdf-lib page.
        * EDGE: records the active footer label for this page.
        * WHY: every page needs its version or answer key footer.
        */
-      function newPage() {
+      function newPage(continued) {
         page = doc.addPage(size);
         y = H - M;
         pageFooters.push(currentFooter);
+        if (continued && kind === "quiz") {
+          page.drawText(winAnsiSafe(fmt(MSG.continuedHeading, { title: quiz.title })).replace(/\n/g, " ").slice(0, 90), { x: M, y: y - 11, size: 11, font: bold, color: black });
+          y -= 11 * LEAD + 6;
+        }
         return page;
       }
@@ -1529,9 +1535,9 @@
         blocks.forEach(function (rawOps) {
           const block = prepBlock(rawOps);
-          if (block.height <= fullPage && y - block.height < bottomLimit) newPage();
+          if (block.height <= fullPage && y - block.height < bottomLimit) newPage(true);
           block.draw.forEach(function (op) {
             if (op.t === "space") { y -= op.h; return; }
             if (op.t === "pair") {
-              if (y - op.size * LEAD < bottomLimit) newPage();
+              if (y - op.size * LEAD < bottomLimit) newPage(true);
               if (op.left) page.drawText(op.left, { x: M, y: y - op.size, size: op.size, font: font, color: black });
               if (op.right) page.drawText(op.right, { x: op.xRight, y: y - op.size, size: op.size, font: font, color: black });
@@ -1539,5 +1545,5 @@
               return;
             }
-            if (y - op.size * LEAD < bottomLimit) newPage();
+            if (y - op.size * LEAD < bottomLimit) newPage(true);
             if (op.text) page.drawText(op.text, { x: op.x, y: y - op.size, size: op.size, font: op.bold ? bold : font, color: black });
             y -= op.size * LEAD;
```
