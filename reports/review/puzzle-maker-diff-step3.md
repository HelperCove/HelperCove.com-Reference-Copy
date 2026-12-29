# puzzle-maker source diff (step3)
Only src/puzzle-maker.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/puzzle-maker.html
+++ after/src/puzzle-maker.html
@@ -612,5 +612,5 @@
       let startSize;
       if (explicit) {
-        startSize = parseInt(o.gridSize, 10);
+        startSize = Number(o.gridSize);
         if (!(Number.isInteger(startSize) && startSize >= WS_MIN_GRID && startSize <= WS_MAX_GRID)) return { error: MSG.gridRangeWs };
       } else {
@@ -753,5 +753,5 @@
      */
     function parseCrosswordRows(rows, size) {
-      const N = parseInt(size, 10);
+      const N = Number(size);
       if (!(Number.isInteger(N) && N >= CW_MIN_GRID && N <= CW_MAX_GRID)) return { error: MSG.cwGridRange };
       if (!Array.isArray(rows)) return { error: MSG.cwNoRows };
@@ -1533,5 +1533,5 @@
       // #cwSize change -> resizes rows, rebuilds inputs, calls refreshCw; trim message in #cwMsg.
       $("cwSize").addEventListener("change", () => {
-        const N = parseInt($("cwSize").value, 10);
+        const N = Number($("cwSize").value);
         if (!(Number.isInteger(N) && N >= CW_MIN_GRID && N <= CW_MAX_GRID)) { setStatus("cwMsg", MSG.cwGridRange, "err"); $("cwSize").value = String(state.cw.size); return; }
         state.cw.size = N;
```
