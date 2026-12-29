# audio-cutter source diff (r1)
Only src/audio-cutter.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/audio-cutter.html
+++ after/src/audio-cutter.html
@@ -1713,5 +1713,5 @@
           preview.rendering = false;
         }
-        if (renderToken !== preview.token || state.exporting) return;
+        if (renderToken !== preview.token || state.exporting) { if (!state.exporting) setExportStatus(MSG.previewStopped, ""); return; }
         const ctx = getAudioCtx();
         const src = ctx.createBufferSource();
@@ -1761,5 +1761,5 @@
        */
       async function exportWav() {
-        if (state.exporting) return;
+        if (state.exporting || preview.rendering) return;
         const info = projectInfo();
         if (!info.ok) { setExportStatus(info.message || MSG.addFirst, "err"); return; }
@@ -1791,5 +1791,5 @@
        */
       async function exportMp3() {
-        if (state.exporting) return;
+        if (state.exporting || preview.rendering) return;
         const info = projectInfo();
         if (!info.ok) { setExportStatus(info.message || MSG.addFirst, "err"); return; }
@@ -1834,4 +1834,6 @@
         els.previewBtn.disabled = !usable;
         if (!usable && preview.playing) stopPreview(false);
+        // [SECURITY] Any project edit while a preview renders makes that result stale: discard it.
+        if (preview.rendering && !state.exporting) preview.token++;
       }
 
```
