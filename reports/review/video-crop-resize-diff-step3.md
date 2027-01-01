# video-crop-resize source diff (step3)
Only src/video-crop-resize.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/video-crop-resize.html
+++ after/src/video-crop-resize.html
@@ -393,5 +393,5 @@
     const FORMATS = {
       mp4: { label: "MP4", ext: "mp4", mime: "video/mp4", videoCodecs: ["avc"], audioCodecs: ["aac"], defaultVideo: "avc", defaultAudio: "aac" },
-      webm: { label: "WebM", ext: "webm", mime: "video/webm", videoCodecs: ["vp9", "vp8"], audioCodecs: ["opus", "vorbis"], defaultVideo: "vp9", defaultAudio: "opus" }
+      webm: { label: "WebM", ext: "webm", mime: "video/webm", videoCodecs: ["vp9", "vp8"], audioCodecs: ["opus"], defaultVideo: "vp9", defaultAudio: "opus" }
     };
     // [SEC:messages]
@@ -456,4 +456,20 @@
 
     /**
+     * Map a ratio slug such as "9x16" to its key "9:16"; known keys and unknown values pass through.
+     * @param {string} ratioKey - ratio key or ratio slug.
+     * @returns {string} canonical ratio key when a slug matches, else the input.
+     * EDGE: inherited names such as "toString" pass through unchanged (hasRatio then rejects them).
+     * WHY: the spec test cases call cropRect and planCrop with slugs (L3 / S2-3).
+     */
+    function normalizeRatioKey(ratioKey) {
+      if (hasRatio(ratioKey)) return ratioKey;
+      if (typeof ratioKey !== "string") return ratioKey;
+      for (const key of Object.keys(RATIOS)) {
+        if (RATIOS[key].slug === ratioKey) return key;
+      }
+      return ratioKey;
+    }
+
+    /**
      * True when presetKey is a known size preset key.
      * @param {string} presetKey - size key such as "720p".
@@ -505,4 +521,5 @@
         throw new RangeError("Source dimensions must be at least 2 x 2 pixels.");
       }
+      ratioKey = normalizeRatioKey(ratioKey);
       if (!hasRatio(ratioKey)) throw new RangeError("Unknown aspect ratio.");
       const r = RATIOS[ratioKey].value === null ? srcW / srcH : RATIOS[ratioKey].value;
@@ -562,4 +579,5 @@
      */
     function planCrop(srcW, srcH, ratioKey = DEFAULT_RATIO, presetKey = DEFAULT_PRESET, focusX = 0.5, focusY = 0.5) {
+      ratioKey = normalizeRatioKey(ratioKey);
       const crop = cropRect(srcW, srcH, ratioKey, focusX, focusY);
       const out = outputSize(crop.width, crop.height, presetKey);
@@ -611,9 +629,9 @@
     function formatSizeDecimal(bytes) {
       if (!Number.isFinite(bytes) || bytes < 0) return "0 B";
-      if (bytes < 1000) return Math.round(bytes) + " B";
+      if (Math.round(bytes) < 1000) return Math.round(bytes) + " B";
       const units = ["KB", "MB", "GB"];
       let v = bytes / 1000;
       let u = 0;
-      while (v >= 1000 && u < units.length - 1) { v /= 1000; u++; }
+      while ((v >= 1000 || Number(v.toFixed(2)) >= 1000) && u < units.length - 1) { v /= 1000; u++; }
       const s = v.toFixed(2).replace(/\.?0+$/, "");
       return s + " " + units[u];
@@ -772,5 +790,5 @@
      * @returns {Promise<{format:string,supported:boolean,videoCodec:string|null,audioCodec:string|null,audioSupported:boolean}>} support report.
      * EDGE: any probe error counts as unsupported for that codec; unknown format uses mp4.
-     * WHY: MP4 uses avc + aac; WebM uses vp9/vp8 + opus/vorbis.
+     * WHY: MP4 uses avc + aac; WebM uses vp9/vp8 + opus.
      */
     async function checkEncodeSupport(format) {
@@ -864,4 +882,5 @@
       let audioTrack = null;
       let hasAudio = false;
+      let hasAudioTrack = false;
       let audioChannels = 2;
       let audioSampleRate = 48000;
@@ -869,4 +888,5 @@
         const at = await input.getPrimaryAudioTrack();
         if (at) {
+          hasAudioTrack = true;
           const ok = await at.canDecode();
           if (ok) {
@@ -881,5 +901,5 @@
       const audioCodec = hasAudio ? await audioTrack.getCodec() : null;
       return {
-        file, input, videoTrack, audioTrack, hasAudio, audioChannels, audioSampleRate,
+        file, input, videoTrack, audioTrack, hasAudio, hasAudioTrack, audioChannels, audioSampleRate,
         duration, width, height, rotation, fps, videoCodec, audioCodec, size: file.size, name: file.name || "video"
       };
@@ -1141,6 +1161,6 @@
       const bucket = resolutionBucket(Math.max(outW, outH));
       const bitrate = bitrateFor(bucket, QUALITY);
-      const sourceHasAudio = !!source.hasAudio;
-      const audioIncluded = !!(includeAudio && sourceHasAudio && support.audioSupported);
+      const sourceHasAudio = !!(source.hasAudioTrack || source.hasAudio);
+      const audioIncluded = !!(includeAudio && source.hasAudio && support.audioSupported);
       const audioCodec = audioIncluded ? (support.audioCodec || info.defaultAudio) : undefined;
       const audioBitrate = AUDIO_KBPS * 1000;
@@ -1286,4 +1306,5 @@
         checkAbort();
         const blob = await muxToBlob(muxer);
+        checkAbort();
         report({ phase: "done", percent: 100, frame: totalFrames, totalFrames, blobSize: blob.size });
         return {
@@ -1720,12 +1741,11 @@
           return;
         }
-        const job = ++state.jobId;
+        releaseSource();
+        const job = state.jobId;
         setStatus(MSG.OPENING(file.name || "video"));
         try {
-          releaseSource();
-          const myJob = state.jobId;
           clearResult();
           const source = await loadVideo(file);
-          if (job !== state.jobId || myJob !== state.jobId) {
+          if (job !== state.jobId) {
             try { source.input.dispose(); } catch (_) { /* stale load */ }
             return;
@@ -1935,9 +1955,11 @@
         try {
           setStatus(MSG.EXPORTING);
-          const result = await exportCroppedVideo(state.source, plan, {
+          let audioStarted = false;
+          const runOnce = (withAudio) => exportCroppedVideo(state.source, plan, {
             format,
-            includeAudio: true,
+            includeAudio: withAudio,
             signal: abort.signal,
             onProgress: (p) => {
+              if (p.phase === "audio") audioStarted = true;
               if (p.phase === "video" && p.totalFrames) {
                 els.progressBar.value = Math.min(99, Math.round((p.frame / p.totalFrames) * 100));
@@ -1952,5 +1974,18 @@
             }
           });
+          let result;
+          try {
+            result = await runOnce(true);
+          } catch (audioErr) {
+            // S2-5: an audio-phase failure retries once as a silent export with the AUDIO_DROPPED note.
+            if (!audioStarted || abort.signal.aborted) throw audioErr;
+            result = await runOnce(false);
+          }
           if (job !== state.jobId) return;
+          if (abort.signal.aborted) {
+            setStatus(MSG.CANCELED);
+            els.progressBar.value = 0;
+            return;
+          }
           const name = outputFileName(plan.ratioKey, result.width, result.height, format);
           const url = URL.createObjectURL(result.blob);
```
