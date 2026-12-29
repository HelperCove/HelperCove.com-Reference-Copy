# text-to-speech source diff (r1)
Only src/text-to-speech.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/text-to-speech.html
+++ after/src/text-to-speech.html
@@ -701,5 +701,6 @@
       if (!chunk) { finishSpeaking(MSG.FINISHED); return; }
       const u = new SpeechSynthesisUtterance(chunk);
-      const voice = state.voices[Number($("voice-select").value)];
+      const voiceRaw = String($("voice-select").value);
+      const voice = /^\d+$/.test(voiceRaw) ? state.voices[Number(voiceRaw)] : null;
       if (!voice || voice.localService !== true) { finishSpeaking(MSG.NO_LOCAL); return; }
       u.lang = voice.lang || "en-US";
```
