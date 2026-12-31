# AUDIT REPORT — PDF to Excel (`pdf-to-excel`)

## Current Snapshot (Update After Each Pass)
- **Status:** `PASS`
- **Version:** `v2.0.0`
- **Batch:** `batch-25` (plan `todo/batch-25.md`, status `todo/batch-25-STATUS.md`)
- **Current Lineage:** Built by `Freebuff (Step 1 BUILDER / SELF_SMOKE)` → `Codex (Step 2 SECURITY / BLIND_AUDIT; FAIL 2)` → `Claude Sonnet (Step 3 REVIEWER + FIXER; FIXED 2)` → `Codex (QA fallback; Antigravity quota) (Step 5 TESTER / RE_VERIFY; FAIL 2)` → PR + CI: `n/a - no PR review; PR #21 open, CI passed` → Final Sign-off by `Claude Opus (Step 9 FINAL_SIGNOFF / SIGN_OFF; PASS)`
- **Steps:** `1 Build OK · 2 Security FAIL 2 · 3 Lead+Fix FIXED 2 · 4 Gate OK · 5 QA FAIL 2 · 6 TESTER RE_VERIFY CLEAN (round 2; diff-r3) · 7 Recheck CLEAN (round 3) · 8 PR n/a · 9 Final PASS · 10 Close OK`
- **Dist Size:** `2,757,735 B raw / 877,052 B gzip` *(Budget: <= 10 MB / <= 3 MB)*
- **CSP (`connect-src 'none'`, `P0`):** `PASS`
- **Redesign (Design B "Signs"):** `PASS`
- **SHA-256 (`dist/`):** `cb0b0c2a59388d9701cdd932e32b6d173da9bab7db7168f697727993e82894bf`
- **Last Updated:** `2026-12-28`

---

## Grading Rubric Ledger (Append-Only — Never Delete Rows)

| Step | Pass # | Date | Role | Mode | Model | CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign | Verdict | Ref |
| :-: | :-: | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |

| 1 | 1 | 2026-12-28 | BUILDER | SELF_SMOKE | Freebuff | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | reports/review/pdf-to-excel-build.md |
| 2 | 2 | 2026-12-28 | SECURITY | BLIND_AUDIT | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 2 | reports/review/pdf-to-excel-security.md |
| 3 | 3 | 2026-12-28 | REVIEWER | BLIND_AUDIT | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 1 | reports/review/pdf-to-excel-lead.md |
| 3 | 4 | 2026-12-28 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FIXED 2 | reports/review/pdf-to-excel-fixes.md |
| 5 | 5 | 2026-12-28 | TESTER | RE_VERIFY | Codex (QA fallback; Antigravity quota) | PASS | FAIL | PASS | PASS | PASS | UNVERIFIED | PASS | FAIL 2 | reports/review/pdf-to-excel-qa.md |
| 7 | 6 | 2026-12-28 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 1 | reports/review/pdf-to-excel-security.md |
| 7 | 8 | 2026-12-28 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 1 | reports/review/pdf-to-excel-security.md |
| 6 | 9 | 2026-12-28 | TESTER | RE_VERIFY | Codex (QA fallback; Antigravity quota) | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 1 | reports/review/pdf-to-excel-qa.md |
| 6 | 10 | 2026-12-28 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FIXED 1 | reports/review/pdf-to-excel-fixes.md |
| 7 | 11 | 2026-12-28 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | CLEAN | reports/review/pdf-to-excel-security.md |
| 6 | 12 | 2026-12-28 | TESTER | RE_VERIFY | Codex (QA fallback; Antigravity quota) | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | CLEAN | reports/review/pdf-to-excel-qa.md |
| 8 | 13 | 2026-12-28 | PR_REVIEWER | PR_REVIEW | none (PR + CI check; no PR review) | N/A | N/A | N/A | N/A | N/A | N/A | N/A | n/a | Entry #13 |
| 9 | 14 | 2026-12-28 | FINAL_SIGNOFF | SIGN_OFF | Claude Opus | PASS | PASS | PASS | PASS | PASS | UNVERIFIED | PASS | PASS | Entry #14 |

Next row: Step 9 `FINAL_SIGNOFF` / `SIGN_OFF` (Claude Opus). Rows are appended in step order; Steps 6 and 7 rows exist only when there is something to fix or recheck. Only the Step 9 row may write the final `PASS`.

