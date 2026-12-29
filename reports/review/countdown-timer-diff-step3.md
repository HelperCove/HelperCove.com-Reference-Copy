# countdown-timer source diff (step3)
Only src/countdown-timer.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/countdown-timer.html
+++ after/src/countdown-timer.html
@@ -270,4 +270,6 @@
     const MAX_LABEL_CHARS = 80;
     const MAX_TASK_CHARS = 80;
+    // [LIMIT] Stopwatch keeps at most 500 laps; further laps are refused until Reset.
+    const MAX_LAPS = 500;
     const MAX_SHARE_SECONDS = (MAX_HOURS * 3600) + (59 * 60) + 59;
     const MAX_DURATION_MS = MAX_SHARE_SECONDS * 1000;
@@ -310,4 +312,5 @@
       swLapEnd: " recorded.",
       swReset: "Reset. Press Start to begin timing.",
+      lapLimit: "Lap limit reached (500). Reset to start again.",
       lapsCopied: "Laps copied.",
       lapsCopyFail: "Could not copy laps.",
@@ -450,5 +453,5 @@
      */
     function formatInputParts(ms) {
-      var total = Math.floor(Math.max(0, ms) / 1000);
+      var total = Math.floor(Math.max(0, isFinite(ms) ? ms : 0) / 1000);
       return { h: Math.floor(total / 3600), m: Math.floor((total % 3600) / 60), s: total % 60 };
     }
@@ -634,9 +637,9 @@
      * @param {number} now - current timestamp in milliseconds.
      * @returns {{id:number,totalMs:number,splitMs:number}|null} the new lap, or null when not running.
-     * EDGE: not running -> null; a lap at the same time as the last has split 0.
-     * WHY: each lap stores its split and the total at that moment for the lap list.
+     * EDGE: not running or MAX_LAPS reached -> null; a lap at the same time as the last has split 0.
+     * WHY: each lap stores its split and the total at that moment for the lap list; the cap keeps the list rebuild fast.
      */
     function swLap(st, now) {
-      if (!st.running) return null;
+      if (!st.running || st.laps.length >= MAX_LAPS) return null;
       var total = swElapsed(st, now);
       var split = total - st.lapStartAcc;
@@ -1456,4 +1459,6 @@
         renderLaps();
         setStatus(MSG.swLap + lap.id + MSG.swLapEnd, "ok");
+      } else if (sw.running && sw.laps.length >= MAX_LAPS) {
+        setStatus(MSG.lapLimit, "err");
       }
       renderStopwatch();
```
