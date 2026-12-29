# trim-video source diff (step3)
Only src/trim-video.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/trim-video.html
+++ after/src/trim-video.html
@@ -400,4 +400,6 @@
       MAX_FILE_BYTES: 2 * 1024 * 1024 * 1024,   // bytes per input file
       MOBILE_WARN_BYTES: 300 * 1024 * 1024,     // bytes; warn on phones above this size
+      MAX_TOTAL_BYTES: 4 * 1024 * 1024 * 1024,  // bytes across all loaded files
+      MAX_CLIPS: 20,                            // clips in the list
       MAX_DURATION_SEC: 30 * 60,                // seconds per input file
       MAX_EXPORT_SEC: 10 * 60,                  // seconds per export
@@ -449,5 +451,6 @@
       READY: "Ready. Add a video to start.",
       NO_FILE: "No video was added.",
-      SOME_FAILED: "Some files were not added."
+      SOME_FAILED: "Some files were not added.",
+      TOO_MANY: "Too many clips or too much video loaded (20 clips or 4 GB at most). Remove a clip first."
     };
 
@@ -1185,4 +1188,5 @@
         if (o.signal && o.signal.aborted) throw abortError();
         const blob = await muxer.finalizeBlob();
+        if (o.signal && o.signal.aborted) throw abortError();
         report({ phase: "done", percent: 100, frame: entries.length, totalFrames: entries.length, blobSize: blob.size });
         return { blob, width: outW, height: outH, fps, bitrate, duration: total, format };
@@ -1458,4 +1462,5 @@
 
       // [SEC:waveform]
+      let peakQueue = Promise.resolve(); // waveform decodes run one at a time
       /**
        * Decode the clip's audio once and cache 600 peak columns for the waveform.
@@ -1468,10 +1473,12 @@
         if (!clip.source.hasAudio) { state.peaks.set(clip.id, { status: "none", data: null }); return; }
         state.peaks.set(clip.id, { status: "loading", data: null });
-        (async () => {
+        peakQueue = peakQueue.then(async () => {
           const BINS = LIMITS.PEAK_BINS;
           const peaks = new Float32Array(BINS);
+          if (!state.clips.includes(clip)) { state.peaks.delete(clip.id); return; }
           try {
             const dur = clip.source.duration;
             for await (const wrapped of decodeAudioTrack(clip.source, 0, dur)) {
+              if (!state.clips.includes(clip)) break;
               const buf = wrapped.buffer;
               const ts = wrapped.timestamp;
@@ -1491,5 +1498,5 @@
           } catch (e) { state.peaks.set(clip.id, { status: "error", data: null }); }
           if (state.selectedId === clip.id) drawWaveform();
-        })();
+        }).catch(() => { /* peaks are optional */ });
       }
       /**
@@ -1710,4 +1717,5 @@
 
       // [SEC:file-add]
+      let addBusy = false; // true while addFiles runs, so drops do not overlap
       /**
        * Validate and add user-chosen files as clips, one by one.
@@ -1717,5 +1725,6 @@
       async function addFiles(fileList) {
         const files = Array.from(fileList || []);
-        if (!files.length) return;
+        if (!files.length || addBusy) return;
+        addBusy = true;
         showError("");
         const errors = [];
@@ -1723,4 +1732,6 @@
           setStatus("Opening " + file.name + "…");
           try {
+            const loadedBytes = state.clips.reduce((sum, c, i) => (state.clips.findIndex((d) => d.source === c.source) === i ? sum + c.source.size : sum), 0);
+            if (state.clips.length >= LIMITS.MAX_CLIPS || loadedBytes + file.size > LIMITS.MAX_TOTAL_BYTES) throw new EngineError(MSG.TOO_MANY, "TOO_MANY");
             const source = await loadSource(file);
             const clip = { id: nextClipId++, source, name: source.name, duration: source.duration, inSec: 0, outSec: source.duration };
@@ -1743,4 +1754,5 @@
           }
         }
+        addBusy = false;
         if (errors.length) {
           showError(errors.join(" "));
@@ -1831,4 +1843,5 @@
             }
           });
+          if (abort.signal.aborted) throw abortError();
           const name = exportFilename(format);
           if (state.lastResultUrl) { try { URL.revokeObjectURL(state.lastResultUrl); } catch (_) { /* already revoked */ } }
```
