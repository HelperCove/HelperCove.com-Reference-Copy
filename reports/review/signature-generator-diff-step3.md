# signature-generator source diff (step3)
Only src/signature-generator.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/signature-generator.html
+++ after/src/signature-generator.html
@@ -1011,5 +1011,5 @@
       if (evt.button !== undefined && evt.button !== 0 && evt.pointerType === "mouse") return;
       evt.preventDefault();
-      if (state.strokes.length >= MAX_STROKES) {
+      if (state.strokes.length >= MAX_STROKES || state.pointCount >= MAX_POINTS) {
         setStatus(MSG.limitHit, "err");
         return;
```
