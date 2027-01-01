# csv-cleaner source diff (step3)
Only src/csv-cleaner.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/csv-cleaner.html
+++ after/src/csv-cleaner.html
@@ -328,5 +328,5 @@
     const DEBOUNCE_MS = 200;                           // [PERF] wait before recomputing a large data set (spec)
     const ALL_COLUMNS = "__all__";                     // [DECISION] select value meaning "dedupe on every column"
-    const KEY_SEPARATOR = "\u0000";                    // [DECISION] NUL cannot be typed in a normal CSV cell, so keys cannot collide
+    const DEDUPE_COL_PREFIX = "col:";                  // [DECISION] select values for one column start with this, so a header named __all__ never equals ALL_COLUMNS
     const CSV_BOM = "\uFEFF";                          // UTF-8 byte order mark written at the start of the download
     const DOWNLOAD_NAME = "cleaned.csv";               // [DECISION] export file name from the spec
@@ -607,9 +607,9 @@
         work = work.filter(function (r) {
           const parts = keyIndex >= 0 ? [r[keyIndex]] : r;
-          const key = parts.map(function (p) {
+          const key = JSON.stringify(parts.map(function (p) {
             let s = String(p === null || p === undefined ? "" : p).trim();
             if (o.ignoreCase) s = s.toLowerCase();
             return s;
-          }).join(KEY_SEPARATOR);
+          }));
           if (seen[key]) { duplicatesRemoved += 1; return false; }
           seen[key] = true;
@@ -789,5 +789,5 @@
       for (let i = 0; i < fileList.length; i++) files.push(fileList[i]);
       if (!files.length) return;
-      const token = ++state.loadToken;
+      const token = state.loadToken;
       const errors = [];
       const accepted = [];
@@ -979,5 +979,5 @@
       const sel = $("dedupe-key");
       let keep = state.dedupeKey;
-      if (union.indexOf(keep) === -1) keep = ALL_COLUMNS;
+      if (keep.indexOf(DEDUPE_COL_PREFIX) !== 0 || union.indexOf(keep.slice(DEDUPE_COL_PREFIX.length)) === -1) keep = ALL_COLUMNS;
       const signature = JSON.stringify(union);
       if (signature !== state.dedupeSignature) {
@@ -985,5 +985,5 @@
         sel.textContent = "";
         appendOption(sel, ALL_COLUMNS, MSG.allColumns);
-        union.forEach(function (h) { appendOption(sel, h, h); });
+        union.forEach(function (h) { appendOption(sel, DEDUPE_COL_PREFIX + h, h); });
       }
       sel.value = keep;
@@ -999,4 +999,10 @@
      */
     function readOptions() {
+      const picked = $("dedupe-key").value || ALL_COLUMNS;
+      let dedupeKey = ALL_COLUMNS;
+      if (picked.indexOf(DEDUPE_COL_PREFIX) === 0) {
+        const at = resolveKeyIndex(picked.slice(DEDUPE_COL_PREFIX.length), unionHeaders(state.tables, $("opt-merge").checked));
+        if (at >= 0) dedupeKey = at;
+      }
       return {
         trim: $("opt-trim").checked,
@@ -1005,5 +1011,5 @@
         ignoreCase: $("opt-ignore-case").checked,
         merge: $("opt-merge").checked,
-        dedupeKey: $("dedupe-key").value || ALL_COLUMNS,
+        dedupeKey: dedupeKey,
         hiddenColumns: state.hidden.slice()
       };
```
