# sql-formatter source diff (step3)
Only src/sql-formatter.html changed in this step. Read this diff, not the whole page.

```diff
--- before/src/sql-formatter.html
+++ after/src/sql-formatter.html
@@ -274,4 +274,6 @@
 const MSG = Object.freeze({
   tooLarge: "Input is larger than 200,000 characters — nothing changed",
+  tooDeep: "Subqueries are nested more than 50 levels deep — nothing changed",
+  diffApprox: "Input is too large for an exact line diff; unchanged lines in the changed block are shown as removed and added.",
   formatted: "Formatted on your device.",
   nothing: "Nothing to format.",
@@ -315,10 +317,12 @@
 // [LIMIT] LCS table cap in cells; above this the middle block is shown as all removed then all added.
 const DIFF_CELL_LIMIT = 4000000;
+// [LIMIT] Deepest subquery nesting the formatter lays out (indent grows per level; bounds output size).
+const MAX_NESTING = 50;
 // [DECISION] Default sample is the one simple query named in the spec.
 const DEFAULT_SAMPLE = "select u.id, u.name, count(o.id) as orders from users u left join orders o on o.user_id = u.id where u.active = true and u.created_at >= '2026-01-01' group by u.id, u.name order by orders desc limit 20;";
 
 // [SEC:keywords]
-// [DECISION] Fixed keyword list from the spec; BY is included so GROUP BY and ORDER BY phrases match.
-const KEYWORDS = new Set(("SELECT FROM WHERE AND OR NOT IN IS NULL LIKE ILIKE BETWEEN EXISTS CASE WHEN THEN ELSE END AS ON USING JOIN INNER LEFT RIGHT FULL OUTER CROSS NATURAL UNION ALL DISTINCT GROUP BY ORDER HAVING LIMIT OFFSET INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE VIEW INDEX ALTER DROP PRIMARY KEY FOREIGN REFERENCES UNIQUE CHECK DEFAULT CONSTRAINT INT INTEGER BIGINT SMALLINT TEXT VARCHAR CHAR DATE TIMESTAMP BOOLEAN NUMERIC DECIMAL FLOAT REAL JSON JSONB SERIAL WITH RECURSIVE RETURNING CONFLICT DO NOTHING OVER PARTITION ROWS RANGE PRECEDING FOLLOWING UNBOUNDED CURRENT ROW ASC DESC NULLS FIRST LAST CAST TRUE FALSE IF BEGIN COMMIT ROLLBACK TRANSACTION GRANT REVOKE TRUNCATE EXPLAIN ANALYZE TOP PERCENT MERGE MATCHED LATERAL FETCH NEXT ONLY INTERSECT EXCEPT WINDOW FILTER WITHIN ESCAPE COLLATE ANY SOME").split(" "));
+// [DECISION] Fixed keyword list from the spec; BY is included so GROUP BY and ORDER BY phrases match, and FOR so the spec phrase FOR UPDATE can merge.
+const KEYWORDS = new Set(("SELECT FROM WHERE AND OR NOT IN IS NULL LIKE ILIKE BETWEEN EXISTS CASE WHEN THEN ELSE END AS ON USING JOIN INNER LEFT RIGHT FULL OUTER CROSS NATURAL UNION ALL DISTINCT GROUP BY ORDER HAVING LIMIT OFFSET INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE VIEW INDEX ALTER DROP PRIMARY KEY FOREIGN REFERENCES UNIQUE CHECK DEFAULT CONSTRAINT INT INTEGER BIGINT SMALLINT TEXT VARCHAR CHAR DATE TIMESTAMP BOOLEAN NUMERIC DECIMAL FLOAT REAL JSON JSONB SERIAL WITH RECURSIVE RETURNING CONFLICT DO NOTHING OVER PARTITION ROWS RANGE PRECEDING FOLLOWING UNBOUNDED CURRENT ROW ASC DESC NULLS FIRST LAST CAST TRUE FALSE IF BEGIN COMMIT ROLLBACK TRANSACTION GRANT REVOKE TRUNCATE EXPLAIN ANALYZE TOP PERCENT MERGE MATCHED LATERAL FETCH NEXT ONLY INTERSECT EXCEPT WINDOW FILTER WITHIN ESCAPE COLLATE ANY SOME FOR").split(" "));
 // [SEC:phrases]
 // [DECISION] Phrase list is ordered longest first so LEFT OUTER JOIN wins over LEFT JOIN.
@@ -794,5 +798,6 @@
     }
     // [SEC:format-clauses]
-    if (kw && CLAUSE_HEADS.has(kw)) {
+    // Clause words inside expression parentheses (OVER (ORDER BY x), EXTRACT(year FROM d)) stay inline.
+    if (kw && CLAUSE_HEADS.has(kw) && inlineDepth === 0) {
       startLine(stmtBase, txt, tok);
       let extra = 0;
@@ -867,4 +872,5 @@
     if (tok.type === "punct" && tok.value === "(" && nextTok && nextTok.kw &&
         (nextTok.kw === "SELECT" || nextTok.kw === "WITH")) {
+      if (stack.length >= MAX_NESTING) return { ok: false, error: MSG.tooDeep };
       let openIndent;
       if (clause) {
@@ -1021,4 +1027,5 @@
 
 // [SEC:lint-statements]
+const NEW_STATEMENT_VERBS = new Set(["SELECT", "INSERT", "UPDATE", "DELETE", "CREATE", "ALTER", "DROP", "TRUNCATE", "MERGE"]);
 /**
  * Warn about top-level UPDATE or DELETE statements with no WHERE clause.
@@ -1036,4 +1043,5 @@
       let depth = 0;
       let hasWhere = false;
+      let nextStart = -1;
       for (let j = k + 1; j < visible.length; j++) {
         const u = visible[j];
@@ -1044,6 +1052,9 @@
         }
         if (depth === 0 && u.kw === "WHERE") { hasWhere = true; break; }
+        // A new top-level statement verb ends this statement even without a semicolon.
+        if (depth === 0 && u.kw && NEW_STATEMENT_VERBS.has(u.kw) && !(visible[j - 1].kw === "FOR" || visible[j - 1].kw === "DO" || visible[j - 1].kw === "ON")) { nextStart = j; break; }
       }
       if (!hasWhere) out.push({ level: "warning", message: MSG.noWhere(t.kw) });
+      if (nextStart >= 0) { atStart = true; k = nextStart - 1; continue; }
     }
     if (t.type === "punct" && t.value === ";") atStart = true;
@@ -1132,5 +1143,7 @@
   const n = midA.length;
   const m = midB.length;
+  let approximate = false;
   if (n * m > DIFF_CELL_LIMIT) {
+    approximate = true;
     for (let x = 0; x < n; x++) { out.push({ type: "del", text: midA[x] }); removed++; }
     for (let y = 0; y < m; y++) { out.push({ type: "add", text: midB[y] }); added++; }
@@ -1154,5 +1167,5 @@
   }
   for (let k = endA; k < a.length; k++) out.push({ type: "same", text: a[k] });
-  return { lines: out, added: added, removed: removed };
+  return { lines: out, added: added, removed: removed, approximate: approximate };
 }
 
@@ -1283,5 +1296,6 @@
   box.textContent = "";
   const changed = diff.added > 0 || diff.removed > 0;
-  byId("diff-summary").textContent = changed ? diff.added + " added, " + diff.removed + " removed" : MSG.noChanges;
+  const counts = changed ? diff.added + " added, " + diff.removed + " removed" : MSG.noChanges;
+  byId("diff-summary").textContent = diff.approximate ? counts + ". " + MSG.diffApprox : counts;
   for (let k = 0; k < diff.lines.length; k++) {
     const item = diff.lines[k];
```
