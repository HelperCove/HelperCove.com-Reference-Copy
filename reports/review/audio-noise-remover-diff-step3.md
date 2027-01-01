# audio-noise-remover source diff (step3)
Only src/audio-noise-remover.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/audio-noise-remover.html
+++ after/src/audio-noise-remover.html
@@ -437,4 +437,5 @@
     const MP3_BITRATES = [128, 192, 256, 320];
     const DEFAULT_MP3_KBPS = 192;
+    const RECORD_SLICE_MS = 1000;
     const MIN_FLOOR_DB = -120;
     const MIN_PEAK_DB = -240;
@@ -1321,4 +1322,8 @@
         recChunks: [],
         recStream: null,
+        recSession: 0,
+        recPending: false,
+        recStartedAt: 0,
+        recBytes: 0,
         cleanJob: 0,
         decodeJob: 0,
@@ -1681,6 +1686,37 @@
         const stream = state.recStream;
         state.recStream = null;
+        stopTracks(stream);
+      }
+      /**
+       * Stop every track of a microphone stream.
+       * @param {MediaStream|null} stream - stream to release.
+       * @returns {void}
+       * EDGE: null or a stream without getTracks is ignored.
+       * WHY: a stale permission result must still turn the microphone indicator off.
+       */
+      function stopTracks(stream) {
         if (!stream || !stream.getTracks) return;
         stream.getTracks().forEach(function (track) { track.stop(); });
+      }
+      /**
+       * Drop the current recording session and release the microphone without loading audio.
+       * @param {string} [message] - optional error text to show (limit messages).
+       * @returns {void}
+       * EDGE: bumping recSession makes every late data or stop callback of the old recorder a no-op.
+       * WHY: Clear and the 5-minute / 100 MB caps must never hand stale or oversized audio to the decoder.
+       */
+      function abortRecording(message) {
+        state.recSession++;
+        state.recPending = false;
+        state.recording = false;
+        $("record-note").hidden = true;
+        const rec = state.recorder;
+        state.recorder = null;
+        state.recChunks = [];
+        state.recBytes = 0;
+        if (rec) { try { rec.stop(); } catch (err) { /* recorder already stopped */ } }
+        releaseStream();
+        if (message) showError(message);
+        updateControls();
       }
       /**
@@ -1691,28 +1727,36 @@
        */
       async function startRecording() {
-        if (state.busy !== "idle" || state.recording) return;
+        if (state.busy !== "idle" || state.recording || state.recPending) return;
         if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === "undefined") {
           showError(MSG.recordUnsupported);
           return;
         }
+        const session = ++state.recSession;
+        state.recPending = true;
         try {
           const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
+          if (session !== state.recSession) { stopTracks(stream); return; }
+          state.recPending = false;
           state.recStream = stream;
           state.recChunks = [];
+          state.recBytes = 0;
+          state.recStartedAt = Date.now();
           const rec = new MediaRecorder(stream);
           state.recorder = rec;
-          /** Collect recorded data as it arrives. @param {BlobEvent} ev - dataavailable event. @returns {void} */
-          rec.ondataavailable = function (ev) { if (ev.data && ev.data.size) state.recChunks.push(ev.data); };
+          /** Collect recorded data as it arrives and enforce the 5-minute and 100 MB caps. @param {BlobEvent} ev - dataavailable event. @returns {void} */
+          rec.ondataavailable = function (ev) {
+            if (session !== state.recSession) return;
+            if (ev.data && ev.data.size) { state.recChunks.push(ev.data); state.recBytes += ev.data.size; }
+            if (state.recBytes > MAX_FILE_BYTES) abortRecording(MSG.tooBig);
+            else if ((Date.now() - state.recStartedAt) / 1000 > MAX_DURATION_S) abortRecording(MSG.tooLong);
+          };
           /** Finish the recording when the recorder stops. @returns {void} */
-          rec.onstop = function () { finalizeRecording(); };
+          rec.onstop = function () { if (session === state.recSession) finalizeRecording(); };
           /** Show a plain message when the recorder fails. @returns {void} */
           rec.onerror = function () {
-            state.recording = false;
-            state.recorder = null;
-            releaseStream();
-            showError(MSG.recordFailed);
-            updateControls();
+            if (session !== state.recSession) return;
+            abortRecording(MSG.recordFailed);
           };
-          rec.start();
+          rec.start(RECORD_SLICE_MS);
           state.recording = true;
           $("record-note").hidden = false;
@@ -1720,4 +1764,6 @@
           updateControls();
         } catch (err) {
+          if (session !== state.recSession) return;
+          state.recPending = false;
           state.recording = false;
           state.recorder = null;
@@ -1924,12 +1970,5 @@
         state.decodeJob++;
         state.exportJob++;
-        if (state.recording) {
-          state.recording = false;
-          $("record-note").hidden = true;
-          if (state.recorder) { try { state.recorder.stop(); } catch (err) { /* recorder already stopped */ } }
-          state.recorder = null;
-          state.recChunks = [];
-          releaseStream();
-        }
+        abortRecording();
         stopPlayback(true);
         state.source = null;
```
