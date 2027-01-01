# ringtone-maker source diff (step3)
Only src/ringtone-maker.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/ringtone-maker.html
+++ after/src/ringtone-maker.html
@@ -430,6 +430,6 @@
      * @param {number} fadeOutSec - fade-out length in seconds, 0 to 2.
      * @returns {{ok:boolean,buffer?:object,error?:string}} new buffer; the input is never changed.
-     * EDGE: zero fades copy the samples unchanged; ramp frames N = round(sec * sampleRate); N = 1 gives factor 0; when N1 + N2 is larger than the clip, the fade-out is shortened so the ramps never overlap.
-     * WHY: [DECISION] factor is i/(N-1) over the N ramp frames, so the first frame is 0 and the last ramp frame equals the source sample (spec test 6).
+     * EDGE: zero fades copy the samples unchanged; ramp frames N = round(sec * sampleRate); a 1-frame fade-in gives factor 0; when N1 + N2 is larger than the clip, the fade-out is shortened so the ramps never overlap.
+     * WHY: spec formula: fade-in frame i (0 to N-1) is multiplied by i/N, fade-out frame i by (N-i)/N; the first fade-in sample is 0 and full level is reached on the next sample (spec test 6).
      */
     function applyFades(buffer, fadeInSec, fadeOutSec) {
@@ -446,8 +446,8 @@
         const out = new Float32Array(buffer.channels[c]);
         for (let i = 0; i < n1; i++) {
-          out[i] *= n1 > 1 ? i / (n1 - 1) : 0;
+          out[i] *= i / n1;
         }
         for (let j = 0; j < n2; j++) {
-          out[length - n2 + j] *= n2 > 1 ? 1 - j / (n2 - 1) : 0;
+          out[length - n2 + j] *= (n2 - j) / n2;
         }
         channels.push(out);
@@ -1305,9 +1305,5 @@
           source.buffer = plainToAudioBuffer(ctx, plain);
           source.connect(dest);
-          try {
-            recorder = new MediaRecorder(dest.stream, { mimeType: "audio/mp4" });
-          } catch (optErr) {
-            recorder = new MediaRecorder(dest.stream);
-          }
+          recorder = new MediaRecorder(dest.stream, { mimeType: "audio/mp4" });
           recorder.ondataavailable = function (ev) {
             if (ev.data && ev.data.size > 0) chunks.push(ev.data);
@@ -1494,5 +1490,10 @@
      */
     (function initRingtoneMaker() {
-      if (!canEncodeM4r()) {
+      if (canEncodeM4r()) {
+        const m4rOption = document.createElement("option");
+        m4rOption.value = "m4r";
+        m4rOption.textContent = "M4R (iPhone)";
+        $("format").appendChild(m4rOption);
+      } else {
         $("aac-note").hidden = false;
         $("aac-note").textContent = MSG.aacNote;
```
