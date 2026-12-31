# AUDIT REPORT — Word to PDF Converter (`word-to-pdf`)

## Current Snapshot (Update After Each Pass)
- **Status:** `PASS`
- **Version:** `v2.0.0`
- **Batch:** `batch-02` (plan `todo/batch-02.md`, status `todo/batch-02-STATUS.md`)
- **Current Lineage:** Built by `Freebuff Desktop (Claude)` → Reviewed by `Antigravity (Gemini) (Step 2 SECURITY / BLIND_AUDIT; FAIL 4)` → Lead review by `Claude Sonnet (Step 3 REVIEWER / BLIND_AUDIT; FAIL 6)` → Fixed by `Claude Sonnet (Step 3 FIXER / DEPENDENT_REVIEW; FIXED 5, 3 Accepted)` → Re-tested by `Codex (Step 5 TESTER / RE_VERIFY; FAIL 2)` → Security recheck by `Antigravity (Gemini) (Step 7 SECURITY / RE_VERIFY r1; FAIL 1)` → Fixed by `Claude Sonnet (Step 6 FIXER / DEPENDENT_REVIEW; FIXED 2)` → Security recheck by `Antigravity (Gemini) (Step 7 SECURITY / RE_VERIFY r2; CLEAN)` → QA recheck by `Codex (Step 6 TESTER / RE_VERIFY r1; CLEAN; fixed source blocks only)` → QA recheck by `Codex (Step 6 TESTER / RE_VERIFY r2; CLEAN; router browser runtime rows closed)` → PR Review by `n/a - owner skipped the Copilot review (PR #2; CI passed; Copilot not available for this account)` → Final Sign-off by `Claude Opus (Step 9 FINAL_SIGNOFF / SIGN_OFF; PASS)`
- **Steps:** `1 Build OK (backfilled from build report; not re-run) · 2 Security FAIL 4 · 3 Lead+Fix OK (FIXED 5; static, not run; 3 Accepted) · 4 Gate OK (current rebuilt dist; logged 49 tests, exit 0; router browser QA verified) · 5 QA FAIL 2 · 6 Fix CLEAN (FIXED 2; TESTER recheck round 2; Q5-1/Q5-2 verified in current dist) · 7 Recheck CLEAN (Security r2 CLEAN; router runtime QA closes request, Big 5, theme/keyboard/overflow and saved-copy gaps) · 8 PR n/a · 9 Final PASS (Pass #12) · 10 Close OK`
- **Dist Size:** `437,557 B raw / 206,223 B gzip` *(Budget: <= 10 MB / <= 3 MB; current manifest)*
- **CSP (`connect-src 'none'`, `P0`):** `PASS` (router: outside=0, own-extra=0; storage writes=0)
- **Redesign (Design B "Signs"):** `PASS` (fixed footer link in current dist; router theme, 320/768/1280 overflow and saved-copy checks verified)
- **SHA-256 (`dist/`):** `ee2961f34d1867f8108e10aa62f61f5dfb0331c114970d947d749bca824fd9fb`
- **Last Updated:** `2026-12-26` (Step 9 FINAL_SIGNOFF / SIGN_OFF, Pass #12)

---

## Grading Rubric Ledger (Append-Only — Never Delete Rows)

| Step | Pass # | Date | Role | Mode | Model | CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign | Verdict | Ref |
| :-: | :-: | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | 1 | 2026-12-24 | BUILDER | SELF_SMOKE | Freebuff (backfilled from build report; not re-run) | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | Entry #1 |
| 2 | 2 | 2026-12-26 | SECURITY | BLIND_AUDIT | Antigravity (Gemini) | UNVERIFIED | FAIL | N/A | N/A | N/A | N/A | N/A | FAIL 4 | Entry #2 |
| 3 | 3 | 2026-12-26 | REVIEWER | BLIND_AUDIT | Claude Sonnet | UNVERIFIED | FAIL | N/A | UNVERIFIED | N/A | N/A | UNVERIFIED | FAIL 6 | Entry #3 |
| 3 | 4 | 2026-12-26 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | N/A | N/A | UNVERIFIED | FIXED 5 | Entry #4 |
| 5 | 5 | 2026-12-26 | TESTER | RE_VERIFY | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | PASS | UNVERIFIED | FAIL | FAIL 2 | Entry #5 |
| 7 | 6 | 2026-12-26 | SECURITY | RE_VERIFY | Antigravity (Gemini) | UNVERIFIED | FAIL | N/A | N/A | N/A | N/A | N/A | FAIL 1 | Entry #6 |
| 6 | 7 | 2026-12-26 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | N/A | N/A | N/A | N/A | UNVERIFIED | FIXED 2 | Entry #7 |
| 7 | 8 | 2026-12-26 | SECURITY | RE_VERIFY | Antigravity (Gemini) | UNVERIFIED | PASS | N/A | N/A | N/A | N/A | N/A | CLEAN | Entry #8 |
| 6 | 9 | 2026-12-26 | TESTER | RE_VERIFY | Codex | N/A | PASS | N/A | UNVERIFIED | N/A | UNVERIFIED | UNVERIFIED | CLEAN | Entry #9 |
| 6 | 10 | 2026-12-26 | TESTER | RE_VERIFY | Codex | PASS | PASS | PASS | PASS | PASS | PASS | PASS | CLEAN | Entry #10 |
| 8 | 11 | 2026-12-26 | PR_REVIEWER | PR_REVIEW | GitHub Copilot (skipped by owner; n/a) | N/A | N/A | N/A | N/A | N/A | N/A | N/A | n/a | Entry #11 |
| 9 | 12 | 2026-12-26 | FINAL_SIGNOFF | SIGN_OFF | Claude Opus | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | Entry #12 |

Next: Step 10 Close. Rows are appended in step order; Steps 6 and 7 rows exist only when there is something to fix or recheck. Only the Step 9 row may write the final `PASS`.

---

## Fix Log (Append-Only — Every Fix or Accepted Finding Gets One Row)

| Fix # | Step | Finding ID | Severity | Where ([SEC:name] + line) | Change made | Verified by | Round | Status |
| :-: | :-: | :--- | :-: | :--- | :--- | :--- | :-: | :--- |
| F1 | pre | R3 | Med | `[SEC:style-kind]` / `[SEC:parse-paragraph]` | numbering inherited from the style chain (`basedOn`, loop guard); the paragraph's own `numPr` wins | `todo/top10-fixes.md` tick + gate; Step 5 QA recheck pending | pre | Fixed |
| F2 | pre | R7 | Low | `[SEC:parse-table]` / `[SEC:layout-table]` | horizontal merge (`gridSpan`) spanned in preview and PDF; Simplified notice updated | `todo/top10-fixes.md` tick + gate; Step 5 QA recheck pending | pre | Fixed |
| F3 | 3 | S2-1 / L3-2 | High | `[SEC:parse-docx-files-gen]` L642-735 | `rels`, `numbering`, `abstracts`, `levels`, `styles`, `counters`, `simplified` use `Object.create(null)` | re-read of edited block; not run | 1 | Fixed |
| F4 | 3 | S2-2 / L3-1 | High | `[SEC:parse-table]`, `[SEC:count-unit]`, `[SEC:layout-table]` | rows and cells count against the 20,000 limit; 64-column cap; text width and image scale clamped to >= 1 pt | re-read of edited blocks; not run | 1 | Fixed |
| F5 | 3 | S2-3 | Med | `[SEC:walk]` | own sdt nesting guard (max 8) so `depth` still means table depth | re-read; not run | 1 | Fixed |
| F6 | 3 | L3-3, L3-4 | Low | `[SEC:walk]`, `[SEC:new-page]` | JSDoc EDGE notes made true | re-read | 1 | Fixed |
| F7 | 3 | S2-4 | Low | `[SEC:wrap-runs]` | one paragraph is bounded by the 16 MB part cap and the page limit; no change | reasoning only | 1 | Accepted |
| F8 | 3 | L3-5 | Low | `[SEC:layout-table]` | row taller than a page draws past the margin; rare, no small safe change | reasoning only | 1 | Accepted |
| F9 | 3 | L3-6 | Med | ledger F1/F2 vs source | `basedOn` numbering and `gridSpan` spanning are not in `src/word-to-pdf.html`; not re-added (feature work). Step 5 QA to check; F1/F2 count as UNVERIFIED | Grep `basedOn` / `gridSpan` | 1 | Accepted |
| F10 | 5 | S2-1 / L3-2 | High | [SEC:parse-docx-files-gen] L642-735 | Null-prototype maps confirmed; __proto__ and constructor numbering produce independent 1. markers without prototype writes | Codex: production parser with fixture DOM; browser XML parsing not tested | 1 | Fixed |
| F11 | 5 | S2-2 / L3-1 | High | [SEC:count-unit] L853; [SEC:parse-table] L988; [SEC:layout-table] L1463 | 65 columns, 20001 rows and >20000 cells reject; 64-column image layout keeps widths positive | Codex: targeted Node parser/layout checks; browser integration unverified | 1 | Fixed |
| F12 | 5 | S2-3 | Med | [SEC:walk] L1040-1073 | 100 nested sdt controls do not overflow; outer paragraph retained, over-depth content skipped | Codex: production parser with fixture DOM | 1 | Fixed |
| F13 | 5 | L3-3, L3-4 | Low | [SEC:walk] L1040; [SEC:new-page] L1240 | Corrected JSDoc agrees with guards; reduced page-cap probe throws toomanypages | Codex: source read and targeted Node guard checks | 1 | Fixed |
| F14 | 5 | S2-4 / Q5-1 | Med | [SEC:wrap-runs] L1283-1395 | Reopen acceptance: 2 MB / 400000-word paragraph exceeds 1000 ms VM deadline before first yield; XML/page caps do not bound synchronous wrap work | Codex: bounded production layout generator probe; no browser timing claimed | 1 | Reopened |
| F15 | 5 | L3-5 | Low | [SEC:layout-table] L1463-1551 | Accept tall-row clipping as a complex-layout limitation; row splitting requires a wider change than this safety fix pass | Codex: source ensure(rowH) and row draw inspection; documented layout limits | 1 | Accepted |
| F16 | 5 | L3-6 | Med | [SEC:style-kind] L699; [SEC:parse-paragraph] L863; [SEC:parse-table] L988 | Accept scoped feature deferral only; basedOn numbering and gridSpan layout are absent; F1/F2 remain UNVERIFIED and superseding rows reopen their historical claims | Codex: fixture-DOM feature probes plus source inspection | 1 | Accepted |
| F17 | 5 | R3 | Med | [SEC:style-kind] L699; [SEC:parse-paragraph] L863 | F1 historical Fixed claim UNVERIFIED: inherited style numbering probe has no marker; restoration deferred under L3-6 | Codex: production parser with fixture styles/numbering DOM | 1 | Reopened |
| F18 | 5 | R7 | Low | [SEC:parse-table] L988; [SEC:layout-table] L1463 | F2 historical Fixed claim UNVERIFIED: gridSpan=2 produces equal-width cells; restoration deferred under L3-6 and merged-cell limits | Codex: fixture-DOM parser plus production layout probe | 1 | Reopened |
| F19 | 5 | Q5-2 | Med | Zone 2 footer L358-369 (no SEC anchor) | New QA finding: add required page ledger link; currently absent from footer | Codex: complete source footer inspection | 1 | Reopened |
| F20 | 7 | S2-1 / L3-2 | High | `[SEC:parse-docx-files-gen]` L632-737 | Verified `Object.create(null)` maps on `simplified`, `rels`, `numbering`, `abstracts`, `levels`, `styles`, `counters`; `__proto__`/`constructor` cannot pollute `Object.prototype` or `Object` | Antigravity (Gemini): static recheck of fixed blocks | 1 | Fixed |
| F21 | 7 | S2-2 / L3-1 | High | `[SEC:constants]` L387; `[SEC:count-unit]` L853; `[SEC:parse-table]` L1013-1016; `[SEC:layout-table]` L1492, L1515 | Verified `MAX_TABLE_COLS = 64`, per-row/cell `countUnit()` against `MAX_DOCX_BLOCKS`, and `Math.max(1, ...)` clamps for text width and image scale | Antigravity (Gemini): static recheck of fixed blocks | 1 | Fixed |
| F22 | 7 | S2-3 | Med | `[SEC:walk]` L1039-1064 | Verified independent `sdtLevel < 8` guard with `try/finally` decrement preserving table `depth` and updated JSDoc | Antigravity (Gemini): static recheck of fixed blocks | 1 | Fixed |
| F23 | 7 | S2-4 / Q5-1 | Med | `[SEC:wrap-runs]` L1283-1395 | Confirmed unfixed: Step 3 accepted without edit and Step 5 QA (F14) disproved premise (2 MB paragraph exceeds 1000 ms before first yield); still needs a synchronous line/work bound | Antigravity (Gemini): static recheck of `[SEC:wrap-runs]` | 1 | Reopened |
| F24 | 6 | S2-4 / Q5-1 | Med | `[SEC:constants]` L387; `[SEC:wrap-runs]` L1285-1400 (`addWord`) | new `MAX_WRAP_WORK = 150000`; each `wrapRuns` call counts words and per-character splits and throws `toobig` past the cap, so one huge paragraph fails fast (handled by the existing `toobig` message path); JSDoc EDGE/WHY and `[LIMIT]` note updated | re-read of edited blocks; not run | 2 | Fixed |
| F25 | 6 | Q5-2 | Med | Zone 2 footer L358-360 | added `<p data-web-only>` "View Audit Ledger" link to `audit/word-to-pdf/AUDIT.md` before the two closed panels (same form as `pdf-to-word`) | re-read; not run | 2 | Fixed |
| F26 | 7 | S2-4 / Q5-1 | Med | `[SEC:constants]` L389; `[SEC:wrap-runs]` L1295, L1337, L1350 | Verified `MAX_WRAP_WORK = 150000` caps words and char-splits per paragraph and throws `toobig` cleanly (Node V8 probes: 2 MB/400k words ~617 ms, 2M unbroken chars ~452 ms, 15 MB ~2.9 s, normal 5k words OK); Step 6 footer ledger link (`Q5-2`, L359) also checked for `data-web-only` and `rel="noopener noreferrer"` | Antigravity (Gemini): diff inspection + Node layout probe | 2 | Fixed |
| F27 | 6 | S2-4 / Q5-1 | Med | [SEC:constants] L389; [SEC:wrap-runs] L1285-1403 | Verified MAX_WRAP_WORK=150000 word/character budget: oversized words and paragraphs throw toobig; exact word/character boundaries, cumulative runs, independent paragraphs and normal 5000-word layout behave correctly; message preserved | Codex: 10 production-core/message Node checks; 2 MB and 2M-char probes ~3.15/3.49 s; browser responsiveness unverified | 1 | Fixed |
| F28 | 6 | Q5-2 | Med | Zone 2 footer L358-360; [SEC:web-only] L2966 | Verified canonical GitHub page-ledger URL, noopener noreferrer, data-web-only wrapper and two closed panels; production hideWebOnly keeps wrapper on https and hides it on file using DOM stubs | Codex: footer inspection and 4 metadata/visibility checks; no external link request or browser rendering | 1 | Fixed |
| F29 | 6 | S2-4 / Q5-1 | Med | [SEC:constants] L389; [SEC:wrap-runs] L1285-1403 | Reverified MAX_WRAP_WORK=150000 in current source and rebuilt dist; 2 MB/400k words and 2M-character word return toobig, normal 5000 words succeed; router normal DOCX converts and downloads 858-byte PDF | Codex Node production-core probes (~3064/3457 ms; normal ~70 ms), source/dist block match and router browser supplement for normal conversion | 2 | Fixed |
| F30 | 6 | Q5-2 | Med | Zone 2 footer L358-360; [SEC:web-only] L2966 | Reverified canonical ledger link and web-only wrapper in rebuilt dist; router saved copy hides all 3 web-only elements; theme, skip-link focus, 320/768/1280 overflow and runtime request/input/download gaps closed by supplied page evidence | Codex fixed-block inspection and hash match; reports/review/batch-02-browser-qa.txt word-to-pdf 16 records (also in gate) | 2 | Fixed |
| F31 | 9 | R3 | Med | [SEC:style-kind] L699; [SEC:parse-paragraph] L863 | No code change. Accepted under L3-6 (F9, F16): numbering inherited through `basedOn` styles is not in source. Restoring it is feature work outside this safety batch. The historical F1 Fixed claim is withdrawn. A list numbered only through its style prints without markers. Revisit in a feature batch | Step 9 disposition by Claude Opus; based on Codex F16/F17 fixture probes and the L3-6 acceptance by Claude Sonnet (F9) | 2 | Accepted |
| F32 | 9 | R7 | Low | [SEC:parse-table] L988; [SEC:layout-table] L1463 | No code change. Accepted under L3-6 (F9, F16): `gridSpan` cells are laid out at equal width, and the page shows a "merged cells" simplified notice (L1021-1023). The historical F2 Fixed claim is withdrawn | Step 9 disposition by Claude Opus; based on Codex F16/F18 fixture probes and a source read of the notice | 2 | Accepted |

---

## Detailed Pass Entries (Append-Only)

### Entry #1 — Step 1 — `BUILDER` (`SELF_SMOKE`) — `Freebuff Desktop (Claude)` (`2026-12-24`)
- **Action Taken:** `src/word-to-pdf.html` built; build report `reports/review/word-to-pdf-build.md`. Top-10 rank 2 pilot page brought to the v2 standard with design B "Signs"; behaviour unchanged. R3 (Med, numbering from styles) and R7 (Low, gridSpan) were fixed from `top10-fixes.md`. **High-risk (DOCX/XML parser).** **Backfilled from the build report on 2026-12-25; the builder step was not re-run.**
- **Fixes:** pre-ledger F1, F2 (Step `pre` rows in the Fix Log); none in this step
- **Findings:** none in this step; pre-ledger fixes are in the Fix Log (Step `pre`).
- **Rubric Findings:** Build report states: 4 zones present, exact `P0` CSP line, `[SEC:]` anchors, JSDoc headers on functions, one `MSG` object. Not re-run by the router, so all rubric scores stay `UNVERIFIED` and the verdict stays `DRAFT` until the gate and reviewer steps run.
- **Handoff Notes for Next Step:** Step 2 SECURITY (P0, **high-risk DOCX/XML parser**): per doc 08 section 3 this page swaps the Step 2 / Step 5 models. Focus on ZIP / OLE / encrypted container check, unzip path safety, XML part and block limits (L380, L576, L632), style `basedOn` loop guard, layout bounds.

### Entry #2 — Step 2 — `SECURITY` (`BLIND_AUDIT`) — `Antigravity (Gemini)` (`2026-12-26`)
- **Action Taken:** Blind security audit of `src/word-to-pdf.html` (including `@include`d `_shared/zip.js` and `_shared/pdf-make.js`); wrote `reports/review/word-to-pdf-security.md`. Verified P0 CSP exact match, zero network/storage/HTML/eval sinks, `textContent`-only DOM writes, file/signature/ZIP caps before unzip, `normalizeZipPath`, `sniffImage` header/pixel bounds before decode, and embedded Noto TTF static tables. Note: no style `basedOn` chain exists in current `src/word-to-pdf.html`, so no cycle DoS is present there.
- **Fixes:** none
- **Findings:** 4 open findings (`S2-1` High prototype pollution in `[SEC:list-marker]`/`[SEC:parse-docx-files-gen]` via `w:numId="__proto__"`; `S2-2` High table row/column limit bypass & quadratic `rows*cols` layout DoS + negative `availW` in `[SEC:parse-table]`/`[SEC:layout-table]`; `S2-3` Med unbounded `<w:sdt>` recursion in `[SEC:walk]` L1044; `S2-4` Low unbounded synchronous single-paragraph line wrapping in `[SEC:wrap-runs]` L1364-1375).
- **Rubric Findings:** CSP meta exact P0 and static 0-net/0-storage clean (runtime 0-net left `UNVERIFIED` until Step 4/5); Security `FAIL` (`FAIL 4`).
- **Handoff Notes for Next Step:** Step 3 LEAD+FIX (Claude Sonnet): write blind lead report first, then merge `reports/review/word-to-pdf-security.md` and fix `S2-1` (High), `S2-2` (High), `S2-3` (Med), and resolve `S2-4` (Low). Also note if `basedOn` inheritance is restored during Step 3, preserve a visited-set loop guard.

### Entry #3 — Step 3 — `REVIEWER` (`BLIND_AUDIT`) — `Claude Sonnet` (`2026-12-26`)
- **Action Taken:** Static review of the parser, layout, image-sniff and load blocks; wrote `reports/review/word-to-pdf-lead.md` before opening the security report. Nothing was run.
- **Fixes:** none in this entry.
- **Findings:** `L3-1` Med uncounted table rows/cells; `L3-2` Med prototype pollution via plain maps; `L3-3`, `L3-4` Low wrong JSDoc notes; `L3-5` Low tall table row; `L3-6` Med ledger F1/F2 not present in source (found at merge).
- **Rubric Findings:** container check, unzip bounds, image sniff and no HTML sinks look right in code. Design B, dark contrast and widths `UNVERIFIED`. `basedOn` guard N/A (no `basedOn` code).
- **Handoff Notes for Next Step:** FIXER applies S2-1, S2-2, S2-3.

### Entry #4 — Step 3 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-26`)
- **Action Taken:** Merged `S2-1` to `S2-4` with the lead findings and edited only the named blocks (see `reports/review/word-to-pdf-fixes.md`). No build, no tests run.
- **Fixes:** F3 to F6 Fixed; F7, F8, F9 Accepted (Fix Log).
- **Findings:** none new.
- **Rubric Findings:** all scores except those above stay `UNVERIFIED` until the gate and QA run.
- **Handoff Notes for Next Step:** Step 4 gate must rebuild. Step 5 QA (Codex): test a table with many empty cells, a 65-column table, nested `sdt`, a numbering.xml with numId `__proto__`, and check whether list-from-style numbering (F1) and `gridSpan` spanning (F2) work, since the source does not show them.

### Entry #5 — Step 5 — `TESTER` (`RE_VERIFY`) — `Codex` (`2026-12-26`)
- **Action Taken:** Read the named reports and gate log; performed 11 targeted Node checks of production parser/layout/guards using fixture DOM objects (browser XML parsing bypassed), static policy/Design B checks, token contrast, built-size and normalized stamp digest checks. Full suite not rerun; existing gate records 49 tests and exit 0.
- **Fixes Re-verified:** F10-F13 confirm S2-1/L3-2, S2-2/L3-1, S2-3, L3-3 and L3-4. No page code edited. F14 reopens S2-4 as Q5-1; F15/F16 record accepted reasons. F17/F18 supersede historical F1/F2 claims as UNVERIFIED; F19 records new Q5-2.
- **Findings:** Q5-1 Med: synchronous wrapping of a 2 MB / 400000-word paragraph exceeded a 1000 ms VM timeout before first yield; 16 MB XML and 2000-page limits do not bound that work. Q5-2 Med: footer lacks required ledger link. L3-5 acceptance retained as complex-layout limitation; L3-6 acceptance retained solely as scoped feature deferral.
- **Rubric Findings:** 1 CSP/0-Net UNVERIFIED (exact P0, no static sinks; runtime request log blocked); 2 Security FAIL; 3 Big 5 UNVERIFIED; 4 A11y/Theme UNVERIFIED; 5 Size PASS (437116 B raw, 204512 B Node gzip; manifest gzip 206091 B); 6 Sync UNVERIFIED (digest and fix blocks match, historical feature claims unresolved); 7 Redesign FAIL. Principal light/dark token pairs are at least 7.28:1 statically.
- **Execution Limits:** Chromium launch failed with spawn EPERM in Node REPL and shell. Browser Big 5, request log, keyboard, theme button, both themes at 320/768/1280, saved file:// behavior and rendered contrast remain UNVERIFIED. Anti-slop unavailable in offline cache (ENOTCACHED); no detector verdict. No external requests, source edits, full-suite rerun, commit or push.
- **Receipt Accounting:** 11 distinct findings after merging S2-1/L3-2 and S2-2/L3-1, counting historical R3/R7 separately and Q5-1 as the same issue as S2-4: 5 Fixed, 2 Accepted, 4 Reopened/unresolved (R3, R7, S2-4/Q5-1, Q5-2). One implementation fix round; QA added verification rows only.
- **Handoff Notes for Next Step:** Step 6 addresses Q5-1/Q5-2; Step 7 rechecks fixes and completes blocked browser tests. Receipt final_signoff remains PENDING. Verdict: FAIL 2.

### Entry #6 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Antigravity (Gemini)` (`2026-12-26`)
- **Action Taken:** Read `reports/review/word-to-pdf-fixes.md` and rechecked the fixed security blocks in `src/word-to-pdf.html` (`S2-1`–`S2-4`, round 1); appended recheck section to `reports/review/word-to-pdf-security.md`. Static source verification only; no edits to `src/`, no build/tests run.
- **Fixes:** none (verification pass only; Fix Log rows `F20`–`F23`).
- **Findings:** `S2-1` (High), `S2-2` (High), and `S2-3` (Med) verified `Fixed`; `S2-4` / `Q5-1` (Med, `[SEC:wrap-runs]` L1283-1395) remains `Reopened` because no code fix has been applied after Step 5 QA (`F14`) disproved Step 3's acceptance.
- **Rubric Findings:** Security `FAIL` (`FAIL 1` open security finding: `S2-4` / `Q5-1`); CSP/0-Net stays `UNVERIFIED` pending live browser check.
- **Handoff Notes for Next Step:** Step 6 FIXER must add a synchronous line/work bound in `[SEC:wrap-runs]` for `S2-4` / `Q5-1` (and address `Q5-2`), followed by round 2 Step 7 security and QA rechecks.

### Entry #7 — Step 6 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-26`)
- **Action Taken:** Edited only `src/word-to-pdf.html`: work cap in `[SEC:wrap-runs]` (plus `MAX_WRAP_WORK` in `[SEC:constants]`) and the audit ledger link in the footer. Receipt `reports/word-to-pdf.json` checked OK in the gate log, not edited. No build, no tests run; static re-read only.
- **Fixes:** F24 (S2-4 / Q5-1) Fixed; F25 (Q5-2) Fixed.
- **Findings:** none new. Shared-code fix needed: none.
- **Rubric Findings:** scores stay `UNVERIFIED` until Step 7 rechecks; the dist build is stale until the gate rebuilds.
- **Handoff Notes for Next Step:** Rebuild, then Step 7 round 2: with a browser, test a 2 MB single-paragraph .docx (expect the "too large" message, no freeze), a normal long document still converts, and the footer ledger link shows on the web page and is hidden in a saved copy.

### Entry #8 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Antigravity (Gemini)` (`2026-12-26`)
- **Action Taken:** Read `reports/review/word-to-pdf-fixes.md` and rechecked the Step 6 security fix in `src/word-to-pdf.html` (`[SEC:constants]` L389, `[SEC:wrap-runs]` L1295–1350) plus confirmed `S2-1`–`S2-3` remain intact and the Step 6 footer ledger link (`Q5-2`, L359) adds no CSP/network risk. Ran local Node V8 layout probes against production Zone 3 + `_shared/pdf-make.js`; appended round 2 recheck section to `reports/review/word-to-pdf-security.md`. No edits to `src/`.
- **Fixes:** none (verification pass only; Fix Log row `F26`).
- **Findings:** `S2-4` / `Q5-1` (Med) verified `Fixed`: `MAX_WRAP_WORK = 150000` bounds synchronous word and per-character wrapping and throws `toobig` (Node V8: 400k-word 2 MB throws in ~617 ms, 2M unbroken chars in ~452 ms, 15 MB `"a "` in ~2.9 s; normal 5k-word paragraph succeeds in ~57 ms). Note: `cleanTextFor`/`split` still scan the full run string before `work` hits 150k, so a Node `vm` probe may take ~2.5 s on 2 MB (non-blocking; unbounded wrap DoS is closed).
- **Rubric Findings:** Security `PASS` (`CLEAN` — all 4 Step 2 security findings `S2-1`–`S2-4` verified `Fixed`); CSP/0-Net stays `UNVERIFIED` pending live browser verification in Step 7 QA.
- **Handoff Notes for Next Step:** Rebuild dist via gate, then Step 7 TESTER / RE_VERIFY (Codex, round 2) with browser access to verify `Q5-1`/`Q5-2` and complete blocked browser checks.

### Entry #9 — Step 6 — `TESTER` (`RE_VERIFY`) — `Codex` (`2026-12-26`)
- **Scope / Round:** QA recheck round 1, as requested; only the Step 6 Q5-1/S2-4 work-cap and Q5-2 footer-link fixes and their direct dependencies. Existing implementation fix round 2 and security recheck history are preserved.
- **Action Taken:** Ran 14 targeted Node/static checks against current production source, with no source edits, browser launch, external requests or full-suite rerun. New Fix Log rows F27 and F28 are current for the rechecked findings.
- **Q5-1:** Fixed. Original 2 MB / 400000-word case and 2M-character word throw toobig (~3146/3489 ms in this Node VM). 150000 words pass, 150001 reject; 149999 unbroken characters pass and 150000 reject (word plus character units). The budget accumulates across runs, resets between paragraph wraps, and normal 5000-word input lays out to 7 pages. Existing errorMessage preserves the precise paragraph-too-large message.
- **Q5-2:** Fixed. Footer uses the canonical https GitHub URL for audit/word-to-pdf/AUDIT.md with rel=noopener noreferrer and a data-web-only wrapper; both panels remain closed. Production hideWebOnly with DOM stubs leaves the wrapper visible on https and hides it on file. Local ledger target exists; remote availability and actual browser rendering were not tested.
- **Rubric / Limits:** Security PASS for the changed wrap bound only; unrelated CSP/network, Big 5 and size are N/A for this scoped recheck. A11y/theme, full redesign and distribution sync remain UNVERIFIED. Multi-second synchronous preprocessing remains measurable; these tests prove bounded work, not responsive Cancel or a browser performance guarantee.
- **Receipt Accounting:** QA findings Q5-1/Q5-2 now Fixed: 11 distinct findings total, 7 Fixed, 2 Accepted and 2 historical R3/R7 claims still Reopened/UNVERIFIED. Two implementation fix rounds; this QA verification is round 1. Receipt fix_log synchronized with all ledger rows; final_signoff stays PENDING.
- **Handoff:** Rebuild dist and complete outstanding browser checks before overall sign-off. This scoped Step 6 TESTER / RE_VERIFY verdict is CLEAN.

### Entry #10 — Step 6 — `TESTER` (`RE_VERIFY`) — `Codex` (`2026-12-26`)
- **Scope / Round:** Round 2, Q5-1/S2-4 and Q5-2 fixed blocks only, plus the expressly supplied router browser supplement closing prior runtime verification gaps. Full suite and browser QA were not rerun by Codex.
- **Rechecked Findings:** F29 and F30 keep Q5-1/S2-4 and Q5-2 Fixed. Work-cap and footer source blocks match rebuilt dist. Fresh Node probes: original 2 MB/400000-word paragraph and 2M unbroken characters throw toobig (~3064/3457 ms); normal 5000 words succeed (~70 ms, 7 pages). Multi-second synchronous preprocessing remains; no instant-Cancel guarantee is claimed.
- **Runtime Evidence:** reports/review/batch-02-browser-qa.txt has 16 passing word-to-pdf records, duplicated in batch-02-gate.txt. Router ran Playwright headless Chromium against current dist on 127.0.0.1 and a saved file:// copy. Outside=0, own-extra=0; localStorage/sessionStorage/cookie writes=0; page/console errors before and after conversion=0. Evidence is attributed to the router, not a new Codex browser run.
- **Big 5 / Conversion:** Router empty file shows an error; wrong type shows an error with action disabled; hostile filename displays literally with injectedImg=0 and dialogs=0; normal qa-sample.docx loads one page. Download: helpercove-word-to-pdf-20261226-0553.pdf, 858 bytes. big_5_tests set to PASS for this supplied coverage; oversize/CJK/other fixtures are not inferred from this log.
- **Theme / Keyboard / Saved Copy:** Router theme toggles light to dark and back; first Tab focuses a.skip; no overflow at 320/768/1280 in either theme. Saved copy has pageerrors=0, all 3 web-only elements hidden, zero HTTP requests and working light-to-dark toggle. Together with fixed footer inspection and previously checked tokens, the corresponding runtime/design rows are closed.
- **Rubric:** CSP/0-Net PASS; Security PASS for rechecked bound and prior security clearance; Big 5 PASS; A11y/Theme PASS for logged theme/first-Tab/overflow coverage; Size PASS (437543 B raw, manifest gzip 206209 B); Sync PASS for current fixed blocks and stamped artifact; Redesign PASS for the rechecked footer plus router widths/theme/saved-copy evidence. This does not claim a new full accessibility or design audit.
- **Artifact / Gate:** Current manifest and dist stamp are f26aeeb2aeb9bedac28dd4b797be8eaf092cb2fb3fb56c017e80f6dfef4dbdd1. Recomputed normalized stamp digest matches; gate records current build prefix f26aeeb2aeb9, 49 tests and exit 0. Receipt sha256_dist and snapshot updated to this hash.
- **Receipt / Handoff:** 11 distinct findings: 7 Fixed, 2 Accepted, 2 historical R3/R7 still Reopened/UNVERIFIED under accepted L3-6 deferral; no feature-restoration claim is made. Two implementation fix rounds. Proceed to Step 8 PR review and owner-run Step 9 (including historical claim disposition); final_signoff remains PENDING. Verdict: CLEAN.

### Entry #11 — Step 8 — `PR_REVIEWER` (`PR_REVIEW`) — `n/a` (owner skip; GitHub Copilot) (`2026-12-26`)
- **Action Taken:** Pull request #2 (https://github.com/HelperCove/HelperCove.com-Reference-Copy/pull/2), head commit `b9f12ef9f2fd`; CI check `build-and-verify` passed. GitHub Copilot review was not run: GitHub Copilot code review is not available for this account; owner skipped the review; PR open, CI passed. Report: `reports/review/batch-02-pr.md`.
- **Fixes:** none
- **Findings:** none; Step 8 recorded `n/a` (owner skipped the Copilot review).
- **Rubric Findings:** No PR review by GitHub Copilot. The gate and QA results above are unchanged.
- **Handoff Notes for Next Step:** Step 9 FINAL_SIGNOFF (Claude Opus).

### Entry #12 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2026-12-26`)
- **Action Taken:** Read this ledger, `reports/word-to-pdf.json`, the QA report, `batch-02-gate.txt`, `batch-02-pr.md`, `reports/token-log.tsv` and `todo/batch-02-STATUS.md`. Grepped `src/word-to-pdf.html` for `basedOn`/`gridSpan` only to settle the R3/R7 disposition that QA left to Step 9. No source, dist or STATUS edits.
- **Checks:** Rubric rows 1-7 PASS from Codex (Pass #10), a model that did not fix the page; security CLEAN from Antigravity (Gemini) round 2. Gate log is the latest run: dist `f26aeeb2aeb9` matches the snapshot, 49 tests, GATE EXIT 0, browser supplement 16/16 PASS, receipt check OK. Token log has the Step 2, 3, 5, 6 and 7 lines. Step 8 is `n/a` (owner skip, PR #2 open, CI passed).
- **Disposition:** R3 (Med) and R7 (Low) were pre-ledger Fixed claims for features that are not in source. Both are the same issue as L3-6, which the fixer accepted (F9) and Codex retained as a scoped feature deferral (F16). I recorded F31/F32 as Accepted so the latest row for each finding is current. With that, the 11 findings are 7 Fixed and 4 Accepted, and no High or Med finding is open. Residual: lists numbered only through a style lose their markers without any notice (fidelity, not security). This is added to the receipt `improve_list`.
- **Process notes:** The Step 8 entry names head commit `b9f12ef9f2fd`; `batch-02-pr.md` names `6728ba2…`. This is a recording gap, not a blocker. The Step 7 security note about multi-second synchronous preprocessing is bounded and is not a finding.
- **Fixes:** F31, F32 (disposition only, no code). Receipt: Fix Log rows added, counts set to fixed 7 / accepted 4 / reopened 0, `final_signoff` PASS, `signers.pr_reviewer` and `signers.final` added, `9_final` PASS.
- **PASS** — `word-to-pdf` signed off for batch-02, with the R3/R7 feature deferral noted.
- **Handoff Notes for Next Step:** Step 10 Close.

- **Re-sign-off (T05c, Claude Sonnet 5.5, 2026-12-30):** receipt `reports/word-to-pdf.json` `sha256_dist` `ae197c841840` -> `1afbfac452d3`; reason: shared zip.js change (T16); T23 build difference: whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change. Proof and evidence: `reports/review/fix-T05c.md`, fix-T16.md. No open High finding. Status comes from `scripts/build_and_stamp.py`.

- **Re-sign-off (master fix list, Claude Opus 5.6, 2026-12-31):** receipt `reports/word-to-pdf.json` `sha256_dist` `1afbfac452d3` -> `ee2961f34d18`; reason: master fix list changes in `src/word-to-pdf.html`; proof: `reports/review/fix-master-2026-12-31.md`. Same model made the fixes and ran the checks; no second reviewer. Status comes from `scripts/build_and_stamp.py`.
