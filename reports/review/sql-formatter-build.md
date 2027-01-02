# sql-formatter — build report (batch-42, Step 1 BUILDER / SELF_SMOKE, Freebuff)

- **Page:** `src/sql-formatter.html` — 1 file, 1,569 lines, 71,501 B raw / 21,356 B gzip. Dist size and SHA are set by the gate (`build_and_stamp.py`); the SHA line in the page says `PENDING_STAMP`.
- **Zones:** Y — Zone 1 receipt (L1-23), Zone 2 CSS (L29-133) + markup (L136-267), Zone 3 logic (L271-1180), Zone 4 controller (L1182-1565).
- **Functions:** 48 named functions (plus named callbacks), each with a JSDoc header; 48 `/**` headers in the file.
- **`[SEC:]` anchors:** 46, all unique, one per block. Risk tags: 3 `[LIMIT]`, 7 `[DECISION]`, 5 `[SECURITY]`, 0 `[ASSUME]`, 0 `[TODO-REVIEW]`.
- **CSP:** P0 exact (L32): `default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none';`. No external assets, no storage, no network, no AI, no library.
- **Title/description:** from the spec (`SQL Formatter — Format, Lint and Diff SQL Offline`; 50 chars).

## Risk tags (line numbers)

| Tag | Lines |
|---|---|
| `[SECURITY]` | 454 (tokenizer parses untrusted SQL as data), 1244 (lint text via textContent), 1273 (diff text via textContent), 1398 (clipboard on click), 1440 (local Blob download, fixed name) |
| `[LIMIT]` | 311 (`MAX_INPUT` 200,000 chars), 313 (`DEBOUNCE_MS` 300), 315 (`DIFF_CELL_LIMIT` 4,000,000 cells) |
| `[DECISION]` | 273 (all text in `MSG`), 317 (default sample), 321 (keyword list includes BY for phrases), 324 (phrases longest first), 330 (typo map), 564 (hash comment lines outside MySQL stay comment tokens for the lint info rule), 1195 (memory-only state) |
| `[ASSUME]` | none |
| `[TODO-REVIEW]` | none |

## `[SEC:]` anchor index

messages 272 · limits 310 · keywords 320 · phrases 323 · typos 329 · options 333 · token-error 354 · scan-comments 368 · scan-strings 394 · scan-quotes 418 · scan-dollar 440 · tokenize 453 · token-comments 490 · token-literals 512 · token-hash 549 · token-words 574 · token-symbols 586 · format-merge 604 · format-case 641 · format-space 657 · format-sql 699 · format-clauses 795 · format-breaks 831 · format-subquery 865 · lint-summary 929 · lint-parens 950 · lint-tokens 973 · lint-statements 1022 · lint-sql 1055 · diff-lines 1093 · line-diff 1107 · process 1159 · dom-refs 1184 · state 1194 · read-options 1199 · render-status 1215 · render-lint 1243 · render-diff 1272 · render-buttons 1296 · run 1308 · events 1338 · copy 1397 · download 1439 · theme 1460 · web-only 1510 · init 1523

## What was built vs the spec

