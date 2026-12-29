# text-to-speech source diff (step3)
Only src/text-to-speech.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/text-to-speech.html
+++ after/src/text-to-speech.html
@@ -284,5 +284,6 @@
       EMPTY: "Type or paste some text to read aloud.",
       TOO_LONG: "This text is longer than 10,000 characters. Shorten it to read it aloud.",
-      NO_VOICES: "No voices are available in this browser yet. Voices come from your device. On some systems they load after a moment, or you may need to install a system voice in your operating system.",
+      NO_VOICES: "No on-device voices are available in this browser yet. Online voices are not used, so your text stays on this device. On some systems they load after a moment, or you may need to install a system voice in your operating system.",
+      NO_LOCAL: "Speech stopped: no on-device voice is selected. Pick a voice from the list. Online voices are not used so your text stays on this device.",
       NO_SPEECH: "This browser does not support speech synthesis. Try a recent Chrome, Edge, Firefox or Safari.",
       CLEARED: "Cleared.",
@@ -603,5 +604,5 @@
       let voices = [];
       try {
-        voices = synth && typeof synth.getVoices === "function" ? synth.getVoices() || [] : [];
+        voices = synth && typeof synth.getVoices === "function" ? Array.prototype.filter.call(synth.getVoices() || [], function (v) { return v && v.localService === true; }) : [];
       } catch (_) {
         voices = [];
@@ -686,5 +687,5 @@
       state.player = nextPlayerState(state.player, "stop");
       updateControls();
-      if (message) setStatus(message, message === MSG.VOICE_ERROR || message === MSG.START_ERROR || message === MSG.NO_SPEECH ? "err" : "");
+      if (message) setStatus(message, message === MSG.VOICE_ERROR || message === MSG.START_ERROR || message === MSG.NO_SPEECH || message === MSG.NO_LOCAL ? "err" : "");
     }
     /**
@@ -701,8 +702,8 @@
       const u = new SpeechSynthesisUtterance(chunk);
       const voice = state.voices[Number($("voice-select").value)];
-      if (voice) {
-        u.lang = voice.lang || "en-US";
-        try { u.voice = voice; } catch (_) { /* some voice objects are read-only */ }
-      }
+      if (!voice || voice.localService !== true) { finishSpeaking(MSG.NO_LOCAL); return; }
+      u.lang = voice.lang || "en-US";
+      try { u.voice = voice; } catch (_) { finishSpeaking(MSG.NO_LOCAL); return; }
+      if (u.voice !== voice) { finishSpeaking(MSG.NO_LOCAL); return; }
       u.rate = clampRate($("rate-slider").value);
       u.pitch = clampPitch($("pitch-slider").value);
@@ -712,6 +713,6 @@
         state.player = next;
         if (next.status === "playing") {
+          setStatus(MSG.PART(next.index + 1, next.total), "ok");
           speakChunk(next.index);
-          setStatus(MSG.PART(next.index + 1, next.total), "ok");
         } else {
           state.currentUtterance = null;
```
