# audio-cutter source diff (step3)
Only src/audio-cutter.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/audio-cutter.html
+++ after/src/audio-cutter.html
@@ -388,4 +388,5 @@
       ALLOWED_EXT: ["mp3", "wav", "ogg", "oga", "m4a", "aac", "flac"],
       DOWNLOAD_REVOKE_MS: 1500,
+      MAX_SOURCE_SAMPLES: 7200 * 44100 * 2,
       YIELD_MS: 0
     };
@@ -404,4 +405,5 @@
       tooLongFile: (name) => "\"" + name + "\" is longer than 60 minutes. Use a file of 60 minutes or less.",
       tooLongProject: (name) => "Adding \"" + name + "\" would make this edit longer than 2 hours. Keep the total under 2 hours.",
+      tooMuchAudio: (name) => "Adding \"" + name + "\" would use too much memory. Remove a clip first.",
       added: (name) => "Added \"" + name + "\".",
       addFailed: "A file could not be added. Try again.",
@@ -854,5 +856,5 @@
       let resizeRaf = 0;
       const play = { playing: false, pausedAt: 0, token: 0, source: null, gain: null, t0: 0, offset: 0, raf: 0 };
-      const preview = { playing: false, token: 0, source: null, t0: 0, total: 0, raf: 0 };
+      const preview = { playing: false, token: 0, source: null, t0: 0, total: 0, raf: 0, rendering: false };
 
       // [SEC:state]
@@ -1165,4 +1167,8 @@
         const duration = buffer.length / buffer.sampleRate;
         if (duration > LIMITS.MAX_FILE_SECONDS + 1e-6) { setFileError(MSG.tooLongFile(name)); setStatus("", ""); return; }
+        // [LIMIT] Decoded source audio held in memory (all clips, all channels) is capped at 2 h of 44.1 kHz stereo, even if clips are trimmed.
+        let heldSamples = buffer.length * buffer.numberOfChannels;
+        for (let k = 0; k < state.clips.length; k++) heldSamples += state.clips[k].buffer.length * state.clips[k].buffer.numberOfChannels;
+        if (heldSamples > LIMITS.MAX_SOURCE_SAMPLES) { setFileError(MSG.tooMuchAudio(name)); setStatus("", ""); return; }
         const prospective = projectLengths().concat([duration]);
         const tl = buildTimeline(prospective, state.gapSec);
@@ -1689,18 +1695,23 @@
        */
       async function startPreview() {
-        if (state.exporting) return;
+        if (state.exporting || preview.rendering) return;
         const info = projectInfo();
         if (!info.ok) { setExportStatus(info.message || MSG.addFirst, "err"); return; }
         stopClipPlayback(true);
         stopPreview(false);
+        preview.rendering = true;
+        const renderToken = preview.token;
         setExportStatus(MSG.rendering, "");
-        await new Promise((r) => setTimeout(r, 30));
         let rendered;
         try {
+          await new Promise((r) => setTimeout(r, 30));
           rendered = await renderOffline();
         } catch (e) {
           setExportStatus(MSG.previewFailed, "err");
           return;
-        }
+        } finally {
+          preview.rendering = false;
+        }
+        if (renderToken !== preview.token || state.exporting) return;
         const ctx = getAudioCtx();
         const src = ctx.createBufferSource();
```
