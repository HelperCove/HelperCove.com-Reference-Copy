# audio-cutter source diff (r2)
Only src/audio-cutter.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/audio-cutter.html
+++ after/src/audio-cutter.html
@@ -1409,4 +1409,5 @@
           els.fadeHint.textContent = "";
         }
+        if (preview.rendering && !state.exporting) preview.token++;
         stopClipPlayback(true);
         syncEditor();
@@ -1430,4 +1431,5 @@
         clip.gainDb = v;
         els.fadeHint.textContent = v !== Number(value) ? MSG.gainAdjusted : "";
+        if (preview.rendering && !state.exporting) preview.token++;
         stopClipPlayback(true);
         syncEditor();
```
