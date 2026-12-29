# screen-recorder source diff (step3)
Only src/screen-recorder.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/screen-recorder.html
+++ after/src/screen-recorder.html
@@ -372,4 +372,6 @@
     const MAX_WAV_SECONDS = 600;         // [LIMIT] WAV audio export cap, seconds (10 min)
     const LONG_WARN_SECONDS = 30 * 60;   // [LIMIT] warn after 30 min, seconds
+    const MAX_RECORD_BYTES = 1610612736; // [LIMIT] recording stops safely at 1.5 GiB held in memory (about 50 min at 4 Mbps)
+    const MAX_WAV_SOURCE_SECONDS = 900;  // [LIMIT] audio export decodes only recordings up to 15 min (decoded audio is large)
     const VIDEO_BITRATE = 4000000;       // [LIMIT] requested video bitrate, bits per second (4 Mbps)
     const FPS_OPTIONS = [30, 15];
@@ -421,4 +423,6 @@
       audioSaved: "Audio saved to downloads as 16-bit WAV.",
       audioTooLong: "Audio export is limited to 10 minutes. Shorten the trim range first.",
+      audioSourceTooLong: "Audio export works on recordings up to 15 minutes. Download the video instead.",
+      memoryCap: "The recording reached the memory limit and was stopped. Your recording so far is ready to download.",
       audioFailed: "This recording's audio could not be decoded in this browser. Download the video file instead.",
       errNotAllowed: "Permission was not granted. Allow screen or camera access in your browser, then try again.",
@@ -793,5 +797,6 @@
       audioCtx: null, screenVideo: null, cameraVideo: null, bubbleLive: false, bubbleRaf: null, bubbleDraw: null,
       startedAt: 0, pausedTotalMs: 0, pauseStart: null, finalElapsed: 0, timerId: null, levelRaf: null, warned: false,
-      previewCamStream: null, media: null, downloading: false, audioBusy: false
+      previewCamStream: null, media: null, downloading: false, audioBusy: false,
+      chunkBytes: 0, previewPending: false, previewToken: 0
     };
 
@@ -964,4 +969,5 @@
      */
     function stopPreviewCamera() {
+      state.previewToken++; // invalidates a preview request still waiting for permission
       if (!state.previewCamStream) return;
       stopStream(state.previewCamStream);
@@ -1040,7 +1046,14 @@
         return;
       }
+      if (state.previewPending) return;
+      state.previewPending = true;
+      var token = ++state.previewToken;
       try {
         var fps = Number(els.fpsSelect.value) || 30;
         var stream = await navigator.mediaDevices.getUserMedia(cameraConstraints(fps));
+        if (token !== state.previewToken || state.recording || state.starting) {
+          stopStream(stream); // stale result: a mode change, start or cleanup happened while waiting
+          return;
+        }
         state.previewCamStream = stream;
         els.previewVideo.hidden = false;
@@ -1053,4 +1066,6 @@
       } catch (e) {
         showError(errorMessage(e && e.name));
+      } finally {
+        state.previewPending = false;
       }
     }
@@ -1304,4 +1319,5 @@
       stopPreviewCamera();
       var acquired = [];
+      state.acquired = acquired; // same array: a failed attempt releases every stream acquired so far
       try {
         var mode = getMode();
@@ -1390,9 +1406,18 @@
         state.mime = mime;
         state.chunks = [];
+        state.chunkBytes = 0;
         var options = mime ? { mimeType: mime, videoBitsPerSecond: VIDEO_BITRATE } : { videoBitsPerSecond: VIDEO_BITRATE };
         var recorder;
         try { recorder = new MediaRecorder(recordStream, options); } catch (e) { recorder = new MediaRecorder(recordStream); }
         state.recorder = recorder;
-        recorder.ondataavailable = function (ev) { if (ev && ev.data && ev.data.size > 0) state.chunks.push(ev.data); };
+        recorder.ondataavailable = function (ev) {
+          if (!ev || !ev.data || ev.data.size <= 0) return;
+          state.chunks.push(ev.data);
+          state.chunkBytes += ev.data.size;
+          if (state.chunkBytes >= MAX_RECORD_BYTES && state.recording && !state.stopping) {
+            setInfo(MSG.memoryCap);
+            stopRecording();
+          }
+        };
         recorder.onerror = function () {
           notes.push(MSG.noteRecorder);
@@ -1819,11 +1844,13 @@
       if (!range.ok) { setDownloadStatus(range.message); return; }
       if (range.length > MAX_WAV_SECONDS) { setDownloadStatus(MSG.audioTooLong); return; }
+      if (state.media.duration > MAX_WAV_SOURCE_SECONDS) { setDownloadStatus(MSG.audioSourceTooLong); return; }
       state.audioBusy = true;
       els.downloadAudioBtn.disabled = true;
       setDownloadStatus(MSG.audioDecoding);
+      var ctx = null;
       try {
         var AC = window.AudioContext || window.webkitAudioContext;
         if (!AC) throw new Error("no audio");
-        var ctx = new AC();
+        ctx = new AC();
         var arr = await state.media.blob.arrayBuffer();
         var buf = await new Promise(function (resolve, reject) {
@@ -1844,4 +1871,5 @@
         setDownloadStatus(MSG.audioFailed);
       } finally {
+        try { if (ctx && ctx.state !== "closed" && ctx.close) ctx.close(); } catch (e3) { /* closed */ }
         state.audioBusy = false;
         els.downloadAudioBtn.disabled = false;
```
