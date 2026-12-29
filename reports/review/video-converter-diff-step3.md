# video-converter source diff (step3)
Only src/video-converter.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/video-converter.html
+++ after/src/video-converter.html
@@ -354,5 +354,7 @@
       AUDIO_TARGET_RATE: 48000,                 // fallback audio sample rate when the source reports none
       LONG_HINT_SEC: 600,                       // show the "over 10 minutes" hint above this length [LIMIT]
-      MIN_AUDIO_SEC: 0.0005,                    // skip audio slices shorter than half a millisecond
+      MAX_AUDIO_RATE: 96000,                    // highest audio sample rate used for padding and resampling [LIMIT]
+      SILENCE_CHUNK_SEC: 10,                    // longest silence buffer written at once [LIMIT]
+      MIN_AUDIO_SEC: 0.0005,                  // skip audio slices shorter than half a millisecond
       YIELD_EVERY_FRAMES: 4,                    // let the page repaint every N frames [PERF]
       PROBE_FRAME_COUNT: 60                     // frame samples used to guess the source frame rate [PERF]
@@ -1128,5 +1130,5 @@
         if (includeAudio) {
           report({ phase: "audio", percent: 100, frame: totalFrames, totalFrames });
-          const targetRate = isFiniteNumber(source.audioSampleRate) && source.audioSampleRate > 0 ? source.audioSampleRate : LIMITS.AUDIO_TARGET_RATE;
+          const targetRate = isFiniteNumber(source.audioSampleRate) && source.audioSampleRate > 0 ? clamp(source.audioSampleRate, 8000, LIMITS.MAX_AUDIO_RATE) : LIMITS.AUDIO_TARGET_RATE;
           const targetChannels = Math.max(1, Math.min(2, isFiniteNumber(source.audioChannels) ? source.audioChannels : 2));
           let written = 0;
@@ -1149,11 +1151,17 @@
             written += cropped.duration;
           }
-          if (written < duration - 0.002) {
-            const sil = makeSilence(duration - written, targetRate, targetChannels);
-            if (!sil.empty) await muxer.addAudioBuffer(sil.buffer);
+          /* Pad a short audio track in slices of at most SILENCE_CHUNK_SEC so no single buffer is huge. */
+          while (written < duration - 0.002) {
+            checkAbort();
+            const slice = Math.min(LIMITS.SILENCE_CHUNK_SEC, duration - written);
+            const sil = makeSilence(slice, targetRate, targetChannels);
+            if (sil.empty) break;
+            await muxer.addAudioBuffer(sil.buffer);
+            written += slice;
           }
         }
         checkAbort();
         const blob = await muxToBlob(muxer);
+        checkAbort();
         report({ phase: "done", percent: 100, frame: totalFrames, totalFrames, blobSize: blob.size });
         return { blob, width: outW, height: outH, fps, bitrate, duration, format };
@@ -1173,4 +1181,5 @@
       source: null,        // loaded source facts, or null
       sourceUrl: null,     // blob: URL for the source preview
+      loadId: 0,           // counts file loads and resets; a load that finishes with an old number is dropped
       converting: false,   // true while a conversion job runs
       abort: null,         // AbortController for the running job, or null
@@ -1385,8 +1394,14 @@
       }
       setStatus(MSG.OPENING(file.name || "video"));
+      const loadId = ++state.loadId;
       try {
         releaseSource();
         clearResult();
         const source = await loadSource(file);
+        if (loadId !== state.loadId) {
+          /* A newer pick or a Reset happened while this file was opening: drop this one. */
+          try { source.input.dispose(); } catch (_) { /* already disposed */ }
+          return;
+        }
         state.source = source;
         state.sourceUrl = URL.createObjectURL(file);
@@ -1407,4 +1422,5 @@
         }
       } catch (e) {
+        if (loadId !== state.loadId) return;
         releaseSource();
         $("editor").hidden = true;
@@ -1423,4 +1439,5 @@
     function resetAll() {
       if (state.converting) return;
+      state.loadId++;
       releaseSource();
       clearResult();
```
