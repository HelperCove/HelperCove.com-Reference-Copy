# video-compressor source diff (step3)
Only src/video-compressor.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/video-compressor.html
+++ after/src/video-compressor.html
@@ -1589,4 +1589,5 @@
         isAborted();
         const blob = await muxToBlob(muxer);
+        isAborted();
         report({ phase: "done", percent: 100, frame: entries.length, totalFrames: entries.length, blobSize: blob.size });
         return { blob, width: outW, height: outH, fps, bitrate, duration: total, format: info === FORMATS.webm ? "webm" : "mp4" };
@@ -2018,8 +2019,13 @@
       async function addFile(file) {
         if (!file) return;
+        if (state.exporting) { setStatus(MSG.keepOpen); return; }
         showError("");
         setStatus(fill(MSG.opening, { name: file.name }));
         try {
           const source = await loadSource(file);
+          if (state.exporting) return;
+          if (state.lastResultUrl) { try { URL.revokeObjectURL(state.lastResultUrl); } catch (_) { /* already revoked */ } }
+          state.lastResultUrl = null;
+          state.lastResultName = null;
           state.source = source;
           state.speed = null;
```
