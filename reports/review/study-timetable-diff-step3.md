# study-timetable source diff (step3)
Only src/study-timetable.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/study-timetable.html
+++ after/src/study-timetable.html
@@ -26,5 +26,5 @@
   <meta name="viewport" content="width=device-width, initial-scale=1.0">
   <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none';">
-  <title>Study Timetable Maker — Exam Revision Planner with PDF, Offline</title>
+  <title>Study Timetable Maker — Exam Revision Planner with PDF Timetable, Offline</title>
   <meta name="description" content="Make a revision timetable before your exams: free hours per day, rest and blocked days, buffer days, difficulty and confidence weights, manual edits, weekly and full PDF timetables. Runs in your browser; nothing is uploaded or stored.">
   <style>
@@ -442,5 +442,5 @@
       BUFFER_MIN: 0, BUFFER_MAX: 7, MINUTES_MIN: 5, MINUTES_MAX: 240,
       NAME_MAX: 40, MIN_YEAR: 1900, MAX_YEAR: 2200, DAY_MINUTES: 1440,
-      ID_MAX: 100000000, REPORT_W: 612, REPORT_H: 792, REPORT_MARGIN: 48
+      ID_MAX: 100000000, MAX_IMPORT_BYTES: 5000000, MAX_SESSIONS: 20000, REPORT_W: 612, REPORT_H: 792, REPORT_MARGIN: 48
     });
     // [SEC:palette]
@@ -499,4 +499,5 @@
         sessionOverlap: "That time overlaps another session on that day.",
         weekBad: "Pick a valid week date.",
+        importTooBig: "That file is too large to load (5 MB limit).",
         pdfFailed: "The PDF could not be built in this browser."
       },
@@ -1362,18 +1363,19 @@
       const rawSet = raw.settings && typeof raw.settings === "object" ? raw.settings : {};
       const defaultHours = state.settings.hours;
-      const sv = setSettings(state, {
-        startDate: isValidDate(rawSet.startDate) ? rawSet.startDate : state.settings.startDate,
-        hours: Array.isArray(rawSet.hours) && rawSet.hours.length === 7 ? rawSet.hours : defaultHours,
-        blocked: Array.isArray(rawSet.blocked) ? rawSet.blocked : [],
-        sessionMinutes: rawSet.sessionMinutes !== undefined ? rawSet.sessionMinutes : state.settings.sessionMinutes,
-        breakMinutes: rawSet.breakMinutes !== undefined ? rawSet.breakMinutes : state.settings.breakMinutes,
-        dayStart: rawSet.dayStart !== undefined ? rawSet.dayStart : state.settings.dayStart,
-        bufferDays: rawSet.bufferDays !== undefined ? rawSet.bufferDays : state.settings.bufferDays,
-        restDay: rawSet.restDay !== undefined ? rawSet.restDay : state.settings.restDay
-      });
-      if (!sv.ok) warnings.push(MSG.WARN.badSettings);
+      // [DECISION] Settings fall back field by field: each field is tried alone, and a bad one keeps its default.
+      const rawHours = Array.isArray(rawSet.hours) && rawSet.hours.length === 7 ? rawSet.hours : defaultHours;
+      const fields = { startDate: rawSet.startDate, hours: rawHours, blocked: Array.isArray(rawSet.blocked) ? rawSet.blocked : [], sessionMinutes: rawSet.sessionMinutes, breakMinutes: rawSet.breakMinutes, dayStart: rawSet.dayStart, bufferDays: rawSet.bufferDays, restDay: rawSet.restDay };
+      let settingsBad = false;
+      Object.keys(fields).forEach((key) => {
+        if (fields[key] === undefined) return;
+        const one = {}; one[key] = fields[key];
+        if (!setSettings(state, one).ok) settingsBad = true;
+      });
+      if (settingsBad) warnings.push(MSG.WARN.badSettings);
       let maxNum = 0;
+      // [SECURITY] Imported ids must look like `sub12` / `m3`; anything else (for example `__proto__`) is replaced by a fresh id.
+      const ID_SHAPE = /^[a-z]+\d{1,9}$/;
       const noteId = (id) => { const m = /^[a-z]+(\d+)$/.exec(str(id)); if (m) maxNum = Math.max(maxNum, Number(m[1])); };
-      const usedNames = {}, seenIds = {};
+      const usedNames = Object.create(null), seenIds = Object.create(null);
       raw.subjects.forEach((sub) => {
         if (!sub || typeof sub !== "object") return;
@@ -1383,5 +1385,5 @@
         if (!isValidDate(sub.examDate)) { warnings.push(MSG.WARN.badExam); return; }
         let sid = str(sub.id).trim();
-        if (!sid || seenIds[sid]) sid = "sub" + (state.nextId++);
+        if (!ID_SHAPE.test(sid) || seenIds[sid]) sid = "sub" + (state.nextId++);
         seenIds[sid] = true; noteId(sid); usedNames[name.toLowerCase()] = true;
         const conf = sub.confidence === null || sub.confidence === undefined || sub.confidence === "" ? null : cleanInt(sub.confidence, 1, 5, null);
@@ -1392,5 +1394,5 @@
       let skippedCount = 0;
       (Array.isArray(raw.sessions) ? raw.sessions : []).forEach((x) => {
-        if (!x || typeof x !== "object") { skippedCount++; return; }
+        if (!x || typeof x !== "object" || state.sessions.length >= LIMITS.MAX_SESSIONS) { skippedCount++; return; }
         const sub = findSubject(state, str(x.subjectId));
         const date = str(x.date).trim();
@@ -1399,5 +1401,5 @@
         if (!sub || !isValidDate(date) || date >= sub.examDate || startMin === null || startMin < 0 || minutes === null || startMin + minutes > LIMITS.DAY_MINUTES) { skippedCount++; return; }
         let sid = str(x.id).trim();
-        if (!sid || state.sessions.some((s) => s.id === sid)) sid = "m" + (state.nextId++);
+        if (!ID_SHAPE.test(sid) || state.sessions.some((s) => s.id === sid)) sid = "m" + (state.nextId++);
         noteId(sid);
         state.sessions.push({ id: sid, date: date, startMin: startMin, endMin: startMin + minutes, minutes: minutes, subjectId: sub.id, manual: !!x.manual });
@@ -1405,5 +1407,5 @@
       if (skippedCount) warnings.push(skippedCount + " " + MSG.WARN.invalidSessions);
       sortSessions(state);
-      const counts = {}, mins = {};
+      const counts = Object.create(null), mins = Object.create(null);
       state.sessions.forEach((x) => { counts[x.subjectId] = (counts[x.subjectId] || 0) + 1; mins[x.subjectId] = (mins[x.subjectId] || 0) + x.minutes; });
       state.subjects.forEach((sub) => {
@@ -2131,4 +2133,5 @@
       const file = input.files && input.files[0];
       if (!file) return;
+      if (file.size > LIMITS.MAX_IMPORT_BYTES) { input.value = ""; showStatus(MSG.ERR.importTooBig, "err"); return; }
       file.text().then((text) => {
         const r = importJson(text);
```
