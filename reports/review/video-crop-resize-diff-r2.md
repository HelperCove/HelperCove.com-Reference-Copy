# video-crop-resize source diff (r2)
Only src/video-crop-resize.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/video-crop-resize.html
+++ after/src/video-crop-resize.html
@@ -1979,5 +1979,5 @@
           } catch (audioErr) {
             // S2-5: any non-validation failure of an audio export (setup, start or audio phase) retries once as a silent export with the AUDIO_DROPPED note.
-            if (!(state.source && state.source.hasAudio) || abort.signal.aborted || (audioErr && audioErr.name === "AbortError") || audioErr instanceof EngineError) throw audioErr;
+            if (!(state.source && state.source.hasAudio) || abort.signal.aborted || (audioErr && audioErr.name === "AbortError") || (audioErr && audioErr.name === "EngineError")) throw audioErr;
             result = await runOnce(false);
           }
```
