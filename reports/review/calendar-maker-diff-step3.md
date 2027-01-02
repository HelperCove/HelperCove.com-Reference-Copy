# calendar-maker source diff (step3)
Only src/calendar-maker.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/calendar-maker.html
+++ after/src/calendar-maker.html
@@ -1108,6 +1108,22 @@
   var s = ns.settings;
   var warnings = ns.warnings.slice();
-  var evr = normalizeEvents(rawEvents, s.year);
-  var cur = normalizeCustom(rawCustom, s.year);
+  // Weekly, daily, meal and chore sheets follow the anchor date, so use the anchor week's years (not the Year field).
+  var anchorType = s.type === "weekly" || s.type === "daily" || s.type === "meal" || s.type === "chore";
+  var viewYear = s.year, spanYears = null;
+  if (anchorType) {
+    var wkA = s.type === "daily" ? parseDate(s.anchorDate) : weekStartOf(s.anchorDate, s.weekStart);
+    var wkB = s.type === "daily" ? wkA : addDays(wkA.y, wkA.m, wkA.d, 6);
+    viewYear = wkA.y;
+    spanYears = [wkA.y, wkB.y];
+  }
+  var inSpan = function (list) {
+    if (!spanYears || !Array.isArray(list)) return list;
+    return list.filter(function (it) {
+      var p = it && typeof it === "object" ? parseDate(it.date) : null;
+      return p !== null && spanYears.indexOf(p.y) >= 0;
+    });
+  };
+  var evr = normalizeEvents(inSpan(rawEvents), spanYears ? undefined : s.year);
+  var cur = normalizeCustom(inSpan(rawCustom), spanYears ? undefined : s.year);
   warnings = warnings.concat(evr.warnings, cur.warnings);
   var events = evr.events, custom = cur.custom;
@@ -1121,6 +1137,6 @@
   else if (s.type === "chore") { data = buildChoreData(s, events, custom); fileName = "helpercove-calendar-" + data.startISO; sheetTitle = data.title; }
   else { data = buildTodoData(s); fileName = "helpercove-calendar-" + s.year + "-" + pad2(s.month); sheetTitle = data.title; }
-  var hnote = holidayNote(s.holidaySet, s.year);
-  if (s.holidaySet !== "off" && !HOLIDAYS[s.holidaySet][s.year]) warnings.push(MSG.holidayNone);
+  var hnote = holidayNote(s.holidaySet, viewYear);
+  if (s.holidaySet !== "off" && !HOLIDAYS[s.holidaySet][viewYear]) warnings.push(MSG.holidayNone);
   var paper = PAPER_SIZES[s.paper];
   var land = s.orientation === "landscape";
```
