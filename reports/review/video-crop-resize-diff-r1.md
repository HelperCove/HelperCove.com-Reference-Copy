# video-crop-resize source diff (r1)
Only src/video-crop-resize.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/video-crop-resize.html
+++ after/src/video-crop-resize.html
@@ -1978,6 +1978,6 @@
             result = await runOnce(true);
           } catch (audioErr) {
-            // S2-5: an audio-phase failure retries once as a silent export with the AUDIO_DROPPED note.
-            if (!audioStarted || abort.signal.aborted) throw audioErr;
+            // S2-5: any non-validation failure of an audio export (setup, start or audio phase) retries once as a silent export with the AUDIO_DROPPED note.
+            if (!(state.source && state.source.hasAudio) || abort.signal.aborted || (audioErr && audioErr.name === "AbortError") || audioErr instanceof EngineError) throw audioErr;
             result = await runOnce(false);
           }
```
