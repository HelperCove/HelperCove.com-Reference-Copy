# voice-recorder source diff (step3)
Only src/voice-recorder.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/voice-recorder.html
+++ after/src/voice-recorder.html
@@ -502,5 +502,5 @@
      * @param {{thresholdDb?:number,minSilenceSec?:number}} opts - silence settings.
      * @returns {{wholeQuiet:boolean,start:number,end:number,windows:number,leadingWindows:number,trailingWindows:number}} trim result in seconds.
-     * EDGE: all-quiet clip returns wholeQuiet; short quiet edges below the minimum are kept.
+     * EDGE: all-quiet clip returns wholeQuiet; short quiet edges below the minimum are kept; the last partial window is scanned too.
      * WHY: spec uses 20 ms windows, peak per window, quiet when below 10^(dB/20).
      */
@@ -512,5 +512,5 @@
       var win = Math.max(1, Math.round(WINDOW_SEC * sr));
       var len = channels && channels[0] ? channels[0].length : 0;
-      var windows = Math.floor(len / win);
+      var windows = Math.ceil(len / win);
       var duration = len / sr;
       if (!windows) return { wholeQuiet: false, start: 0, end: round3(duration), windows: 0, leadingWindows: 0, trailingWindows: 0 };
@@ -524,5 +524,6 @@
         for (c = 0; c < channels.length; c++) {
           var ch = channels[c];
-          for (k = 0; k < win; k++) {
+          var lim = Math.min(win, len - base);
+          for (k = 0; k < lim; k++) {
             a = ch[base + k];
             if (a < 0) a = -a;
@@ -538,7 +539,8 @@
       while (trailing < windows - leading && quiet[windows - 1 - trailing]) trailing++;
       var leadSec = leading * win / sr;
-      var trailSec = trailing * win / sr;
+      var tailStart = Math.min(len, (windows - trailing) * win);
+      var trailSec = (len - tailStart) / sr;
       var startSec = leadSec + 1e-9 >= minSilenceSec ? leading * win / sr : 0;
-      var endSec = trailSec + 1e-9 >= minSilenceSec ? duration - trailing * win / sr : duration;
+      var endSec = trailSec + 1e-9 >= minSilenceSec ? tailStart / sr : duration;
       return { wholeQuiet: false, start: round3(startSec), end: round3(endSec), windows: windows, leadingWindows: leading, trailingWindows: trailing };
     }
```
