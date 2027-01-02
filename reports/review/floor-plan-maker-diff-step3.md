# floor-plan-maker source diff (step3)
Only src/floor-plan-maker.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/floor-plan-maker.html
+++ after/src/floor-plan-maker.html
@@ -385,5 +385,6 @@
       wallMin: 50, wallMax: 1000, history: 50, projectChars: 2000000,
       rooms: 200, items: 500, openingsPerWall: 20, noteMax: 120,
-      projectNameMax: 60, tableRowsPdf: 9
+      projectNameMax: 60, tableRowsPdf: 9,
+      coordMax: 1000000, fileBytes: 2000000, pngWidth: 1600, pngMaxSide: 8000
     });
     var WALLS = Object.freeze(["top", "right", "bottom", "left"]);
@@ -427,5 +428,7 @@
       pdfBusy: "Building the PDF…",
       pdfFail: "Could not build the PDF in this browser.",
-      printReady: "Print view ready."
+      printReady: "Print view ready.",
+      pngFail: "Could not build the PNG in this browser.",
+      openingWidth: "Opening width must be greater than 0."
     });
 
@@ -447,4 +450,14 @@
     });
     var FURNITURE_KINDS = Object.keys(FURNITURE);
+    /**
+     * Check a value is one of the fixed furniture kinds (own keys only).
+     * @param {*} kind - candidate kind.
+     * @returns {boolean} true for a string that is an own key of FURNITURE.
+     * EDGE: "constructor", "toString", "__proto__" and non-strings return false.
+     * WHY: plain-object lookup would accept inherited keys from untrusted files.
+     */
+    function isFurnitureKind(kind) {
+      return typeof kind === "string" && Object.prototype.hasOwnProperty.call(FURNITURE, kind);
+    }
 
     // [SEC:units-parse]
@@ -468,10 +481,10 @@
         var inch = m[2] !== undefined ? Number(m[2]) : 0;
         var mmFeet = Math.round(ft * MM_PER_FT + inch * MM_PER_IN);
