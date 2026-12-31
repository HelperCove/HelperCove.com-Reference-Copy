# pdf-annotator source diff (step3)
Only src/pdf-annotator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/pdf-annotator.html
+++ after/src/pdf-annotator.html
@@ -460,5 +460,5 @@
       textReady: "Selectable text layer ready.",
       textNone: "No text layer (scanned page): highlights become rectangles",
-      textNoneShort: "No text layer found (scanned pages): highlights become rectangles.",
+      textNoneShort: "No text layer found (scanned pages): highlights become drawn rectangles.",
       noAnnotations: "No annotations yet.",
       drawing: "Building page ",
@@ -1420,5 +1420,5 @@
        * @param {string} text - text to draw.
        * @param {{x:number,y:number,w:number,h:number}} box - pixel box.
-       * @param {number} fontPx - largest font size in pixels.
+       * @param {number} fontPx - kept for callers; the spec limits (min 7, max box height x 0.62, in points) set the size.
        * @param {string} color - fill colour.
        * @param {number} unit - pixels per PDF point.
@@ -1434,5 +1434,6 @@
         ctx.clip();
         var meas = makeMeasure(ctx);
-        var lay = layoutTextBox(text, box.w, box.h, meas, { minFont: Math.max(5, 6 * (unit || 1)), maxFont: Math.max(6, fontPx) });
+        var u = Number(unit) > 0 ? Number(unit) : 1;
+        var lay = layoutTextBox(text, box.w, box.h, meas, { minFont: 7 * u, maxFont: Math.max(7 * u, box.h * 0.62) });
         ctx.fillStyle = color;
         ctx.textBaseline = "alphabetic";
@@ -1772,4 +1773,5 @@
           if (token !== textToken) return;
           var frag = document.createDocumentFragment();
+          var mctx = document.createElement("canvas").getContext("2d");
           var count = 0;
           var items = (tc && tc.items) || [];
@@ -1786,5 +1788,13 @@
             span.style.left = tx[4] + "px";
             span.style.top = (tx[5] - fontHeight) + "px";
-            if (Math.abs(angle) > 0.01) span.style.transform = "rotate(" + angle + "rad)";
+            span.style.fontFamily = "sans-serif";
+            var tf = Math.abs(angle) > 0.01 ? "rotate(" + angle + "rad)" : "";
+            var advance = Number(item.width) * Number(vp.scale);
+            if (advance > 0 && isFinite(advance)) {
+              mctx.font = fontHeight + "px sans-serif";
+              var natural = mctx.measureText(item.str).width;
+              if (natural > 0) tf += " scaleX(" + clampNum(advance / natural, 0.2, 5) + ")";
+            }
+            if (tf) span.style.transform = tf;
             frag.appendChild(span);
             count++;
@@ -1830,11 +1840,12 @@
        * Store a snapshot of one page's annotations for undo.
        * @param {number} page - page number.
+       * @param {string} [snap] - JSON snapshot to store instead of the current page state (used when a drag already changed the data).
        * @returns {void}
        * EDGE: stack is capped at MAX_UNDO; redo stack is cleared.
        * WHY: every change can be undone per page.
        */
-      function pushUndo(page) {
+      function pushUndo(page, snap) {
         if (!undoStacks[page]) undoStacks[page] = [];
-        undoStacks[page].push(JSON.stringify(annotations.filter(function (a) { return (Number(a.page) || 1) === page; })));
+        undoStacks[page].push(typeof snap === "string" ? snap : JSON.stringify(annotations.filter(function (a) { return (Number(a.page) || 1) === page; })));
         if (undoStacks[page].length > MAX_UNDO) undoStacks[page].shift();
         redoStacks[page] = [];
@@ -1909,5 +1920,6 @@
         selId = a.id;
         if (a.type === "note" || a.type === "text") noteText.value = a.text || "";
-        setStatus(editStatusEl, "Added " + typeLabel(a) + ".", "ok");
+        if (isTextTool(a.type) && !hasText) setStatus(editStatusEl, MSG_SCANNED_DRAW + TOOL_NAMES[a.type].toLowerCase() + " was drawn.", "ok");
+        else setStatus(editStatusEl, "Added " + typeLabel(a) + ".", "ok");
         refreshList();
         redrawOverlay();
@@ -2257,5 +2269,7 @@
           return;
         }
-        pushUndo(currentPage);
+        var before = JSON.stringify(annotations.filter(onCurrentPage).map(function (a) { return a.id === d.orig.id ? d.orig : a; }));
+        var after = JSON.stringify(annotations.filter(onCurrentPage));
+        if (before !== after) pushUndo(currentPage, before);
         refreshList();
         redrawOverlay();
```
