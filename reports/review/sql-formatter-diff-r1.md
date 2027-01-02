# sql-formatter source diff (r1)
Only src/sql-formatter.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/sql-formatter.html
+++ after/src/sql-formatter.html
@@ -1028,4 +1028,8 @@
 // [SEC:lint-statements]
 const NEW_STATEMENT_VERBS = new Set(["SELECT", "INSERT", "UPDATE", "DELETE", "CREATE", "ALTER", "DROP", "TRUNCATE", "MERGE"]);
+// Words after which UPDATE/DELETE is part of the same statement (FOR UPDATE, ON DELETE, ON DUPLICATE KEY UPDATE, WHEN MATCHED THEN UPDATE, triggers).
+const STATEMENT_GLUE = new Set(["FOR", "DO", "ON", "KEY", "THEN", "AFTER", "BEFORE", "OR", "OF"]);
+// Statements whose body may name UPDATE/DELETE as privileges, trigger events or merge actions.
+const NO_SPLIT_HEADS = new Set(["CREATE", "ALTER", "GRANT", "REVOKE", "MERGE"]);
 /**
  * Warn about top-level UPDATE or DELETE statements with no WHERE clause.
@@ -1037,28 +1041,34 @@
 function lintStatementRules(visible) {
   const out = [];
-  let atStart = true;
+  let depth = 0;
+  let head = "";
+  let pending = null;
+  const flush = () => { if (pending) { out.push({ level: "warning", message: MSG.noWhere(pending) }); pending = null; } };
   for (let k = 0; k < visible.length; k++) {
     const t = visible[k];
-    if (atStart && (t.kw === "UPDATE" || t.kw === "DELETE")) {
-      let depth = 0;
-      let hasWhere = false;
-      let nextStart = -1;
-      for (let j = k + 1; j < visible.length; j++) {
-        const u = visible[j];
-        if (u.type === "punct") {
-          if (u.value === "(") depth++;
-          else if (u.value === ")") { if (depth > 0) depth--; }
-          else if (u.value === ";" && depth === 0) break;
-        }
-        if (depth === 0 && u.kw === "WHERE") { hasWhere = true; break; }
-        // A new top-level statement verb ends this statement even without a semicolon.
-        if (depth === 0 && u.kw && NEW_STATEMENT_VERBS.has(u.kw) && !(visible[j - 1].kw === "FOR" || visible[j - 1].kw === "DO" || visible[j - 1].kw === "ON")) { nextStart = j; break; }
+    if (t.type === "punct") {
+      if (t.value === "(") depth++;
+      else if (t.value === ")") { if (depth > 0) depth--; }
+      else if (t.value === ";" && depth === 0) { flush(); head = ""; }
+      continue;
+    }
+    if (depth !== 0) continue;
+    if (head === "") { head = t.kw || "?"; if (t.kw === "UPDATE" || t.kw === "DELETE") pending = t.kw; continue; }
+    if (!t.kw) continue;
+    if (NEW_STATEMENT_VERBS.has(t.kw)) {
+      // Any top-level statement verb starts a new statement, whether or not the last one had a WHERE.
+      const prev = visible[k - 1];
+      const glued = (prev.kw && STATEMENT_GLUE.has(prev.kw)) || (prev.type === "punct" && prev.value === ",");
+      const inside = NO_SPLIT_HEADS.has(head) && (t.kw === "UPDATE" || t.kw === "DELETE");
+      if (!glued && !inside) {
+        flush();
+        head = t.kw;
+        if (t.kw === "UPDATE" || t.kw === "DELETE") pending = t.kw;
+        continue;
       }
-      if (!hasWhere) out.push({ level: "warning", message: MSG.noWhere(t.kw) });
-      if (nextStart >= 0) { atStart = true; k = nextStart - 1; continue; }
-    }
-    if (t.type === "punct" && t.value === ";") atStart = true;
-    else atStart = false;
-  }
+    }
+    if (t.kw === "WHERE") pending = null;
+  }
+  flush();
   return out;
 }
```
