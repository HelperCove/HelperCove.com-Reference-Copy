# voice-changer source diff (step3)
Only src/voice-changer.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/voice-changer.html
+++ after/src/voice-changer.html
@@ -1081,4 +1081,6 @@
         mediaStream: null,
         recordTimer: null,
+        recordSession: 0,
+        micPending: false,
         loadToken: 0,
         audioCtx: null,
@@ -1287,6 +1289,6 @@
         processBtn.disabled = state.processing || state.recording || !hasInput;
         cancelBtn.hidden = !state.processing;
-        clearBtn.disabled = !hasInput && !hasResult && !state.processing && !state.recording;
-        recordBtn.disabled = state.recording || state.processing;
+        clearBtn.disabled = !hasInput && !hasResult && !state.processing && !state.recording && !state.micPending;
+        recordBtn.disabled = state.recording || state.processing || state.micPending;
         stopRecordBtn.disabled = !state.recording;
         playInBtn.disabled = !hasInput;
@@ -1543,4 +1545,5 @@
       function acceptInputAudio(audioBuffer, name) {
         if (state.playKind) stopPlayback();
+        if (state.processing) cancelJob();
         resetOutput();
         state.inputBuffer = audioBuffer;
@@ -1616,11 +1619,30 @@
 
       /**
+       * Drop the current or pending recording session without keeping any audio (Clear and pagehide).
+       * @returns {void}
+       * EDGE: a microphone request still waiting for permission is invalidated, so a later grant is stopped at once; recorder handlers are detached so a late onstop cannot reload the clip.
+       * WHY: Clear and pagehide must leave no open microphone and no stale clip.
+       */
+      function discardRecording() {
+        state.recordSession++;
+        state.micPending = false;
+        const rec = state.mediaRecorder;
+        if (rec) {
+          rec.onstop = null;
+          rec.ondataavailable = null;
+          rec.onerror = null;
+          try { if (rec.state !== "inactive") rec.stop(); } catch (e) { /* already stopped */ }
+        }
+        finishRecording();
+      }
+
+      /**
        * Handler for #recordBtn -> ask for the microphone and start one recording.
        * @returns {Promise<void>} sets recording state or an inline error.
-       * EDGE: missing API, denied permission and recorder errors show plain messages; auto-stops at 5 minutes.
+       * EDGE: missing API, denied permission and recorder errors show plain messages; auto-stops at 5 minutes; a second click while permission is pending is ignored; a grant that arrives after Clear or pagehide is stopped.
        * WHY: the spec requests permission only on the Record click and keeps the clip in memory.
        */
       async function startRecording() {
-        if (state.recording || state.processing) return;
+        if (state.recording || state.processing || state.micPending) return;
         setError("");
         setReady("");
@@ -1629,12 +1651,20 @@
           return;
         }
+        const session = ++state.recordSession;
+        state.micPending = true;
+        updateButtons();
         let stream;
         try {
           stream = await navigator.mediaDevices.getUserMedia({ audio: true });
         } catch (e) {
-          setError(MSG.MIC_DENIED);
+          if (session === state.recordSession) {
+            state.micPending = false;
+            updateButtons();
+            setError(MSG.MIC_DENIED);
+          }
           return;
         }
-        if (state.recording) { stopStream(stream); return; }
+        if (session !== state.recordSession || state.recording) { stopStream(stream); return; }
+        state.micPending = false;
         let rec;
         try {
@@ -1657,4 +1687,5 @@
         };
         rec.onstop = function () {
+          if (session !== state.recordSession) { stopStream(stream); return; }
           finishRecording();
           const blob = new Blob(chunks, { type: rec.mimeType || "audio/webm" });
@@ -1857,5 +1888,5 @@
         stopPlayback();
         cancelJob();
-        if (state.recording) stopRecording();
+        discardRecording();
         resetOutput();
         state.inputBuffer = null;
@@ -1902,5 +1933,5 @@
       window.addEventListener("pagehide", function () {
         stopPlayback();
-        if (state.recording) stopRecording();
+        discardRecording();
         cancelJob();
       });
```
