# svg-converter source diff (step3)
Only src/svg-converter.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/svg-converter.html
+++ after/src/svg-converter.html
@@ -3810,5 +3810,5 @@
       var tag = "<svg";
       for (var k = 0; k < out.length; k++) tag += " " + out[k].name + '="' + escapeAttr(out[k].value) + '"';
-      tag += ">";
+      tag += /\/\s*>$/.test(span.text) ? "/>" : ">";
       var built = svg.slice(0, span.start) + tag + svg.slice(span.end);
       return { ok: true, svg: built, counts: san.counts, external: san.external };
@@ -3835,4 +3835,6 @@
       resultUrls: [],   // blob URLs to revoke when results are cleared
       previewToken: 0,  // stale preview guard
+      convGen: 0,       // bumped by clearResults: a running batch that sees a new value stops
+      readGen: 0,       // bumped by Reset: file reads that started earlier are dropped
       converting: false
     };
@@ -4066,7 +4068,9 @@
       for (var i = 0; i < fileList.length; i++) files.push(fileList[i]);
       if (!files.length) return Promise.resolve();
+      var rgen = STATE.readGen;
       var chain = Promise.resolve();
       files.forEach(function (file) {
         chain = chain.then(function () {
+          if (rgen !== STATE.readGen) return null;
           var name = file && file.name ? String(file.name) : "SVG file";
           if (STATE.entries.length >= MAX_FILES) {
@@ -4079,4 +4083,5 @@
           }
           return readFileText(file).then(function (text) {
+            if (rgen !== STATE.readGen) return;
             var made = makeEntry(name, text, file.size);
             if (made.entry) STATE.entries.push(made.entry);
@@ -4086,4 +4091,5 @@
       });
       return chain.then(function () {
+        if (rgen !== STATE.readGen) return;
         clearResults();
         renderResults();
@@ -4232,4 +4238,9 @@
      */
     function clearResults() {
+      STATE.convGen++;
+      if (STATE.converting) {
+        STATE.converting = false;
+        $("convert-btn").disabled = false;
+      }
       STATE.results = [];
       STATE.resultUrls.forEach(function (u) { URL.revokeObjectURL(u); });
@@ -4284,7 +4295,9 @@
       var mime = mimeFor(settings.format);
       var bg = effectiveBackground(settings, settings.format);
+      var gen = STATE.convGen;
       var chain = Promise.resolve();
       STATE.entries.forEach(function (entry) {
         chain = chain.then(function () {
+          if (gen !== STATE.convGen) return null;
           var dims = computeDimensions(settings, entry.info);
           if (!dims.ok) {
@@ -4299,4 +4312,5 @@
           }
           return rasteriseSvg(built.svg, dims.width, dims.height, mime, bg).then(function (r) {
+            if (gen !== STATE.convGen) return;
             if (r.ok) {
               var url = URL.createObjectURL(r.blob);
@@ -4309,5 +4323,8 @@
             }
           });
+        }).catch(function () {
+          if (gen === STATE.convGen) STATE.results.push({ name: entry.name, error: fill(MSG.RENDER_FAILED, { name: entry.name }) });
         }).then(function () {
+          if (gen !== STATE.convGen) return null;
           done++;
           progress.value = Math.round((done / total) * 100);
@@ -4316,4 +4333,5 @@
       });
       return chain.then(function () {
+        if (gen !== STATE.convGen) return;
         STATE.converting = false;
         $("convert-btn").disabled = false;
@@ -4403,4 +4421,5 @@
       STATE.errors = [];
       STATE.previewToken++;
+      STATE.readGen++;
       $("paste-svg").value = "";
       $("format-select").value = "png";
```
