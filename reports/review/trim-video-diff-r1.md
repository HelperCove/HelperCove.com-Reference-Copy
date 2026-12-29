# trim-video source diff (r1)
Only src/trim-video.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/trim-video.html
+++ after/src/trim-video.html
@@ -120,5 +120,5 @@
     .wave-wrap{position:relative;margin-top:10px;border:2px solid var(--line);border-radius:var(--r);overflow:hidden}
     .wave-wrap canvas{display:block;width:100%;height:64px}
-    .wave-note{position:absolute;inset:0;margin:0;display:flex;align-items:center;justify-content:center;color:#f8fafc;background:rgba(11,18,32,.82);padding:6px;text-align:center;font-size:.9rem}
+    .wave-note{position:absolute;inset:0;margin:0;display:flex;align-items:center;justify-content:center;color:var(--ink);background:var(--bg);padding:6px;text-align:center;font-size:.9rem}
     .panel{border:2px solid var(--line);border-radius:var(--r);padding:14px;margin-top:14px}
     .panel h2{font-size:1.1rem}
@@ -126,5 +126,5 @@
     .clip-list{list-style:none;margin:0;padding:0;display:grid;gap:8px}
     .clip-item{border:2px solid var(--line);border-radius:10px;padding:8px;cursor:pointer}
-    .clip-item.selected{border-color:var(--hue);box-shadow:inset 0 0 0 2px var(--hue)}
+    .clip-item.selected{border-color:var(--hue);outline:2px solid var(--hue);outline-offset:-4px}
     .clip-head{display:flex;justify-content:space-between;gap:8px;font-weight:700}
     .clip-name{overflow-wrap:anywhere}
@@ -1221,6 +1221,10 @@
       const pctx = els.previewCanvas.getContext("2d", { alpha: false });
       const wctx = els.waveCanvas.getContext("2d");
-      /** Fixed waveform canvas colors chosen for contrast on the dark canvas. */
-      const WAVE_COLORS = { bg: "#0b1220", outside: "#1e293b", bar: "#2dd4bf", edge: "#f8fafc", playhead: "#f97316" };
+      /** Waveform canvas colors read from the page tokens at draw time (follows the light/dark theme). */
+      function waveColors() {
+        const cs = getComputedStyle(document.body);
+        const v = (n) => cs.getPropertyValue(n).trim();
+        return { bg: v("--bg"), outside: v("--line"), bar: v("--hue"), edge: v("--muted"), playhead: v("--ink") };
+      }
 
       // [SEC:state]
@@ -1495,6 +1499,10 @@
               }
             }
+            if (!state.clips.includes(clip)) { state.peaks.delete(clip.id); return; }
             state.peaks.set(clip.id, { status: "ready", data: peaks });
-          } catch (e) { state.peaks.set(clip.id, { status: "error", data: null }); }
+          } catch (e) {
+            if (!state.clips.includes(clip)) { state.peaks.delete(clip.id); return; }
+            state.peaks.set(clip.id, { status: "error", data: null });
+          }
           if (state.selectedId === clip.id) drawWaveform();
         }).catch(() => { /* peaks are optional */ });
@@ -1515,4 +1523,5 @@
         const H = canvas.height;
         wctx.setTransform(1, 0, 0, 1, 0, 0);
+        const WAVE_COLORS = waveColors();
         wctx.fillStyle = WAVE_COLORS.bg;
         wctx.fillRect(0, 0, W, H);
@@ -1701,4 +1710,5 @@
         if (!clip || clip.id !== id) return;
         const t = state.playhead;
+        if (state.clips.length >= LIMITS.MAX_CLIPS) { setStatus(MSG.TOO_MANY); return; }
         if (t <= clip.inSec + LIMITS.SPLIT_MARGIN_SEC - 1e-6 || t >= clip.outSec - LIMITS.SPLIT_MARGIN_SEC + 1e-6) { setStatus(MSG.SPLIT_FAR); return; }
         const second = { id: nextClipId++, source: clip.source, name: clip.name, duration: clip.duration, inSec: t, outSec: clip.outSec };
```
