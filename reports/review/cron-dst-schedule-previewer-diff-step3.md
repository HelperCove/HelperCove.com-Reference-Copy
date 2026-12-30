# cron-dst-schedule-previewer source diff (step3)
Only src/cron-dst-schedule-previewer.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/cron-dst-schedule-previewer.html
+++ after/src/cron-dst-schedule-previewer.html
@@ -269,5 +269,5 @@
           <li>When both day-of-month and weekday are restricted, a day matches when either one matches (Vixie cron rule).</li>
           <li>Nine time zones are listed. The rules come from your browser's built-in time-zone data; the page makes no network request.</li>
-          <li>Runs to show: 1 to 50. The search looks up to 400 days ahead. Expressions are limited to 120 characters; start years 2000 to 2099.</li>
+          <li>Runs to show: 1 to 50. The search looks up to 400 days ahead. Expressions are limited to 120 characters.</li>
           <li>Clock-change detection assumes the listed zones change their offset on the whole hour.</li>
         </ul>
@@ -342,5 +342,4 @@
     var SEARCH_DAYS = 400; // [LIMIT] preview search window in days
     var MAX_EXPR_LEN = 120; // [LIMIT] longest expression text accepted
-    var START_YEAR_MIN = 2000, START_YEAR_MAX = 2099; // [LIMIT] allowed start years
     var MS_MINUTE = 60000, MS_HOUR = 3600000, MS_DAY = 86400000;
     var FIELD_RANGES = [[0, 59], [0, 23], [1, 31], [1, 12], [0, 7]]; // min..max accepted per field; weekday 7 = Sunday
@@ -651,5 +650,5 @@
     /**
      * Convert a wall-clock date and time in a zone to the UTC instant.
-     * @param {number} y - year 2000-2099.
+     * @param {number} y - four-digit year.
      * @param {number} mo - month 1-12.
      * @param {number} d - day 1-31.
@@ -663,6 +662,7 @@
     function zonedToUtc(y, mo, d, h, mi, zone) {
       var guess = Date.UTC(y, mo - 1, d, h, mi);
-      var offs = [offsetMinutesAt(guess, zone), offsetMinutesAt(guess - 2 * MS_HOUR, zone), offsetMinutesAt(guess + 2 * MS_HOUR, zone)];
-      var best = null;
+      // offsets one day either side bracket any clock change near this wall time (zone offsets are within 14 h)
+      var offs = [offsetMinutesAt(guess - MS_DAY, zone), offsetMinutesAt(guess, zone), offsetMinutesAt(guess + MS_DAY, zone)];
+      var best = null, lo = null, hi = null;
       for (var i = 0; i < offs.length; i++) {
         var t = guess - offs[i] * MS_MINUTE;
@@ -671,8 +671,14 @@
           if (best === null || t < best) best = t;
         }
+        if (lo === null || t < lo) lo = t;
+        if (hi === null || t > hi) hi = t;
       }
       if (best !== null) return { utcMs: best, shifted: false };
-      // wall time in a spring-forward gap: use the first instant after the jump
-      return { utcMs: Math.max(guess - offs[0] * MS_MINUTE, guess - offs[1] * MS_MINUTE), shifted: true };
+      // wall time in a spring-forward gap: use the first minute after the jump (first minute whose offset equals the later one)
+      var after = offsetMinutesAt(hi, zone);
+      for (var m = lo; m < hi; m += MS_MINUTE) {
+        if (offsetMinutesAt(m, zone) === after) return { utcMs: m, shifted: true };
+      }
+      return { utcMs: hi, shifted: true };
     }
     // [SEC:compute-runs]
@@ -693,4 +699,5 @@
       var off = offsetMinutesAt(t, zone);
       var prev = null;
+      var seen = Object.create(null); // local wall minute -> offset of its first run, to label every second pass of a repeated hour
       // [DECISION] spec test row 1 says 02:30 is skipped on 29 Mar 2026 in Europe/London, but the spec jump fact (01:00 → 02:00) skips 01:00-01:59 only, so 02:30 BST exists and runs at UTC 01:30; the scan follows the jump fact
       while (t <= end && runs.length < count) {
@@ -709,8 +716,8 @@
         if (p.minute.set[mn] && p.hour.set[h] && p.month.set[mo] && dayMatches(p, d, wd)) {
           var note = "";
-          if (prev) {
-            if (prev.h === h && prev.mi === mn && prev.d === d && prev.mo === mo && prev.y === yy && prev.offMin !== off) note = MSG.repeat;
-            else if (prev.offMin !== off) note = MSG.offsetChanged.replace("{a}", formatOffset(prev.offMin)).replace("{b}", formatOffset(off));
-          }
+          var key = yy + "-" + mo + "-" + d + " " + h + ":" + mn;
+          if (seen[key] !== undefined && seen[key] !== off) note = MSG.repeat;
+          else if (prev && prev.offMin !== off) note = MSG.offsetChanged.replace("{a}", formatOffset(prev.offMin)).replace("{b}", formatOffset(off));
+          if (seen[key] === undefined) seen[key] = off;
           var run = { n: runs.length + 1, utcMs: t, y: yy, mo: mo, d: d, h: h, mi: mn, wd: wd, offMin: off, note: note };
           runs.push(run);
@@ -850,5 +857,5 @@
      * @param {string} runsText - value of the runs input.
      * @returns {{ok:boolean, y?:number, mo?:number, d?:number, h?:number, mi?:number, runs?:number, error?:string}} parsed values or one error message.
-     * EDGE: years outside 2000-2099, 24:00, 31 February and runs outside 1-50 are errors.
+     * EDGE: any real 4-digit year is accepted (the year-0 to 99 Date.UTC shift is caught by the round-trip check); 24:00, 31 February and runs outside 1-50 are errors.
      * WHY: typed values are checked before any date arithmetic or zone conversion.
      */
@@ -857,5 +864,5 @@
       if (!dm) return { ok: false, error: MSG.startDate };
       var y = Number(dm[1]), mo = Number(dm[2]), d = Number(dm[3]);
-      if (y < START_YEAR_MIN || y > START_YEAR_MAX || mo < 1 || mo > 12 || d < 1 || d > 31) return { ok: false, error: MSG.startDate };
+      if (mo < 1 || mo > 12 || d < 1 || d > 31) return { ok: false, error: MSG.startDate };
       var probe = new Date(Date.UTC(y, mo - 1, d));
       if (probe.getUTCFullYear() !== y || probe.getUTCMonth() + 1 !== mo || probe.getUTCDate() !== d) return { ok: false, error: MSG.startDate };
```
