# sql-formatter — Step 3 fixes (FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2027-01-02)

Only `src/sql-formatter.html` edited. Every example below was run in Node on the changed code (temp script outside the repo, deleted after).

- **L3-1 (Med) Fixed** — [SEC:format-clauses]: clause heads apply only at `inlineDepth === 0`. `select max(a) over (partition by b order by c) m, x from t` → `SELECT\n  max(a) OVER (PARTITION BY b ORDER BY c) m,\n  x\nFROM\n  t\n`; `select extract(year from d), y from t` → `extract(year FROM d),` stays inline. Spec cases 1-6 re-run: unchanged.
- **L3-2 (Low) Accepted** — operator runs are one token per spec (`y>=+3` → `y >=+ 3`); spec-conforming, no change.
- **S2-1 (Med) Fixed** — [SEC:format-subquery] + [SEC:limits]: new `MAX_NESTING = 50` and `MSG.tooDeep`; formatSQL returns `{ok:false}` above 50 nested subquery levels, so indent cannot grow without bound. 60 nested subqueries → `ERR Subqueries are nested more than 50 levels deep — nothing changed`; 49 nested → formats (25,197 chars); 25,000 unclosed `(select ` → rejected by lint in 27 ms.
- **S2-2 (Med) Fixed** — [SEC:keywords]: `FOR` added to KEYWORDS so the spec phrase FOR UPDATE merges. `select a from t where b = 1 for update` → `…WHERE\n  b = 1\nFOR UPDATE\n`; lower case → `for update`.
- **S2-3 (Med) Fixed** — [SEC:lint-statements]: the WHERE scan also stops at a new top-level statement verb (SELECT INSERT UPDATE DELETE CREATE ALTER DROP TRUNCATE MERGE, not after FOR/DO/ON) and re-checks from there. `DELETE FROM a DELETE FROM b WHERE x = 1` → 1 warning (first DELETE); `DELETE FROM a SELECT * FROM t WHERE x=1` → DELETE warning now shown (was suppressed); `DELETE FROM a WHERE x = 1` → none; `UPDATE t SET a=1; UPDATE u SET b=2 WHERE c=1; DELETE FROM v` → UPDATE and DELETE warnings; `… ON DELETE CASCADE` → none.
- **S2-4 (Med) Fixed (disclosed fallback)** — [SEC:line-diff] + [SEC:render-diff]: exact LCS stays up to `DIFF_CELL_LIMIT`; above it `lineDiff` sets `approximate: true` and the diff summary appends `MSG.diffApprox`. 3000 changed vs 3000 changed lines → `approximate true, 3000 added, 3000 removed`; small diff → `approximate false`. A bounded-time exact diff for 200,000 characters needs a spec decision; not done here.

Build report note: CSP line reference L32 is wrong (page line 25); report is not edited by this step. Anchor index line numbers shifted by +1 to +10 after these edits; anchors themselves unchanged (46).

## Step 6 FIXER / DEPENDENT_REVIEW round 1 (Claude Sonnet, 2027-01-02)

Only `src/sql-formatter.html` edited. S2-3 examples were run in Node through the page's own `process()` (temp script outside the repo).

- **S2-3 (Med) Fixed** — [SEC:lint-statements]: `lintStatementRules` is now one pass with a running depth and a pending UPDATE/DELETE. Every top-level statement verb (SELECT INSERT UPDATE DELETE CREATE ALTER DROP TRUNCATE MERGE) or `;` closes the previous statement, whether or not it had a WHERE or was UPDATE/DELETE. A verb does not start a statement after FOR, DO, ON, KEY, THEN, AFTER, BEFORE, OR, OF or a comma, and UPDATE/DELETE do not split inside CREATE/ALTER/GRANT/REVOKE/MERGE. Results (WHERE warnings only):
  - `DELETE FROM a WHERE id=1 DELETE FROM b` → 1 DELETE warning (second DELETE).
  - `SELECT 1 DELETE FROM b` → 1 DELETE warning.
  - `DELETE FROM a DELETE FROM b WHERE x = 1` → 1 DELETE warning (first).
  - `DELETE FROM a SELECT * FROM t WHERE x=1` → 1 DELETE warning.
  - `DELETE FROM a WHERE x = 1` → none.
  - `UPDATE t SET a=1; UPDATE u SET b=2 WHERE c=1; DELETE FROM v` → UPDATE then DELETE warnings.
  - No false warnings: `CREATE TABLE … ON DELETE CASCADE`, `SELECT * FROM t FOR UPDATE`, `INSERT … ON DUPLICATE KEY UPDATE`, `CREATE TRIGGER x AFTER UPDATE ON t …`, `GRANT SELECT, UPDATE ON t TO u`, `UPDATE t SET a=1 WHERE b=2` → none. `UPDATE t SET a = (SELECT 1 WHERE 1=1)` → UPDATE warning (inner WHERE ignored).
- **S2-4 (Med)** — not closable by a page edit. Residual S2-4: an exact LCS line diff for up to 200,000 characters per side cannot run in bounded time in a browser page (cost is quadratic in line count; linear-memory Hirschberg is still quadratic in time), and the recheck did not accept the disclosed fallback (`approximate: true` plus `MSG.diffApprox`) without a spec amendment; owner decision needed (approve the fallback as a spec amendment, or set a lower diff cap). No source edit made.

## Owner decision — S2-4 (2027-01-02)

Owner accepted the disclosed fallback above `DIFF_CELL_LIMIT` (4,000,000 line-pairs) as a spec amendment (`_team/specs/build/sql-formatter.md` updated). Fix Log #15 is `Accepted`; no source change; guard and `MSG.diffApprox` stay. S2-4 is closed by written owner acceptance.
