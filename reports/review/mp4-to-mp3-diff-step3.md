# mp4-to-mp3 source diff (step3)
Only src/mp4-to-mp3.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/mp4-to-mp3.html
+++ after/src/mp4-to-mp3.html
@@ -1301,4 +1301,5 @@
         stopPlayback();
         state.busy = "wav";
+        state.cancel = false;
         updateControls();
         setExportStatus(MSG.renderWav);
@@ -1306,12 +1307,15 @@
         try {
           var rendered = await renderSelection();
+          if (state.cancel) { setExportStatus(MSG.cancelled); return; }
           var wav = encodeWav({ channels: [rendered.left, rendered.right] }, TARGET_SAMPLE_RATE);
+          if (state.cancel) { setExportStatus(MSG.cancelled); return; }
           var name = exportBaseName(new Date()) + ".wav";
           triggerDownload(new Blob([wav], { type: "audio/wav" }), name);
           setExportStatus(fill(MSG.saved, { name: name, size: formatBytes(wav.length) }));
         } catch (err) {
-          setExportStatus(MSG.wavFailed);
+          setExportStatus(state.cancel ? MSG.cancelled : MSG.wavFailed);
         } finally {
           state.busy = null;
+          state.cancel = false;
           updateControls();
         }
```
