# subtitle-editor source diff (step3)
Only src/subtitle-editor.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/subtitle-editor.html
+++ after/src/subtitle-editor.html
@@ -548,5 +548,5 @@
      */
     function countChars(text) {
-      return String(text).replace(/<[^>]*>/g, "").replace(/[\r\n]/g, "").length;
+      return String(text).replace(/<[^<>]*>/g, "").replace(/[\r\n]/g, "").length;
     }
 
@@ -990,4 +990,6 @@
       if (state.undo.length > HISTORY_LIMIT) state.undo.shift();
       state.redo = [];
+      $("undo-btn").disabled = false;
+      $("redo-btn").disabled = true;
     }
 
@@ -1547,5 +1549,6 @@
      */
     function parseShiftInput() {
-      const sec = parseFloat($("shift-seconds").value);
+      const rawShift = $("shift-seconds").value.trim();
+      const sec = rawShift === "" ? NaN : Number(rawShift);
       if (!isFinite(sec) || sec === 0) {
         setStatus(MSG.shiftBad, "err");
```
