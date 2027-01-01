# csv-cleaner source diff (r1)
Only src/csv-cleaner.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/csv-cleaner.html
+++ after/src/csv-cleaner.html
@@ -1002,5 +1002,5 @@
       let dedupeKey = ALL_COLUMNS;
       if (picked.indexOf(DEDUPE_COL_PREFIX) === 0) {
-        const at = resolveKeyIndex(picked.slice(DEDUPE_COL_PREFIX.length), unionHeaders(state.tables, $("opt-merge").checked));
+        const at = unionHeaders(state.tables, $("opt-merge").checked).indexOf(picked.slice(DEDUPE_COL_PREFIX.length)); // exact lookup: a header named __all__ is not the All columns sentinel
         if (at >= 0) dedupeKey = at;
       }
```