---

## Fix Log (Append-Only — Every Fix or Accepted Finding Gets One Row)

| Fix # | Step | Finding ID | Severity | Where ([SEC:name] + line) | Change made | Verified by | Round | Status |
| :-: | :-: | :--- | :-: | :--- | :--- | :--- | :-: | :--- |
| 1 | 3 | L3-2 | Med | [SEC:file-load]+1555 | loadFile bumps extractionSeq and clears scanning/cancelRequested when a scan is running, so the old run exits silently and the new file extracts. | Code read; not run in a browser. | 1 | Fixed |
| 2 | 3 | S2-1 | Med | [SEC:columns]+735, [SEC:normalize-items]+559, [SEC:analyze-pages]+857, [SEC:constants]+388 | Rows and columns cut to 2,000 x 200 before the grid is allocated; new LIMITS.maxItemsPerPage 50,000 per page; table cap checked before conversion. Page-range expansion is bounded by the page count, so left as is. | Code read; not run (no shell this session). | 1 | Fixed |
| 3 | 3 | S2-2 / L3-1 | Low | build report tag table | Build report line numbers are about 105 late; report is read-only for this step. Anchor names and count (35) are right. | Grep of [SEC: anchors. | 1 | Accepted |
| 4 | 3 | L3-3 | Low | [SEC:render-preview]+1283 | Up to 400,000 inputs at the caps; same limits as the live copy, which must stay. | Code read. | 1 | Accepted |
| 5 | 3 | L3-4 | Low | [SEC:csv-guard]+983 | Cells starting with tab or CR not guarded; rare in PDF text. | Code read. | 1 | Accepted |
| 6 | 5 | L3-2 | Med | [SEC:file-load]+1555 | Confirmed second-file cancellation fix; replacement PDF extracts without stale error. | Chromium file replacement during 35-page extraction. | 1 | Fixed |
| 7 | 5 | S2-1 | Med | [SEC:normalize-items]+560–594 | Reopened as Q5-1: inner split loop exceeds item cap; character/aggregate budgets absent. | Chromium: one item produces 50,002 normalized items. | 1 | Reopened |
| 8 | 5 | S2-2 / L3-1 | Low | build report tag table | Accepted stale report offsets; documented scope restriction and verified anchor names. | Source anchor search and report comparison. | 1 | Accepted |
| 9 | 5 | L3-3 | Low | [SEC:render-preview]+1273 | Accepted retained product caps; dense-preview risk remains explicitly documented. | Reviewed capped allocation path and stated scope. | 1 | Accepted |
| 10 | 5 | L3-4 | Low | [SEC:csv-guard]+985 | Reopened rationale as Q5-2: trimStart already guards tab/CR-prefixed formulas. | Chromium riskyFormulaText returns true for both prefixes. | 1 | Reopened |
| 11 | 7 | S2-1 / Q5-1 | Med | [SEC:normalize-items]+560–598; [SEC:columns]+737–790; [SEC:analyze-pages]+859–861 | Grid caps and pre-conversion table cap confirmed; split-loop item-cap bypass remains (50,002 > 50,000), with no character/aggregate budgets in the supplied fix. | Node execution of scoped source functions; targeted source inspection. | 1 | Reopened |
| 12 | 7 | S2-2 / L3-1 | Low | build report tag table (Step 3 acceptance) | Retained documented acceptance of stale offsets; no source repair claimed or recheck required. | Round 1 fix notes; prior accepted ledger status. | 1 | Accepted |
| 13 | 6 | S2-1 / Q5-1 | Med | [SEC:normalize-items]; [SEC:constants]; [SEC:extract] | Inner split loop now respects the item cap; per-item (20,000) and per-page (2,000,000) character budgets added; truncation flag surfaces a warning. PDF.js content.items materialisation is a library limit. | Code read only; no shell to run. Needs re-verify. | 2 | Fixed |
| 14 | 6 | Q5-2 / L3-4 | Low | [SEC:csv-guard] | Rationale corrected: trimStart already guards tab/CR-prefixed formulas; earlier "not guarded" wording was wrong. No source change. | Prior Chromium result (riskyFormulaText true for both). | 2 | Fixed |
| 15 | 7 | S2-1 / Q5-1 | Low | [SEC:normalize-items]+566–577; [SEC:extract]+1499–1501,1535 | Inner item cap and per-item slicing verified. Residual: page-budget check precedes addition, permitting 2,019,999 characters with truncated false on the final item; clip to remaining budget and flag skipped text immediately. | Five scoped Node cases; targeted warning-path inspection. | 2 | Reopened |
| 16 | 7 | Q5-2 / L3-4 | Low | [SEC:csv-guard] rationale (round 2 fix notes) | Verified new record corrects the prior false bypass claim: trimStart guards tab/CR-prefixed formulas. Source unchanged; prior runtime evidence retained. | Round 2 rationale compared with prior Q5-2 evidence; no unchanged source reread. | 2 | Fixed |
| 17 | 6 | S2-1 / Q5-1 | Low | [SEC:normalize-items]+566–577 | Item caps pass; crossing page budget yields 2,019,999 characters with truncated false. | Five scoped Node cases; warning propagation read. | 1 | Reopened |
| 18 | 6 | Q5-2 / L3-4 | Low | rationale correction in round 2 fix notes | Corrected record states trimStart guards tab/CR formulas; old false rationale superseded. | Scoped correction notes; prior runtime evidence supplied in task. | 1 | Fixed |
| 19 | 6 | S2-1 / Q5-1 | Low | [SEC:normalize-items]+566–577 | Each item is clipped to min(per-item cap, remaining page budget) before it is counted, and truncated is set whenever text is cut; page can no longer exceed 2,000,000 characters and the warning fires. | Code read only; no shell to run. Needs re-verify. | 3 | Fixed |
| 20 | 7 | S2-1 / Q5-1 | Low | [SEC:normalize-items]+563–608 (remaining budget at 574–575) | Verified remaining-budget clipping and immediate truncation flag; crossing/exact/extra-item boundaries and prior item caps pass. | Six in-memory Node tests using current source function; unchanged warning path evidence retained from round 2. | 3 | Fixed |
| 21 | 6 | S2-1 / Q5-1 | Low | [SEC:normalize-items]+563–608 | Remaining-page-budget clipping verified; exact, crossing, extra-item, split, long-item and item-cap cases pass. | Six in-memory Node tests against current source. | 2 | Fixed |
| 22 | 6 | Q5-2 / L3-4 | Low | rationale correction (supplied evidence) | Retained corrected record: trimStart guards tab/CR-prefixed formulas; unchanged guard not reread. | Supplied correction and prior runtime evidence. | 2 | Fixed |

---

## Detailed Pass Entries (Append-Only)

### Entry #1 — Step 1 — `BUILDER` (`SELF_SMOKE`) — `Freebuff` (`2026-12-28`)

- **Action Taken:** Built `src/pdf-to-excel.html` (v2 single-file page, P2 CSP, Design B "Signs", hue-text) from the live `v1-site\PdfToExcel` copy (index.html, assets/app.js, assets/pdf-table-core.js, ENGINES.md, TODO.md). Ported the own table detection core (page range, item normalisation, line grouping, block detection, column alignment, header heuristic, caps, strict numbers, sheet names, values-only XLSX writer, CSV guard) into Zone 3 with JSDoc headers and `[SEC:]` anchors. Inlined SheetJS CE 0.20.3 and PDF.js 6.5.438 (main module as an IIFE setting `globalThis.pdfjsLib`; worker as a `text/plain` block started from a blob URL) between Zone 2 END and Zone 3 START, with VENDOR comments. Rebuilt the UI in Zone 4: file picker + drop zone, page range, Extract/Clear, progress + Cancel, Export XLSX / Export CSV + formula-guard checkbox, stats, table tabs, header select, editable preview (textContent/value only), scan notice with OCR link, reset, theme toggle, web-only hiding on `file:`. No storage, no network, no `eval`/`new Function`/`innerHTML` in own code.
- **Fixes:** none.
- **Findings:** none.
- **Rubric Findings:** CSP/0-Net UNVERIFIED; Security UNVERIFIED; Big 5 UNVERIFIED; A11y/Theme UNVERIFIED; Size UNVERIFIED (2,790,876 B raw, 878,969 B gzip); Sync UNVERIFIED; Redesign UNVERIFIED. Step 1 is the builder draft; reviews start at Step 2.
- **Handoff Notes for Next Step:** Read the tag table in `reports/review/pdf-to-excel-build.md` first. Main logic: `[SEC:constants]` line 491, `[SEC:page-range]` line 609, `[SEC:normalize-items]` line 655, `[SEC:build-lines]` line 703, `[SEC:columns]` line 818, `[SEC:analyze-pages]` line 930, `[SEC:export-matrix]` line 987, `[SEC:xlsx-write]` line 1046, `[SEC:csv-guard]` line 1079. DOM: `[SEC:engine-boot]` line 1153, `[SEC:render-preview]` line 1368, `[SEC:extract]` line 1547, `[SEC:file-load]` line 1648, `[SEC:export]` line 1728, `[SEC:events-wire]` line 2033. Inlined vendor code sits in `<!-- ===== VENDOR:` blocks after Zone 2 END; own code has 35 `[SEC:]` anchors.
### Entry #2 — Step 2 — `SECURITY` (`BLIND_AUDIT`) — `Codex` (`2026-12-28`)

- **Action Taken:** Static security audit of tagged own-code blocks, CSP, local worker, parsing, preview and spreadsheet/download paths. Verified all 35 anchors; actual source references are 105 lines earlier than the build report. No network requests or source edits.
- **Fixes:** none.
- **Findings:** S2-1 (Med): resource limits apply after unbounded text/grid work; S2-2 (Low): stale build report source references. Both Open. Verdict: FAIL 2.
- **Rubric Findings:** Security FAIL; CSP/0-Net UNVERIFIED (stated P2 directives inspected; no canonical-template comparison or runtime check); remaining rubric fields UNVERIFIED. Vendor internals outside tagged scope.
- **Handoff Notes for Next Step:** Step 3 must complete its blind lead review before opening reports/review/pdf-to-excel-security.md, then address S2-1 and S2-2. Bound text/cell budgets before allocation, including page-range enumeration; refresh source references. Preserve safe text rendering and values-only XLSX export. Runtime validation remains outstanding.

### Entry #3 — Step 3 — `REVIEWER` (`BLIND_AUDIT`) — `Claude Sonnet` (`2026-12-28`)

- **Action Taken:** Read-only review of tagged blocks (constants, page-range, normalize-items, columns, export-matrix, xlsx-write, csv-guard, render-preview, extract, file-load) and Zone 2 markup, before opening the security report.
- **Fixes:** none in this entry.
- **Findings:** L3-1 (Low) stale build-report line numbers; L3-2 (Med) second file during a scan leaves the new file without tables and shows a stale error; L3-3 (Low) up to 400,000 preview inputs; L3-4 (Low) tab/CR not guarded in CSV. Verdict: FAIL 1.
- **Rubric Findings:** All rubric columns UNVERIFIED: no browser run, no contrast or 320/768/1280 px check in this step.
- **Handoff Notes for Next Step:** Fixer applies L3-2 and merges S2-1/S2-2.

### Entry #4 — Step 3 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-28`)

- **Action Taken:** Merged the security report. Fixed L3-2 and S2-1 in `src/pdf-to-excel.html` (rows/columns cut before grid allocation, items per page capped, table cap checked before conversion, loadFile cancels a running scan cleanly). Accepted S2-2/L3-1, L3-3, L3-4. Details in reports/review/pdf-to-excel-fixes.md.
- **Fixes:** Fix #1 to #2 (Fixed); Fix #3 to #5 (Accepted).
- **Findings:** none new. Verdict: FIXED 2.
- **Rubric Findings:** All rubric columns UNVERIFIED. The edits were not run: no shell was available, so no `node --check` or browser test was done. Step 4 gate and Step 5 QA must run the page.
- **Handoff Notes for Next Step:** Check the edited blocks first: `[SEC:columns]` (columnsFromBlock now cuts rows/cols up front and `grid` is no longer reassigned), `[SEC:normalize-items]`, `[SEC:analyze-pages]`, `[SEC:file-load]`. Test: drop a second PDF while a scan runs, a 35-page PDF, and a table wider than 200 columns (warning must still show).

### Entry #5 — Step 5 — `TESTER` (`RE_VERIFY`) — `Codex (QA fallback; Antigravity quota)` (`2026-12-28`)

- **Action Taken:** Scoped Chromium QA on file:// and localhost; Big 5, requests, keyboard/themes at 320/768/1280, Design B and worked XLSX numbers. Gate log reused; source untouched.
- **Fixes:** Fix #6 confirms L3-2; #7 reopens S2-1; #8–9 confirm accepted scope reasons; #10 reopens L3-4 rationale.
- **Findings:** Q5-1 (Med): split-item cap bypass and missing character/aggregate budgets; Q5-2 (Low): accepted CSV bypass claim contradicts trimStart and runtime tests. Verdict: FAIL 2.
- **Rubric Findings:** CSP/0-Net PASS; Security FAIL; Big 5 PASS; A11y/Theme PASS; Size PASS (gate); Sync UNVERIFIED; Redesign PASS. No screenshot inspection; source/dist parity not established.
- **Handoff Notes for Next Step:** Step 6 must address Q5-1 and correct Q5-2 rationale in new records; preserve old entries. Step 7 must recheck resource limits and receipt. Final signoff remains PENDING.

### Entry #6 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-28`)

- **Action Taken:** Round 1 scoped recheck: read Step 3 diff first, round 1 fix notes and ledger tail; inspected only affected security blocks. Executed extracted normalizeItems and columnsFromBlock functions in Node, with bounded synthetic inputs. Source unchanged.
- **Fixes:** none. Fix Log #11 reopens S2-1 / Q5-1; #12 retains S2-2 / L3-1 as Accepted.
- **Findings:** S2-1 / Q5-1 remains Med/Open: one PDF text item containing 50,002 split tokens yields 50,002 normalized items despite the 50,000 cap. Character/aggregate budgets are absent from the supplied fix. Grid test confirms 2,001 × 201 input caps to 2,000 × 200 with both truncation flags true; table cap precedes conversion. Verdict: FAIL 1.
- **Rubric Findings:** Security FAIL; other rubric fields UNVERIFIED in this scoped recheck. No network requests, browser run or receipt validation: the outstanding work is source security, not receipt-only bookkeeping.
- **Handoff Notes for Next Step:** No Step 6 round 1 repair record was available. Fix the inner-loop bypass and character/aggregate budgets under S2-1 / Q5-1, correct Q5-2 rationale, then request round 2. Preserve the working early grid/table caps. Accepted stale-reference finding remains accepted; no old records were rewritten.

### Entry #7 — Step 6 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-28`)

- **Action Taken:** Round 2. Edited `src/pdf-to-excel.html` only: `[SEC:constants]` (maxCharsPerItem 20,000; maxCharsPerPage 2,000,000), `[SEC:messages]` (textCapped), `[SEC:normalize-items]` (inner-loop item cap, per-item slice, per-page char budget, `truncated` flag), `[SEC:extract]` (warning when any page was cut). Details in reports/review/pdf-to-excel-fixes.md.
- **Fixes:** Fix #13 (S2-1 / Q5-1, Fixed); #14 (Q5-2 / L3-4 rationale corrected, Fixed). Receipt check in gate log: OK.
- **Findings:** none new. PDF.js builds `content.items` before our code runs; that is a library limit, noted not residual. Verdict: FIXED 2.
- **Rubric Findings:** All UNVERIFIED. Bash was disabled this session, so nothing was executed (no `node --check`, no Node test, no browser).
- **Handoff Notes for Next Step:** Recheck `normalizeItems` with one item of 50,002 split tokens (must return <= 50,000 and `truncated` true), a 30,000-char item, and 100 items of 20,000 chars (page budget). Confirm the warning shows in the preview.

### Entry #8 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-28`)

- **Action Taken:** Round 2 scoped recheck of diff-r2, round 2 fix notes and changed normalization/warning blocks. Executed five synthetic cases against the extracted source function through Node stdin/arguments in memory; no test files, source edits or network requests.
- **Fixes:** none. Appended Fix Log #15 (S2-1 / Q5-1 Reopened, residual Low) and #16 (Q5-2 / L3-4 Fixed record correction).
- **Findings:** Item-cap bypass fixed: 49,999 existing items plus a split item returns exactly 50,000, flagged. A 50,002-token raw item is sliced and flagged; a 30,000-character item returns 20,000 and is flagged. Exact 2,000,000 plus another item stops and flags. However 99 × 20,000 + 19,999 + 20,000 final-item characters returns 2,019,999 with truncated false. Page cap is checked before adding the next item; no remaining-budget slice or immediate flag exists. The warning path correctly propagates true flags but cannot warn for this case. Verdict: FAIL 1.
- **Rubric Findings:** Security FAIL for the residual Low budget/notification defect; all other fields UNVERIFIED in this scoped recheck. Q5-2 rationale correction verified against prior evidence; unchanged CSV source not reread. Receipt validator not run because this is a source-security recheck, not receipt-only bookkeeping.
- **Handoff Notes for Next Step:** Slice each item to the remaining page character budget before processing; mark truncation when text is skipped, including on the final item. Recheck exact and crossing boundaries and warning propagation. Prior early grid/table cap results and accepted findings remain unchanged.

### Entry #9 — Step 6 — `TESTER` (`RE_VERIFY`) — `Codex (QA fallback; Antigravity quota)` (`2026-12-28`)

- **Action Taken:** Requested round 1 scoped QA against current source, which already includes later character-budget repairs. No old reports or whole page read; no source changes. Five normalization cases executed in Node in memory; no test files.
- **Fixes:** Fix Log #17 reopens Q5-1; #18 confirms Q5-2 record correction.
- **Findings:** Q5-1 residual Low: 99 × 20,000 + 19,999 + 20,000 characters returns 2,019,999, truncated false. Split input is sliced and flagged; 49,999 items plus split input caps at 50,000 and flags; 30,000 characters caps at 20,000; exact page budget passes. Q5-2 corrected rationale verified. Verdict: FAIL 1.
- **Rubric Findings:** Security FAIL; remaining rubrics UNVERIFIED in this scoped recheck. Prior passes not rerun. No browser environment finding was supplied; no browser checks required for these two findings. Source/dist parity remains unverified.
- **Handoff Notes for Next Step:** Clip to remaining page budget before normalization and flag skipped characters immediately; rerun crossing/exact boundary cases and warning propagation. Final signoff remains PENDING.

### Entry #10 — Step 6 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-28`)

- **Action Taken:** Round 3. Edited `src/pdf-to-excel.html` only, `[SEC:normalize-items]`: each item is clipped to the smaller of the per-item cap and the remaining page character budget before it is counted, and `truncated` is set at once when text is cut. The existing `extractRange` warning reads the flag. Details in reports/review/pdf-to-excel-fixes.md.
- **Fixes:** Fix #19 (S2-1 / Q5-1, Fixed). Q5-2 was already Fixed (#16, #18); no change.
- **Findings:** none new. Verdict: FIXED 1.
- **Rubric Findings:** All UNVERIFIED. Bash was disabled this session, so nothing was executed (no `node --check`, no Node test, no browser). Receipt not checked.
- **Handoff Notes for Next Step:** Recheck `normalizeItems`: 99 x 20,000 + 19,999 + 20,000 characters must return exactly 2,000,000 with truncated true; exact 2,000,000 with nothing after stays false; 50,002 split tokens and a 30,000-character item still cap and flag. Confirm the warning shows in the preview.

### Entry #11 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-28`)

- **Action Taken:** Round 3 scoped recheck: read diff-r3 first, round 3 fix notes and ledger tail; executed the current normalizeItems function in memory with Node. No test files, source edits or network requests.
- **Fixes:** none. Fix Log #20 verifies S2-1 / Q5-1 Fixed.
- **Findings:** none remaining in the rechecked block. Six tests pass: crossing final item yields exactly 2,000,000 characters with truncated true; exact page budget leaves truncated false; extra item after exact budget flags true; 50,002 split tokens yield 6,667 items and flag true; 30,000-character item yields 20,000 and flags true; 49,999 items plus split input caps at 50,000 and flags true. Verdict: CLEAN.
- **Rubric Findings:** Security PASS for this scoped recheck; other fields UNVERIFIED. Existing warning path was verified in round 2 and is unchanged, so not reread; browser preview not rerun. Receipt-only condition does not apply; receipt validator not run.
- **Handoff Notes for Next Step:** Continue remaining workflow checks and Step 8 preparation. Q5-2 remains previously verified Fixed; accepted findings unchanged. Final signoff and source/dist parity are outside this recheck.

### Entry #12 — Step 6 — `TESTER` (`RE_VERIFY`) — `Codex (QA fallback; Antigravity quota)` (`2026-12-28`)

- **Action Taken:** Round 2 scoped recheck of supplied diff-r3 and current normalization block; six Node tests executed in memory, with no test files or source changes.
- **Fixes:** Fix Log #21 verifies Q5-1 Fixed; #22 retains Q5-2 Fixed from supplied correction and prior runtime evidence. Unchanged CSV guard and warning path not reread.
- **Findings:** None remaining in scope. Crossing final item returns 2,000,000 characters and truncated true; exact budget returns 2,000,000 and false; an extra item flags true. Split 50,002-token input returns 6,667 items and true; 30,000 characters returns 20,000 and true; 49,999 items plus split returns 50,000 and true. Verdict: CLEAN.
- **Rubric Findings:** Security PASS for this scoped recheck; other rubrics UNVERIFIED, not rerun. No browser environment finding supplied, so no browser retry required. Existing warning-path evidence retained; browser preview not rerun.
- **Handoff Notes for Next Step:** Complete remaining workflow checks, source/dist parity and final signoff. Final signoff remains PENDING. Receipt schema validation run for this update.

### Entry #13 — Step 8 — `PR_REVIEWER` (`PR_REVIEW`) — `n/a` (PR + CI check; no PR review) (`2026-12-28`)
- **Action Taken:** Pull request #21 (https://github.com/HelperCove/HelperCove.com-Reference-Copy/pull/21), head commit `4450e054886d`; CI check `build-and-verify` passed. Step 8 is the PR + CI check only: no PR review is used in this pipeline. no PR review in this pipeline; PR open, CI passed Report: `reports/review/batch-25-pr.md`.
- **Fixes:** none
- **Findings:** none; Step 8 recorded `n/a` (PR open, CI passed; no PR review).
- **Rubric Findings:** No PR review in this pipeline. The gate and QA results above are unchanged.
- **Handoff Notes for Next Step:** Step 9 FINAL_SIGNOFF (Claude Opus).

### Entry #14 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2026-12-28`)
- **Action Taken:** Read the rubric rows, Fix Log, Entries #11-#13, `reports/review/batch-25-pr.md` (PR #21, CI build-and-verify SUCCESS, Verdict n/a), `reports/review/batch-25-gate.txt` (latest run, GATE EXIT 0; pdf-to-excel P2 raw 2757735 B, sha `8ad10ae82ff5`), token log and the receipt. No source read or edited.
- **Checks:** S2-1/Q5-1 Fixed (Fix #20/#21: item cap, per-item and remaining-page character budgets, verified by Codex security round 3 and QA round 2). L3-2 Med Fixed. L3-4/Q5-2 Fixed (rationale corrected). S2-2/L3-1 and L3-3 Low Accepted with reasons. Every row 1-7 verdict comes from Codex, not the fixer (Claude Sonnet). No open High/Med. Step 8 row present; `8 PR n/a` matches the PR report. Receipt sha matches the gate.
- **Sync:** Receipt `findings` was 8 total / 1 fixed / 3 accepted (did not add up). Set to 5 / 3 / 2, fix_rounds 3, from the Fix Log. Receipt `7_recheck` was `n/a`; set to the ledger mark (security round 3 CLEAN). `fix_log` left as drafted.
- **Findings:** none blocking. Advisory: Sync UNVERIFIED; dense preview (L3-3) stays a documented product cap.
- **Verdict:** PASS.
- **Handoff Notes for Next Step:** Step 10 close.

- **Re-sign-off (T05c, Claude Sonnet 5.5, 2026-12-30):** receipt `reports/pdf-to-excel.json` `sha256_dist` `4d9299c634a7` -> `2ad50696fc92`; reason: T23 build change only (receipt hash matched the T05 build; source unchanged); T23 build difference: whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change. Proof and evidence: `reports/review/fix-T05c.md`, fix-T23.md, fix-T06.md. No open High finding. Status comes from `scripts/build_and_stamp.py`.

- **Re-sign-off (master fix list, Claude Opus 5.6, 2026-12-31):** receipt `reports/pdf-to-excel.json` `sha256_dist` `2ad50696fc92` -> `cb0b0c2a5938`; reason: master fix list changes in `src/pdf-to-excel.html`; proof: `reports/review/fix-master-2026-12-31.md`. Same model made the fixes and ran the checks; no second reviewer. Status comes from `scripts/build_and_stamp.py`.