- **Tokenizer:** whitespace skipped; `--` comments; `#` comments only in MySQL; `/* */` block comments (nested only in PostgreSQL); PostgreSQL `$tag$…$tag$` dollar strings; `'…'` strings with `''` escape, MySQL backslash escapes, PostgreSQL `E'…'` and T-SQL `N'…'`; quoted identifiers `"…"`, `` `…` ``, `[…]` with doubled-closer escapes; numbers (`123`, `12.5`, `.5`, `1e10`); words, T-SQL `#temp`/`@var`; punctuation `, ; ( ) .`; operators `:: ->> -> #>> #> <= >= <> != || := ?| ?&` and runs of `+ - * / % < > = ! ~ | & ^ ? :`; positioned errors (`Unterminated … at line L, column C`, `Unexpected character "x"`).
- **Formatter:** keyword case upper/lower/preserve (keywords only), 2/4-space indent, trailing/leading commas; clause heads at statement base; `SELECT DISTINCT`/`SELECT ALL` on the SELECT line; list clauses (SELECT, FROM, GROUP BY, ORDER BY, SET, VALUES, RETURNING) break lines; AND/OR on new lines at content indent (BETWEEN … AND stays inline); joins at one indent with the joined table and ON/USING at two; subqueries in parentheses as nested blocks with `)` at the outer content indent and alias after `)`; expression parentheses inline; `::`, `->`, `->>` tight; `.`, `,`, `;`, `)` no space before; function calls attach `(`; `;` ends a statement with a blank line between statements; comments dropped; empty or comment-only input gives empty output; one final newline.
- **Linter:** unmatched closing parenthesis and `N unclosed parentheses.` errors; backtick identifier warning in PG/T-SQL; bracket identifier warning in PG/MySQL; LIMIT in T-SQL; SELECT TOP outside T-SQL; ILIKE outside PostgreSQL; RETURNING and ON CONFLICT in MySQL/T-SQL; `::` outside PostgreSQL; `#` comment-like info outside MySQL; top-level UPDATE/DELETE without WHERE; `SELECT *` info once; typo map warnings; tokenizer error returns one error issue; summary `N errors · N warnings · N info`.
- **Diff:** `lineDiff` LCS after CRLF normalization and dropping trailing blank lines; ordered same/del/add lines; added and removed counts.
- **UI:** SQL input with default sample, four option selects, Format (live 300 ms debounce and on option change), Copy with clipboard + select fallback, Download `formatted.sql`, Clear, Load sample, Reset, inline error line, lint panel, diff panel, status line, theme toggle, 44 px controls, skip link, labels and aria.

## Self-check

- `node --check` on the extracted script: PASS. Static scan: 0 `innerHTML`/`outerHTML`/`document.write`/`eval(`/`new Function`/storage/network text; no alerts.
- Node tests (temp script outside repo, `pure.js` extracted from Zone 3): 56/56 pass — spec cases 1–12 exact (formatting cases 1–6, unterminated string at 1:8, 2 unclosed parentheses, UPDATE/DELETE without WHERE, SELECT *, dialect LIMIT/ILIKE warnings, two typo warnings, diff a/b/c vs a/x/c), plus sample query, preserve case, subqueries, joins, BETWEEN, tight operators, dollar strings, E/N strings, MySQL backslash escape, nested block comment, backtick/bracket warnings, `::`, TOP, RETURNING, ON CONFLICT, hash info, oversize message, empty/comment-only input, unmatched closing paren and diff equality.
- Headless Chrome (`file://`, CDP script outside repo): default page shows the sample formatted as 19 lines (diff: 19 added, 1 removed) with title, h1 and exact P0 CSP; lint `0 errors · 0 warnings · 0 info`; error case `SELECT 'abc` shows `Unterminated string literal at line 1, column 8` with lint `1 error · 0 warnings · 0 info` and old output kept; lower/4/leading options format correctly; T-SQL LIMIT warning appears; Reset restores `postgresql|upper|2|trailing`; Clear empties and disables Copy; Load sample formats; theme toggles; no sideways scroll at 320/768/1280 px; 0 page errors, 0 console errors, 0 network requests.
- Not run: repo gate (`build_and_stamp.py` / Playwright suites) left to the router; real clipboard paste into other apps, real download dialog and Firefox/Safari visual check not run.

## Notes and decisions

- `[DECISION]` `#` outside MySQL: comment-like lines (`#` followed by space, tab, newline or end) become comment tokens so the spec's linter info rule can show; `#word` outside T-SQL still throws `Unexpected character "#"`; T-SQL `#temp` is a word; `#>` and `#>>` are operators. `#` in MySQL is always a line comment.
- `[DECISION]` Subquery output: `(` sits on a clause content line, the inner statement starts one level deeper, `)` returns to the outer content indent with the alias after it (matches spec case 5).
- `[DECISION]` `JOIN` heads are followed by the joined table on the next line at two indents with `ON`/`USING` at the same level; the spec only fixes the join at one indent and the table at two.
- `[LIMIT]` LCS diff table is capped at 4,000,000 cells; above that the middle block is listed as all removed then all added to avoid a stalled page on 200,000-character input.
- `[IMPROVE]` None needed for this build.