-        return mmFeet > 0 ? { ok: true, valueMm: mmFeet } : { ok: false, error: MSG.length };
+        return isFinite(mmFeet) && mmFeet > 0 ?{ ok: true, valueMm: mmFeet } : { ok: false, error: MSG.length };
       }
       m = s.match(/^(\d+(?:\.\d+)?)\s*(?:"|in|inch|inches)$/);
       if (m) {
         var mmIn = Math.round(Number(m[1]) * MM_PER_IN);
-        return mmIn > 0 ? { ok: true, valueMm: mmIn } : { ok: false, error: MSG.length };
+        return isFinite(mmIn) && mmIn > 0 ?{ ok: true, valueMm: mmIn } : { ok: false, error: MSG.length };
       }
       m = s.match(/^(\d+(?:\.\d+)?)\s*(mm|cm|metres?|meters?|m)$/);
@@ -937,4 +950,7 @@
       var room = findRoomIn(project, roomId);
       if (!room || WALLS.indexOf(wall) < 0) return { ok: false, error: MSG.roomMissing };
+      if (project.openings.filter(function (o) { return o.roomId === room.id && o.wall === wall; }).length >= LIMITS.openingsPerWall) {
+        return { ok: false, error: MSG.wallFull };
+      }
       var k = kind === "window" ? "window" : "door";
       var op = { id: nextId(project, "opening"), roomId: room.id, wall: wall, kind: k, offset: Number(offset) || 0, width: k === "door" ? 900 : 1200 };
@@ -996,4 +1012,5 @@
     function normalize90(r) {
       var n = Math.round((Number(r) || 0) / 90) * 90;
+      if (!isFinite(n)) return 0;
       return ((n % 360) + 360) % 360;
     }
@@ -1013,5 +1030,5 @@
      */
     function addItem(project, kind, x, y, width, depth, rotation) {
-      if (!FURNITURE[kind]) return { ok: false, error: MSG.itemSize };
+      if (!isFurnitureKind(kind)) return { ok: false, error: MSG.itemSize };
       if (project.items.length >= LIMITS.items) return { ok: false, error: MSG.itemLimit };
       var def = FURNITURE[kind];
@@ -1244,4 +1261,14 @@
       return n;
     }
+    /**
+     * Clamp a plan coordinate into +/- LIMITS.coordMax millimetres.
+     * @param {number} v - coordinate in mm.
+     * @returns {number} clamped integer.
+     * EDGE: non-finite input returns -coordMax; callers check isFinite first.
+     * WHY: imported positions must not overflow bounds, PNG or PDF maths.
+     */
+    function clampCoord(v) {
+      return clampNum(v, -LIMITS.coordMax, LIMITS.coordMax);
+    }
     // [SEC:project-parse]
     // [SECURITY] Project file text is untrusted: check the app id, clamp all sizes and keep names as plain strings.
@@ -1299,5 +1326,5 @@
           width: clampNum(w, LIMITS.sideMin, LIMITS.sideMax), length: clampNum(l, LIMITS.sideMin, LIMITS.sideMax),
           wallThickness: isFinite(Number(r.wallThickness)) ? clampNum(r.wallThickness, LIMITS.wallMin, LIMITS.wallMax) : project.settings.wallThickness,
-          x: isFinite(Number(r.x)) ? Math.round(Number(r.x)) : 0, y: isFinite(Number(r.y)) ? Math.round(Number(r.y)) : 0
+          x: isFinite(Number(r.x)) ? clampCoord(r.x) : 0, y: isFinite(Number(r.y)) ? clampCoord(r.y) : 0
         };
         project.rooms.push(room);
@@ -1305,9 +1332,14 @@
       var byRoom = {};
       project.rooms.forEach(function (r) { byRoom[r.id] = r; });
+      var wallCount = {};
       var openingsIn = Array.isArray(raw.openings) ? raw.openings : [];
-      openingsIn.forEach(function (o) {
+      openingsIn.slice(0, LIMITS.rooms * 4 * LIMITS.openingsPerWall).forEach(function (o) {
         if (!o || typeof o !== "object") return;
-        var room = byRoom[String(o.roomId)];
+        var room = Object.prototype.hasOwnProperty.call(byRoom, String(o.roomId)) ? byRoom[String(o.roomId)] : null;
         if (!room || WALLS.indexOf(o.wall) < 0) return;
+        var wallKey = room.id + "|" + o.wall;
+        var seen = Object.prototype.hasOwnProperty.call(wallCount, wallKey) ? wallCount[wallKey] : 0;
+        if (seen >= LIMITS.openingsPerWall) return;
+        wallCount[wallKey] = seen + 1;
         var op = {
           id: uniqueId("opening", o.id), roomId: room.id, wall: o.wall,
@@ -1320,5 +1352,5 @@
       var itemsIn = Array.isArray(raw.items) ? raw.items : [];
       itemsIn.slice(0, LIMITS.items).forEach(function (it) {
-        if (!it || typeof it !== "object" || !FURNITURE[it.kind]) return;
+        if (!it || typeof it !== "object" || !isFurnitureKind(it.kind)) return;
         var def = FURNITURE[it.kind];
         var w = isFinite(Number(it.width)) ? clampNum(it.width, LIMITS.itemMin, LIMITS.itemMax) : def.width;
@@ -1326,6 +1358,6 @@
         var item = {
           id: uniqueId("item", it.id), kind: it.kind,
-          x: isFinite(Number(it.x)) ? Math.round(Number(it.x)) : 0,
-          y: isFinite(Number(it.y)) ? Math.round(Number(it.y)) : 0,
+          x: isFinite(Number(it.x)) ? clampCoord(it.x) : 0,
+          y: isFinite(Number(it.y)) ? clampCoord(it.y) : 0,
           width: w, depth: d, rotation: normalize90(it.rotation)
         };
@@ -2488,5 +2520,5 @@
         var tag = (t.tagName || "").toUpperCase();
         var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(tag) || t.isContentEditable;
-        if ((e.ctrlKey || e.metaKey) && !e.altKey) {
+        if ((e.ctrlKey || e.metaKey) && !e.altKey && !typing) {
           var k = String(e.key).toLowerCase();
           if (k === "z") { e.preventDefault(); if (e.shiftKey) redo(); else undo(); return; }
@@ -2695,6 +2727,10 @@
           img.onload = function () {
             try {
-              var w = 1600;
+              var w = LIMITS.pngWidth;
               var h = Math.max(1, Math.round(w * built.vd / built.vw));
+              if (!isFinite(h) || h > LIMITS.pngMaxSide) {
+                h = LIMITS.pngMaxSide;
+                w = Math.max(1, Math.min(LIMITS.pngWidth, Math.round(h * built.vw / built.vd)));
+              }
               var canvas = document.createElement("canvas");
               canvas.width = w;
@@ -2851,4 +2887,5 @@
       function openProjectFile(file) {
         if (!file) return;
+        if (file.size > LIMITS.fileBytes) { els.fileInput.value = ""; status(MSG.projectTooBig, "err"); return; }
         var reader = new FileReader();
         reader.onload = function () {
```
