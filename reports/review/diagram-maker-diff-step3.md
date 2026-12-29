# diagram-maker source diff (step3)
Only src/diagram-maker.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/diagram-maker.html
+++ after/src/diagram-maker.html
@@ -318,5 +318,5 @@
       fitMargin: 60, fitMaxZoom: 1.4, fitCap: 2, defaultW: 140, defaultH: 70,
       defaultTextW: 160, defaultTextH: 50, defaultNoteW: 150, defaultDiamondW: 160, defaultDiamondH: 100,
-      maxIdLen: 40
+      maxIdLen: 40, pngMaxSide: 16384, pngMaxPixels: 64000000
     };
     // [SEC:messages] Every user-facing status and error message lives here.
@@ -350,5 +350,6 @@
       exportedPngEnd: " with no watermark.",
       pngFailed: "PNG export failed in this browser.",
-      pngFailedShort: "PNG export failed.",
+      pngTooBig: "This diagram is too large for PNG export. Use SVG, or export at 1×.",
+      pngFailedShort:"PNG export failed.",
       imported: "JSON project imported.",
       importTooBig: "JSON file is too large. Use a project under 5 MB.",
@@ -783,5 +784,10 @@
         if (!s || typeof s !== "object" || TYPES.indexOf(s.type) === -1) return { error: "The file has an unsupported shape." };
         if (![s.x, s.y, s.w, s.h].every(function (n) { return typeof n === "number" && Number.isFinite(n); })) return { error: "The file has an invalid shape position." };
-        clean = Object.assign(makeShape(s.type, s.x, s.y, s.w, s.h), s);
+        clean = makeShape(s.type, s.x, s.y, s.w, s.h);
+        // Allowlist: only these own keys are copied; unknown keys and __proto__ are dropped (S2-1).
+        ["text", "fill", "stroke", "strokeWidth", "textColor", "fontSize", "dashed", "radius"].forEach(function (k) {
+          if (Object.prototype.hasOwnProperty.call(s, k)) clean[k] = s[k];
+        });
+        clean.x = s.x; clean.y = s.y; clean.w = s.w; clean.h = s.h;
         clean.id = String(s.id || uid("s", out)).slice(0, LIMITS.maxIdLen);
         if (seen[clean.id]) return { error: "The file has duplicate shape ids." };
@@ -1744,5 +1750,9 @@
       var svgStr = toSvgString(state.board, { scale: scale, background: "#ffffff" });
       if (!svgStr) { setStatus(MSG.needShape, "error"); return; }
-      var url = URL.createObjectURL(new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" }));
+      // [LIMIT] Refuse oversized rasters before any image or canvas is created (S2-2).
+      var pb = bounds(state.board);
+      var pw = Math.ceil((pb.w + 48) * scale), ph = Math.ceil((pb.h + 48) * scale);
+      if (pw > LIMITS.pngMaxSide || ph > LIMITS.pngMaxSide || pw * ph > LIMITS.pngMaxPixels) { setStatus(MSG.pngTooBig, "error"); return; }
+      var url =URL.createObjectURL(new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" }));
       var img = new Image();
       /**
```
