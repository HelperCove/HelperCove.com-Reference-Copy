# audio-noise-remover source diff (r1)
Only src/audio-noise-remover.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/audio-noise-remover.html
+++ after/src/audio-noise-remover.html
@@ -1325,4 +1325,5 @@
         recPending: false,
         recStartedAt: 0,
+        recDeadline: 0,
         recBytes: 0,
         cleanJob: 0,
@@ -1686,4 +1687,5 @@
         const stream = state.recStream;
         state.recStream = null;
+        if (state.recDeadline) { clearTimeout(state.recDeadline); state.recDeadline = 0; }
         stopTracks(stream);
       }
@@ -1759,4 +1761,9 @@
           };
           rec.start(RECORD_SLICE_MS);
+          /* Independent 300 s deadline: bound to this session, so it works even if no data callback fires. */
+          state.recDeadline = setTimeout(function () {
+            state.recDeadline = 0;
+            if (session === state.recSession && state.recording) abortRecording(MSG.tooLong);
+          }, MAX_DURATION_S * 1000);
           state.recording = true;
           $("record-note").hidden = false;
@@ -1783,4 +1790,5 @@
         if (!state.recording || !state.recorder) return;
         state.recording = false;
+        if (state.recDeadline) { clearTimeout(state.recDeadline); state.recDeadline = 0; }
         $("record-note").hidden = true;
         try { state.recorder.stop(); } catch (err) { /* recorder already stopped */ }
```
