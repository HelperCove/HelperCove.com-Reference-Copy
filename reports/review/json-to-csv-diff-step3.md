# json-to-csv source diff (step3)
Only src/json-to-csv.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/json-to-csv.html
+++ after/src/json-to-csv.html
@@ -326,6 +326,6 @@
      */
     function flattenRow(obj, flatten) {
-      if (!isPlainObject(obj)) { var wrap = {}; wrap.value = obj; return wrap; }
-      var out = {};
+      if (!isPlainObject(obj)) { var wrap = Object.create(null); wrap.value = obj; return wrap; }
+      var out = Object.create(null); // null prototype so a "__proto__" key stays an ordinary column
       if (!flatten) {
         Object.keys(obj).forEach(function (k) { out[k] = obj[k]; });
@@ -421,4 +421,19 @@
       var allArrays = rawRows.every(function (r) { return Array.isArray(r); });
       var lines = [];
+      var outBytes = 0;   // running UTF-8 size of the CSV (lines plus CRLF joins)
+      var overflow = false;
+      /**
+       * Adds one record and tracks the output size so the 20 MB cap stops work early.
+       * @param {string} line - one finished CSV record.
+       * @returns {boolean} false once the output cap is passed.
+       * EDGE: counts 2 bytes per CRLF join.
+       * WHY: the cap must bound memory, not be checked after everything is built.
+       */
+      function addLine(line) {
+        outBytes += utf8Bytes(line) + (lines.length ? 2 : 0);
+        if (outBytes > MAX_OUTPUT) { overflow = true; return false; }
+        lines.push(line);
+        return true;
+      }
       var columnCount = 0;
       var headerIncluded = false;
@@ -426,9 +441,9 @@
         rawRows.forEach(function (r) { if (r.length > columnCount) columnCount = r.length; });
         if (columnCount === 0) return { ok: false, errors: [MSG.noColumns] };
-        rawRows.forEach(function (r) {
+        for (var ri = 0; ri < rawRows.length && !overflow; ri += 1) {
           var cells = [];
-          for (var i = 0; i < columnCount; i += 1) cells.push(escapeField(cellText(r[i]), delim.char));
-          lines.push(cells.join(delim.char));
-        });
+          for (var i = 0; i < columnCount; i += 1) cells.push(escapeField(cellText(rawRows[ri][i]), delim.char));
+          addLine(cells.join(delim.char));
+        }
       } else {
         var columns = [];
@@ -443,12 +458,13 @@
         headerIncluded = headerWanted;
         if (headerWanted) {
-          lines.push(columns.map(function (k) { return escapeField(k, delim.char); }).join(delim.char));
+          addLine(columns.map(function (k) { return escapeField(k, delim.char); }).join(delim.char));
         }
-        flatRows.forEach(function (flat) {
-          lines.push(columns.map(function (k) { return escapeField(cellText(flat[k]), delim.char); }).join(delim.char));
-        });
-      }
+        for (var fi = 0; fi < flatRows.length && !overflow; fi += 1) {
+          var flat = flatRows[fi];
+          addLine(columns.map(function (k) { return escapeField(cellText(flat[k]), delim.char); }).join(delim.char));
+        }
+      }
+      if (overflow) return { ok: false, errors: [MSG.outTooBig] };
       var csv = lines.join("\r\n");
-      if (utf8Bytes(csv) > MAX_OUTPUT) return { ok: false, errors: [MSG.outTooBig] };
       return { ok: true, csv: csv, rowCount: rawRows.length, columnCount: columnCount, delimiterLabel: delim.label, headerIncluded: headerIncluded };
     }
@@ -623,6 +639,6 @@
       if (!file) return;
       var okType = /\.(json|txt)$/i.test(file.name) || file.type === "application/json" || file.type === "text/plain";
-      if (!okType) { showErrors([MSG.badFile]); setStatus("", ""); return; }
-      if (file.size > MAX_INPUT) { showErrors([MSG.tooBig]); setStatus("", ""); return; }
+      if (!okType) { renderInvalid([MSG.badFile]); setStatus("", ""); return; }
+      if (file.size > MAX_INPUT) { renderInvalid([MSG.tooBig]); setStatus("", ""); return; }
       var reader = new FileReader();
       reader.onload = function () {
@@ -631,6 +647,6 @@
         runConvert();
       };
-      reader.onerror = function () { showErrors([MSG.readErr]); };
-      reader.onabort = function () { showErrors([MSG.readErr]); };
+      reader.onerror = function () { renderInvalid([MSG.readErr]); };
+      reader.onabort = function () { renderInvalid([MSG.readErr]); };
       reader.readAsText(file, "utf-8");
     }
@@ -645,4 +661,8 @@
     function scheduleConvert() {
       if (state.timer) clearTimeout(state.timer);
+      // Exports stay off until the current text converts, so stale CSV cannot be copied or downloaded.
+      state.csv = "";
+      $("copyBtn").disabled = true;
+      $("downloadBtn").disabled = true;
       state.timer = setTimeout(function () { state.timer = 0; runConvert(); }, DEBOUNCE_MS);
     }
```
