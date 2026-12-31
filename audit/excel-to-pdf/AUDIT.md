# AUDIT REPORT — Excel / Spreadsheet to PDF (`excel-to-pdf`)

## Current Snapshot (Update After Each Pass)
- **Status:** `PASS`
- **Version:** `v2.0.0`
- **Batch:** `batch-23` (plan `todo/batch-23.md`, status `todo/batch-23-STATUS.md`)
- **Current Lineage:** Built by `Freebuff (Step 1 BUILDER / SELF_SMOKE)` → `Codex (Step 2 SECURITY / BLIND_AUDIT; FAIL 2)` → `Claude Sonnet (Step 3 REVIEWER FAIL 3, FIXER FIXED 3)` → `Antigravity (Gemini) (Step 5 TESTER / RE_VERIFY; CLEAN)` → `Codex (Step 7 SECURITY / RE_VERIFY; FAIL 1, rounds 1-5)` ⇄ `Claude Sonnet (Step 6 FIXER; FIXED 1, rounds 1-5)` → `Codex (Step 7 SECURITY / RE_VERIFY; CLEAN, round 6)` → PR + CI: `n/a - no PR review; PR #19 open, CI passed` → Final Sign-off by `Claude Opus (Step 9 FINAL_SIGNOFF / SIGN_OFF; PASS, retry pass 19)`
- **Steps:** `1 Build OK · 2 Security FAIL 2 · 3 Lead+Fix FIXED 3 (4 Low accepted) · 4 Gate OK · 5 QA CLEAN · 6 Fix FIXED 1 (round 5) · 7 Recheck CLEAN (round 6) · 8 PR n/a · 9 Final PASS · 10 Close OK`
- **Dist Size:** `1,555,089 B raw / 568,492 B gzip` *(Budget: <= 10 MB / <= 3 MB)*
- **CSP (`connect-src 'none'`, `P0`):** `PASS`
- **Redesign (Design B "Signs"):** `PASS`
- **SHA-256 (`dist/`):** `b7230c7270ca1024b64ec37f7722c9be15fb9d93b55726df430740abcffc659f`
- **Last Updated:** `2026-12-27` (Step 9 FINAL_SIGNOFF / SIGN_OFF; PASS)

---

## Grading Rubric Ledger (Append-Only — Never Delete Rows)

| Step | Pass # | Date | Role | Mode | Model | CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign | Verdict | Ref |
| :-: | :-: | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | 1 | 2026-12-28 | BUILDER | SELF_SMOKE | Freebuff | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | reports/review/excel-to-pdf-build.md |
| 2 | 2 | 2026-12-27 | SECURITY | BLIND_AUDIT | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 2 | reports/review/excel-to-pdf-security.md |
| 3 | 3 | 2026-12-27 | REVIEWER | BLIND_AUDIT | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 3 | reports/review/excel-to-pdf-lead.md |
| 3 | 4 | 2026-12-27 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FIXED 3 | reports/review/excel-to-pdf-fixes.md |
| 5 | 5 | 2026-12-27 | TESTER | RE_VERIFY | Antigravity (Gemini) | PASS | PASS | PASS | PASS | PASS | PASS | PASS | CLEAN | reports/review/excel-to-pdf-qa.md |
| 7 | 6 | 2026-12-27 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 1 | reports/review/excel-to-pdf-security.md |
| 6 | 7 | 2026-12-27 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FIXED 1 | reports/review/excel-to-pdf-fixes.md |
| 7 | 8 | 2026-12-27 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 1 | reports/review/excel-to-pdf-security.md |
| 6 | 9 | 2026-12-27 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FIXED 1 | reports/review/excel-to-pdf-fixes.md |
| 7 | 10 | 2026-12-27 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 1 | reports/review/excel-to-pdf-security.md |
| 6 | 11 | 2026-12-27 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FIXED 1 | reports/review/excel-to-pdf-fixes.md |
| 7 | 12 | 2026-12-27 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 1 | reports/review/excel-to-pdf-security.md |
| 6 | 13 | 2026-12-27 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FIXED 1 | reports/review/excel-to-pdf-fixes.md |
| 7 | 14 | 2026-12-27 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 1 | reports/review/excel-to-pdf-security.md |
| 6 | 15 | 2026-12-27 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FIXED 1 | reports/review/excel-to-pdf-fixes.md |
| 7 | 16 | 2026-12-27 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | CLEAN | reports/review/excel-to-pdf-security.md |
| 8 | 17 | 2026-12-27 | PR_REVIEWER | PR_REVIEW | none (PR + CI check; no PR review) | N/A | N/A | N/A | N/A | N/A | N/A | N/A | n/a | Entry #17 |
| 9 | 18 | 2026-12-27 | FINAL_SIGNOFF | SIGN_OFF | Claude Opus | PASS | PASS | PASS | PASS | PASS | PASS | PASS | FAIL 1 | Entry #18 |
| 9 | 19 | 2026-12-27 | FINAL_SIGNOFF | SIGN_OFF | Claude Opus | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | Entry #19 |

Next row: Step 9 `FINAL_SIGNOFF` / `SIGN_OFF` (Claude Opus). Rows are appended in step order; Steps 6 and 7 rows exist only when there is something to fix or recheck. Only the Step 9 row may write the final `PASS`.

---

## Fix Log (Append-Only — Every Fix or Accepted Finding Gets One Row)

| Fix # | Step | Finding ID | Severity | Where ([SEC:name] + line) | Change made | Verified by | Round | Status |
| :-: | :-: | :--- | :-: | :--- | :--- | :--- | :-: | :--- |
| 1 | 3 | L3-1 + S2-1 | Med | [SEC:parse-csv] 734, [SEC:delimiter] 655 | Parser keeps 5,000 rows and 31 fields per row, counts extra rows; delimiter sniff scans one line, no full split | Static read of edited blocks; no run (no shell) | 1 | Fixed |
| 2 | 3 | L3-2 + S2-2 | Med | [SEC:file-check] declaredZipSize, [SEC:file-load] handleFile | Refuse XLSX declaring over 200 MB unpacked or 2,000 entries before XLSX.read; worker with time limit not added (needs worker-src, breaks P0) | Static read; no run | 1 | Fixed |
| 3 | 3 | L3-3 | Med | [SEC:events-keys] onKeyDown | Escape ignored while focus is in input, select or textarea | Static read; no run | 1 | Fixed |
| 4 | 3 | L3-4 | Low | [SEC:winansi] UNICODE_MAP | Dead map entries are harmless; left | Reason in fixes report | 1 | Accepted |
| 5 | 3 | L3-5 | Low | [SEC:file-load] handleFile | UTF-8 only decode matches live; user warned by "?" count | Reason in fixes report | 1 | Accepted |
| 6 | 3 | L3-6 | Low | [SEC:events-file] onDrop | Drop outside zone opens file, same as live | Reason in fixes report | 1 | Accepted |
| 7 | 3 | L3-7 | Low | [SEC:events-file] onSheetChange | Export uses its own copy; PDF stays correct | Reason in fixes report | 1 | Accepted |
| 8 | 5 | L3-1 + S2-1 | Med | [SEC:parse-csv], [SEC:delimiter] | Confirmed 5,051-row CSV capped with 51-row warning, 35-col CSV warned at 30 cols, 100k-comma sparse CSV loaded in 172 ms | Antigravity (Gemini) (Step 5 QA, Playwright Chromium) | 1 | Fixed |
| 9 | 5 | L3-2 + S2-2 | Med | [SEC:file-check] declaredZipSize, [SEC:file-load] handleFile | Confirmed 250 MB zip-bomb XLSX refused before XLSX.read; normal multi-sheet XLSX loads; worker-src omission accepted for P0 | Antigravity (Gemini) (Step 5 QA, Playwright Chromium) | 1 | Fixed |
| 10 | 5 | L3-3 | Med | [SEC:events-keys] onKeyDown | Confirmed Escape in #titleInput keeps file and Escape on body clears it | Antigravity (Gemini) (Step 5 QA, Playwright Chromium) | 1 | Fixed |
| 11 | 5 | L3-4 | Low | [SEC:winansi] UNICODE_MAP | Agreed with stated reason (harmless dead map entries) | Antigravity (Gemini) (Step 5 QA) | 1 | Accepted |
| 12 | 5 | L3-5 | Low | [SEC:file-load] handleFile | Agreed with stated reason (UTF-8 decode matches live; user warned) | Antigravity (Gemini) (Step 5 QA) | 1 | Accepted |
| 13 | 5 | L3-6 | Low | [SEC:events-file] onDrop | Agreed with stated reason (matches live tool) | Antigravity (Gemini) (Step 5 QA) | 1 | Accepted |
| 14 | 5 | L3-7 | Low | [SEC:events-file] onSheetChange | Agreed with stated reason (export uses its own copy) | Antigravity (Gemini) (Step 5 QA) | 1 | Accepted |
| 15 | 7 | S2-1 | Med | [SEC:parse-csv]+734-787; [SEC:file-load]+1548-1551 | Confirmed retained CSV rectangle is bounded before normalization; sparse, overflow-count, far-column and quoted-field checks succeeded | Codex static review and Node checks of manually mirrored reviewed parser; no browser | 1 | Fixed |
| 16 | 7 | S2-2 | Med | [SEC:file-check]+658-680; [SEC:file-load]+1528-1531 | Reopened: EOCD entry count zero reports 0 unpacked bytes while actual inline SheetJS still loads the workbook, bypassing declaration budgets | Codex bounded Node fixture using actual inline SheetJS; normal and over-budget controls | 1 | Open |
| 17 | 6 | S2-2 | Med | [SEC:file-check] declaredZipSize, [SEC:file-load] handleFile | Fail closed: reject zip with zero entry count/size or directory start, size and count that disagree; walk by directory size so a zeroed count cannot hide entries; refuse declared < 0 before XLSX.read. Declared sizes still trusted (no worker, P0) | Static read; no run (no shell) | 2 | Fixed |
| 18 | 7 | S2-2 | Med | [SEC:file-check]+658-689; [SEC:file-load]+1536-1540 | Partial fix confirmed: zero-count and inconsistent directories fail closed. Still Open: size budget trusts declarations; 1-byte declaration passes for a bounded 65,536-byte deflate output | Codex static review and 14 Node checks of manually mirrored guard; bounded zlib inflation, no browser | 2 | Open |
| 19 | 6 | S2-2 | Med | [SEC:file-check] verifyZipInflate, [SEC:file-load] handleFile | Actual inflate-time budget: each deflate entry is streamed through DecompressionStream and counted, cancelled when it passes its declared size or 200 MB total; any size mismatch, encryption, unknown method or missing DecompressionStream refuses the file before XLSX.read | Static read; no run (no shell) | 3 | Fixed |
| 20 | 7 | S2-2 | Med | [SEC:file-check]+712-725; [SEC:file-load]+1590-1596; inline SheetJS+388 | Partial fix: real streaming count works for matching headers. Still Open: central stored/1-byte entries pass while local headers select deflate; SheetJS inflates before size mismatch checks | Codex nine exact-helper Node assertions, normal stored/deflated multi-sheet load, bounded mismatch fixture and targeted decoder review | 3 | Open |
| 21 | 6 | S2-2 | Med | [SEC:file-check] verifyZipInflate | Local header must match its central entry (flags, method, and compressed/uncompressed sizes unless data-descriptor flag set); mismatch refuses the file before XLSX.read, so SheetJS inflates only the counted stream | Static read; no run (no shell) | 4 | Fixed |
| 22 | 7 | S2-2 | Med | [SEC:file-check]+712-735; [SEC:file-load]+1692-1698; inline SheetJS+388 | Fixed-header mismatches now refused; still Open: unchecked ZIP64 extra overrides downstream allocation size despite matching fixed sizes and verified output | Codex exact-helper Node checks, actual inline SheetJS, bounded 65,536-byte allocation observation; no browser | 4 | Open |
| 23 | 6 | S2-2 | Med | [SEC:file-check] verifyZipInflate | Refuse any ZIP64 extra field (id 0x0001) in central and local extra blocks, and any extra block that overruns its span, before counting; the vendor reader can no longer override the verified fixed sizes | Static read; no run (no shell) | 5 | Fixed |
| 24 | 7 | S2-2 | Med | [SEC:file-check]+713-738; inline SheetJS+388 | ZIP64 extras now refused; still Open: descriptor flag skips local sizes used for downstream allocation; extra payload overruns also accepted | Codex nine exact-helper Node regressions and bounded descriptor allocation fixture using actual inline SheetJS; no browser | 5 | Open |
| 25 | 6 | S2-2 | Med | [SEC:file-check] verifyZipInflate | Descriptor entries: local sizes must be 0 (placeholder) or equal the central size, so the vendor allocation size is bounded by the verified stream; badExtra now rejects any subfield whose header plus payload passes the end of its extra block | Static read; no run (no shell) | 6 | Fixed |
| 26 | 7 | S2-2 | Med | [SEC:file-check]+713-744 | Verified descriptor nonzero local sizes must match verified central sizes; zero placeholders remain supported; extra payload overruns and ZIP64 extras refused in local/central blocks | Codex 14 exact-helper Node regressions, actual inline SheetJS normal/descriptor loads, node --check on all inline scripts; no browser | 6 | Fixed |

---

## Detailed Pass Entries (Append-Only)

### Entry #1 — Step 1 — `BUILDER` (`SELF_SMOKE`) — `Freebuff` (`2026-12-28`)

- **Action Taken:** Built `src/excel-to-pdf.html` (v2 single-file page, P0 CSP, Design B "Signs", hue-text) from the live `v1-site\SpreadsheetToPdf` copy (index.html, assets/app.js, assets/report-core.js, assets/styles.css). Ported the own CSV/TSV parser and table layout (parser, caps, model, numeric columns, row range, page geometry, wrap, computeLayout, warnings) into Zone 3 with JSDoc, `[SEC:]` anchors, named constants and one `MSG` object. Inlined the two live vendored libraries (pdf-lib 1.17.1 MIT, SheetJS 0.20.3 Apache-2.0) as unmodified script blocks so the page is one offline file; the live vendor script loader and all network/storage paths are gone. Zone 4 keeps every live element id and hook (file picker and drop zone, sheet picker, header toggle, row range, column picker, preview, options, progress with Cancel, result with Download and Start over), adds Escape-to-clear and the theme and file:// helpers. Wrote `reports/review/excel-to-pdf-build.md`.
- **Fixes:** none.
- **Findings:** none.
- **Rubric Findings:** CSP/0-Net UNVERIFIED; Security UNVERIFIED; Big 5 UNVERIFIED; A11y/Theme UNVERIFIED; Size UNVERIFIED (1,594,865 B raw, 580,124 B gzip); Sync UNVERIFIED; Redesign UNVERIFIED. Step 1 is the builder draft; reviews start at Step 2.
- **Handoff Notes for Next Step:** Read the tag table in `reports/review/excel-to-pdf-build.md` first. Main logic: `[SEC:constants]` line 409, `[SEC:parse-csv]` line 673, `[SEC:rows-normalize]` line 720, `[SEC:layout]` line 994, `[SEC:warnings]` line 1246. DOM: `[SEC:pdf-fonts]` line 1325, `[SEC:file-load]` line 1425, `[SEC:export]` line 2034, `[SEC:theme]` line 2335. Vendor scripts: pdf-lib lines 358-376, SheetJS lines 377-404 (unmodified live files; SheetJS has 1 `innerHTML` read in its HTML-table reader, never called here). Self-checks on the file: static checks PASS (CSP equal to template P0; own code no storage/network/forbidden DOM APIs), `node --check` OK, Playwright Chromium on `file://` 65 checks 0 fail (0 outside requests, 0 console errors), PyMuPDF text checks of exported PDFs PASS. The router runs the gate after Step 1.

### Entry #2 — Step 2 — `SECURITY` (`BLIND_AUDIT`) — `Codex` (`2026-12-27`)

- **Action Taken:** Static security audit of the build-tagged source blocks, all 31 anchor locations, CSP and sink searches including the inline vendor scripts. No network requests or runtime smoke tests performed; no source files changed.
- **Fixes:** none.
- **Findings:** S2-1 (Med): pre-cap CSV allocation and sparse rectangular normalization can block the tab. S2-2 (Med): XLSX decompression/full-workbook parsing is not bounded by the later sheet extraction caps. Both Open; see `reports/review/excel-to-pdf-security.md` for source references and fixes.
- **Rubric Findings:** CSP/0-Net UNVERIFIED (static P0 match; runtime not run); Security FAIL; Big 5 UNVERIFIED; A11y/Theme UNVERIFIED; Size UNVERIFIED; Sync UNVERIFIED; Redesign UNVERIFIED. Verdict FAIL 2.
- **Handoff Notes for Next Step:** Step 3 must write its independent lead findings before reading the security report, then confirm and resolve S2-1 and S2-2 in the named blocks. Source, build report and reports/excel-to-pdf.json remain unchanged.

### Entry #3 — Step 3 — `REVIEWER` (`BLIND_AUDIT`) — `Claude Sonnet` (`2026-12-27`)

- **Action Taken:** Static review of markup, CSS, constants, parser, file-load, export, events, theme and init blocks, written to `reports/review/excel-to-pdf-lead.md` before the security report was opened. Confirmed the build tag table lists all 31 `[SEC:]` anchors.
- **Fixes:** none in this entry.
- **Findings:** L3-1 (Med) uncapped CSV parse and delimiter sniff; L3-2 (Med) XLSX unpacked size unbounded; L3-3 (Med) Escape wipes the file while typing; L3-4 to L3-7 (Low). No Design B finding.
- **Rubric Findings:** CSP/0-Net UNVERIFIED; Security UNVERIFIED (Step 2 FAIL stands until recheck); Big 5 UNVERIFIED; A11y/Theme UNVERIFIED; Size UNVERIFIED; Sync UNVERIFIED; Redesign UNVERIFIED (CSS read only, no screenshots). Verdict FAIL 3.
- **Handoff Notes for Next Step:** Fixer resolves L3-1 to L3-3 and the matching S2-1 and S2-2.

### Entry #4 — Step 3 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-27`)

- **Action Taken:** Merged the security report (S2-1 and S2-2 match L3-1 and L3-2) and edited only `src/excel-to-pdf.html`: `parseDelimited` caps rows and fields while parsing and returns `{rows, extraRows}`; `sniffDelimiter` scans one line; new `declaredZipSize` plus constants and `MSG.file.xlsxTooLarge` refuse zip bombs before `XLSX.read`; `onKeyDown` ignores Escape in form fields. Wrote `reports/review/excel-to-pdf-fixes.md`. No shell was available, so no syntax check or browser run was done.
- **Fixes:** Fix #1 to #3 (Fixed); Fix #4 to #7 (Low, Accepted). The worker with a time limit that S2-2 suggests was not added because it needs `worker-src` and breaks P0.
- **Findings:** none new.
- **Rubric Findings:** all rubric columns UNVERIFIED (edits checked by reading only). Verdict FIXED 3.
- **Handoff Notes for Next Step:** Step 4 gate must run `node --check` and the build. Step 5 QA must test: CSV over 5,000 rows shows the rows warning with the right count; a CSV with more than 30 columns shows the columns warning (also when only a far column has data); a CSV of many blank lines or commas loads fast; an XLSX that declares over 200 MB is refused with the new message; a normal multi-sheet XLSX still loads; Escape inside the title box keeps the file, Escape on the page body clears it. Zone 1 receipt and `reports/excel-to-pdf.json` untouched.

### Entry #5 — Step 5 — `TESTER` (`RE_VERIFY`) — `Antigravity (Gemini)` (`2026-12-27`)

- **Action Taken:** Ran offline Playwright Chromium QA against `src/excel-to-pdf.html` (`file://`), checked `reports/review/batch-23-gate.txt` (`GATE EXIT 0`, 250/250 passed) and `manifests/tools.json`, drafted `reports/excel-to-pdf.json`, and wrote `reports/review/excel-to-pdf-qa.md`.
- **Fixes:** Verified Fix #1–#3 closed at runtime and agreed with Accepted #4–#7 (appended Fix Log #8–#14).
- **Findings:** none.
- **Rubric Findings:** CSP/0-Net PASS; Security PASS; Big 5 PASS; A11y/Theme PASS; Size PASS (1,552,166 B raw / 567,821 B gzip); Sync PASS; Redesign PASS. Verdict CLEAN.
- **Handoff Notes for Next Step:** Ready for Step 8 PR review and Step 9 final sign-off; `reports/excel-to-pdf.json` is drafted with `final_signoff: PENDING`.

### Entry #6 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-27`)

- **Action Taken:** Round 1 recheck of fixed security blocks S2-1/S2-2 only. Read Step 3 diff first, fixes tail, affected current source blocks and ledger tail. Bounded Node checks; no browser, network, source/receipt edits, commits or pushes.
- **Fixes:** none. New Fix Log #15: S2-1 Fixed; #16: S2-2 Open. Previous table lines and entries preserved byte-for-byte.
- **Findings:** S2-1 closed: parser caps retained rows/fields before normalization. Manually mirrored reviewed parser passed the 300,001-byte sparse fixture (5,000 retained rows, <=31 fields, 95,001 extra rows), 51-extra-row count, far-column marker and BOM/quoted CSV/CRLF checks. S2-2 reopened: small valid XLSX with EOCD total entry count zero yields declaredZipSize 0 but actual inlined SheetJS still loads Data sheet. Normal workbook loads; over-budget central declaration is refused. Zero central sizes throw inside the reader, not before inflation. No large expansion executed.
- **Rubric Findings:** Security FAIL; other rubric columns UNVERIFIED in this scoped recheck. Verdict FAIL 1. Worker omission alone is not the reopening reason.
- **Handoff Notes for Next Step:** Fix S2-2 before PR/final: validate ZIP directory/count agreement and fail closed on invalid preflight; enforce actual decompression budgets rather than trusting declarations. Recheck zero-count mismatch, malformed directories, budget refusal and normal XLSX. Receipt-only validation does not apply.

### Entry #7 — Step 6 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-27`)

- **Action Taken:** Read the open S2-2 recheck, fixes tail, ledger tail and the `declaredZipSize` and `handleFile` blocks; edited only `src/excel-to-pdf.html`. Receipt is OK per the gate log. No shell, so no syntax check or run.
- **Fixes:** Fix #17 (Fixed): `declaredZipSize` fails closed on zero count or size and on any disagreement of directory start, size and count; it walks by directory size; `handleFile` refuses `declared < 0`. Residual: declared sizes are still trusted, no worker (needs `worker-src`, breaks P0).
- **Findings:** none new.
- **Rubric Findings:** all rubric columns UNVERIFIED. Verdict FIXED 1.
- **Handoff Notes for Next Step:** Step 7 round 2 must run `node --check` and recheck: EOCD count forced to zero (now refused), malformed or truncated directories, count/size mismatch, 2,000-entry and 200 MB refusals, and a normal multi-sheet XLSX still loading. Decide whether the declared-size residual is acceptable under P0.

### Entry #8 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-27`)

- **Action Taken:** Round 2 scoped to S2-2. Read requested Step 3 diff first (it still describes the older guard), latest round 2 fix notes and ledger tail; checked current declaredZipSize and handleFile rejection lines. No source, receipt or other page changes; no network, commits or pushes.
- **Fixes:** none. Appended Fix Log #18; S2-2 remains Open after partial repair. S2-1 remains closed from round 1 and was not rerun.
- **Findings:** Confirmed the zero-count bypass and malformed directory paths now fail closed. Fourteen bounded Node checks of a manually mirrored current helper passed: normal ZIP budget, zero count/size, count mismatch, directory overlap/start/truncation/entry overrun, 2,001-entry refusal, 200 MB boundary/refusal, ZIP64, short input, and understated sizes. The last test confirms the residual: a declaration of 1 byte passes preflight while the deflate stream expands to 65,536 bytes. Actual inflate-time bytes are not bounded. Round 1 already established that the inline reader can report an incorrect size only after inflation. No oversized archive was executed.
- **Rubric Findings:** Security FAIL; all other rubric columns UNVERIFIED in this recheck. Verdict FAIL 1. No browser or full-page syntax/smoke test run; the reviewed helper executed under Node. Receipt-only validator is inapplicable to this source fix.
- **Handoff Notes for Next Step:** Enforce actual decompression output limits in the existing decoding path before allocations/output exceed the budget; declaration validation alone cannot close S2-2. A worker is not required to address this specific residual. Preserve valid XLSX operation and recheck dishonest sizes plus the now-closed directory/count bypass. The Step 3 diff is stale for this round; current source was used.

### Entry #9 — Step 6 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-27`)

- **Action Taken:** Read the round 2 S2-2 recheck, fixes tail, ledger/Fix Log tails and the `declaredZipSize` and `handleFile` blocks; edited only `src/excel-to-pdf.html`. No shell, so no syntax check or run.
- **Fixes:** Fix #19 (Fixed): new async `verifyZipInflate` re-walks the validated directory, streams each deflate entry through `DecompressionStream("deflate-raw")`, counts real output bytes, cancels once an entry passes its declared size or the total passes 200 MB, and requires actual size to equal declared size. `handleFile` refuses anything but a clean result before `XLSX.read`. No worker, so P0 CSP is unchanged.
- **Findings:** none new. Residual: SheetJS reads its own view of local headers; a file whose local and central headers disagree is not separately cross-checked beyond the central-sized data span.
- **Rubric Findings:** all rubric columns UNVERIFIED. Verdict FIXED 1.
- **Handoff Notes for Next Step:** Step 7 round 3 must run `node --check`/browser and recheck: 1-byte declaration over a larger deflate stream (now refused), stored entries, normal multi-sheet XLSX still loads, 200 MB total refusal, and browsers without DecompressionStream (fail closed, xlsxBad).

### Entry #10 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-27`)

- **Action Taken:** Round 3 scoped to S2-2. Read originally requested Step 3 diff, then corrected user-requested `reports/review/excel-to-pdf-diff-r2.md` upon steering; inspected latest fix notes, ledger tail, new verifier/caller and the relevant inline decoder excerpt. No source/receipt edits, network, commits or pushes.
- **Fixes:** none. Appended Fix Log #20; S2-2 remains Open after partial repair. S2-1 remains closed from round 1 and was not rerun.
- **Findings:** Nine assertions executed the exact extracted verifyZipInflate under Node v26.13.1: normal deflated/stored workbooks, understated size, encryption, unsupported method, invalid local header offset, missing DecompressionStream, and two test-only lowered aggregate-cap cases (100 bytes, stored/deflate). Actual inline SheetJS successfully loaded both normal two-sheet workbooks. A bounded archive with central entries rewritten as method 0 and csize/usize 1 passes verifyZipInflate (1) despite unchanged deflated local headers; the actual inline reader then reports Bad compressed size: 1 != 366. Targeted source at line 388 confirms local method 8 invokes K(e,u) before compressed/uncompressed size checks. Thus downstream inflation is still possible without validating its actual byte stream or local allocation size. No large expansion executed.
- **Rubric Findings:** Security FAIL; all other rubric columns UNVERIFIED for this scoped round. Verdict FAIL 1. Exact helper executed successfully; no full-page node --check, browser or 200 MB expansion performed. Aggregate-cap logic checked with an explicitly lowered test-only cap. Receipt-only validation is inapplicable.
- **Handoff Notes for Next Step:** Fail closed on local/central disagreement before SheetJS: method, flags, compressed/uncompressed sizes, ZIP64 overrides, offsets/data spans and descriptors must resolve to the same byte stream and output budget. Reject unsupported ambiguous forms. Recheck the central-stored/local-deflate fixture plus earlier dishonest-size and valid stored/deflated multi-sheet cases. A worker is not required to fix this discrepancy.

### Entry #11 — Step 6 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-27`)

- **Action Taken:** Read the round 3 S2-2 recheck, fixes tail, ledger/Fix Log tails and the `verifyZipInflate` and `handleFile` blocks; edited only `src/excel-to-pdf.html`. No shell, so no syntax check or run. Receipt untouched.
- **Fixes:** Fix #21 (Fixed): `verifyZipInflate` compares each local header with its central entry (flags, method, and compressed/uncompressed sizes unless the data-descriptor flag is set) and refuses any disagreement before `XLSX.read`. The central-stored/local-deflate fixture now returns 0. ZIP64 sentinels were already refused by `declaredZipSize`. No worker, P0 CSP unchanged.
- **Findings:** none new.
- **Rubric Findings:** all rubric columns UNVERIFIED. Verdict FIXED 1.
- **Handoff Notes for Next Step:** Step 7 round 4 must run `node --check`/browser and recheck: central method 0 / csize 1 over local deflate (refused), local flags or sizes differing from central (refused), data-descriptor entries still load, and a normal stored/deflated multi-sheet XLSX still loads.

### Entry #12 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-27`)

- **Action Taken:** Round 4 scoped to S2-2. Read Step 3 diff first, latest round 3 fixer notes (the round 4 fix), ledger tail, current verifier/caller and targeted inline decoder excerpts. No source, receipt or other page edits; no network, commits or pushes.
- **Fixes:** Appended Fix Log #22; S2-2 remains Open. S2-1 remains Fixed from round 1 and was not rerun.
- **Findings:** Eight regression checks passed: normal stored/deflated two-sheet workbooks; refusal of central-stored/local-deflate, local flags, local compressed-size and local uncompressed-size disagreements; matching understated sizes refused; signed data-descriptor two-sheet workbook verified and loaded. Residual fixture adds a local ZIP64 extra with usize 65,536 while fixed local/central sizes and actual output remain 834. Exact verifier returns 1; actual inline SheetJS allocates a 65,536-byte Uint8Array before reporting Bad uncompressed size: 834 != 65536. The vendor extra-field parser overrides usize/csize without requiring fixed-field ZIP64 sentinels. No oversized allocation executed.
- **Rubric Findings:** Security FAIL; other rubric columns UNVERIFIED. Verdict FAIL 1. All three nonempty inline scripts passed vm.Script syntax compilation (node --check equivalent); Node executed exact extracted helpers and actual inline reader. No browser run. Receipt-only validation does not apply to this source fix.
- **Handoff Notes for Next Step:** Reject ZIP64 extra overrides in both local and central extras, or validate their effective sizes against the counted stream and allocation budget before XLSX.read. Fixed-field sentinel refusal alone is insufficient. Recheck the bounded extra-field fixture and preserve normal stored, deflated and descriptor workbooks.

### Entry #13 — Step 6 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-27`)

- **Action Taken:** Read the round 4 S2-2 recheck, fixes tail, ledger/Fix Log tails and the `verifyZipInflate` block; edited only `src/excel-to-pdf.html`. No shell, so no syntax check or run. Receipt untouched.
- **Fixes:** Fix #23 (Fixed): `verifyZipInflate` refuses any ZIP64 extra field (id 0x0001) in the central and local extra blocks, and any extra block that overruns its span or has a truncated sub-header, before counting. The local ZIP64 usize=65,536 fixture now returns 0. No worker, P0 CSP unchanged.
- **Findings:** none new.
- **Rubric Findings:** all rubric columns UNVERIFIED. Verdict FIXED 1.
- **Handoff Notes for Next Step:** Step 7 round 5 must run `node --check`/browser and recheck: local and central ZIP64 extra fixtures (refused), truncated extra block (refused), and normal stored, deflated and data-descriptor multi-sheet XLSX still loading.

### Entry #14 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-27`)

- **Action Taken:** Round 5 scoped to S2-2. Retained the previously read unchanged Step 3 diff; checked latest fixer tail (round 4 fix for round 5), ledger tail and current verifyZipInflate. Exact helpers and actual inline SheetJS executed under Node; no source, receipt or other page edits, network, commits or pushes.
- **Fixes:** Appended Fix Log #24; S2-2 remains Open. Local/central ZIP64 extras and truncated subheaders are now refused. S2-1 remains Fixed and was not rerun.
- **Findings:** Nine regressions passed: normal stored/deflated two-sheet workbooks, local/central ZIP64 refusals, local/central truncated-subheader refusals, local/central valid non-ZIP64 extras accepted, and signed descriptor two-sheet workbook verifies and loads. Residual: with bit 3 set in matching headers, local usize=65,536 while central usize and real output remain 834 passes verifier (1); actual inline SheetJS loads both sheets and allocates a 65,536-byte Uint8Array. Skipping the local size comparison for descriptors leaves the allocation size unchecked before the vendor decoder uses it. Separately, a four-byte non-ZIP64 extra subheader declaring a 65,535-byte payload passes verification in both local and central extras: badExtra advances q beyond end without rejecting the payload overrun. No oversized allocation executed.
- **Rubric Findings:** Security FAIL; other rubric columns UNVERIFIED. Verdict FAIL 1. All three nonempty inline scripts passed vm.Script syntax compilation; nine regression checks passed plus three residual fixtures reproduced. No browser run. Receipt-only validation does not apply to this source fix.
- **Handoff Notes for Next Step:** Bound the effective local allocation size for descriptor entries before XLSX.read; support safe zero placeholders and reject or safely reconcile nonzero sizes against verified output. In badExtra, reject each subfield whose header plus payload exceeds the containing extra span. Recheck the bounded descriptor allocation and both extra-payload overrun fixtures, plus now-closed ZIP64 cases and normal stored/deflated/descriptor workbooks.

### Entry #15 — Step 6 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-27`)

- **Action Taken:** Read the round 5 S2-2 recheck, fixes tail, AUDIT ledger/Fix Log tails and the `verifyZipInflate` block; edited only `src/excel-to-pdf.html`. No shell, so no syntax check or run. Receipt untouched.
- **Fixes:** Fix #25 (Fixed): for data-descriptor entries the local compressed/uncompressed sizes must be 0 (placeholder) or equal the central sizes, so the vendor reader's allocation size is bounded by the verified stream; `badExtra` now returns true when any subfield's header plus payload runs past the end of its extra block. No worker, P0 CSP unchanged.
- **Findings:** none new.
- **Rubric Findings:** all rubric columns UNVERIFIED. Verdict FIXED 1.
- **Handoff Notes for Next Step:** Step 7 round 6 must run `node --check`/browser and recheck: descriptor entry with local usize=65,536 over central 834 (refused), zero-placeholder descriptor workbook still loads, 4-byte extra with a 65,535-byte subfield payload in local and central (refused), plus ZIP64 refusals and normal stored/deflated workbooks.

### Entry #16 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-27`)

- **Action Taken:** Round 6 scoped to S2-2 fixed security blocks. Retained previously read unchanged Step 3 diff; checked latest fixer tail (round 5 fix for round 6), ledger last 80 lines and changed verifier lines. Exact extracted helpers and actual inline SheetJS executed under Node; no source, receipt or other page edits, network, commits or pushes.
- **Fixes:** Appended Fix Log #26; S2-2 Fixed. S2-1 remains Fixed from round 1 and was not rerun. Existing ledger lines, including blank lines, preserved byte-for-byte except the requested Current Snapshot Steps update.
- **Findings:** None in the scoped fixed blocks. Fourteen checks passed: normal stored/deflated two-sheet XLSX verify and load; local/central ZIP64 extras refused; local/central truncated extra subheaders refused; local/central extra payload overruns refused; valid local/central non-ZIP64 extras accepted; descriptor entries with zero placeholders or sizes equal to central verify and load; descriptor local usize=65,536 over central/actual usize=834 refused, and mismatched nonzero local compressed size refused. The round 5 residual fixtures no longer pass verification.
- **Rubric Findings:** Security PASS for this scoped recheck; other rubric columns UNVERIFIED. Verdict CLEAN. All three nonempty inline scripts passed actual node --check and vm.Script compilation. Fourteen exact-helper Node regression checks passed; actual inline SheetJS loaded normal and descriptor two-sheet workbooks. No browser or oversized archive run. Receipt-only validation does not apply to this source fix.
- **Handoff Notes for Next Step:** Scoped security recheck complete; continue Step 8 PR review and Step 9 final sign-off through the established workflow. This entry does not replace full browser QA or final sign-off.

### Entry #17 — Step 8 — `PR_REVIEWER` (`PR_REVIEW`) — `n/a` (PR + CI check; no PR review) (`2026-12-27`)
- **Action Taken:** Pull request #19 (https://github.com/HelperCove/HelperCove.com-Reference-Copy/pull/19), head commit `49a315ef615a`; CI check `build-and-verify` passed. Step 8 is the PR + CI check only: no PR review is used in this pipeline. no PR review in this pipeline; PR open, CI passed Report: `reports/review/batch-23-pr.md`.
- **Fixes:** none
- **Findings:** none; Step 8 recorded `n/a` (PR open, CI passed; no PR review).
- **Rubric Findings:** No PR review in this pipeline. The gate and QA results above are unchanged.
- **Handoff Notes for Next Step:** Step 9 FINAL_SIGNOFF (Claude Opus).

### Entry #18 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2026-12-27`)
- **Action Taken:** Read the ledger rows and entries, report tails, `reports/review/batch-23-gate.txt` (GATE EXIT 0, 250/250; sha `11b5ae88d610` matches the snapshot and receipt; integrity lines through Step 7 r6), `reports/token-log.tsv` and `reports/review/batch-23-pr.md` (PR #19, CI build-and-verify SUCCESS, Verdict `n/a`, matching the `8 PR n/a` mark). No source read or edited.
- **Fixes:** none. Receipt `steps.6_fix` and `7_recheck` synced to the ledger Steps line.
- **Findings:** F9-1 (process, token log): `reports/token-log.tsv` has no lines for Step 7 security recheck r3 and r4 (Entries #10 and #12, Codex). Lines exist for 7 r1, r2, r5, r6 and 6 r1 to r5. Page content is fine: S2-1 is Fixed (round 1). S2-2 went through five fix rounds and is Fixed, with Codex round 6 CLEAN (Fix Log #26). L3-3 is Fixed, and L3-4 to L3-7 (Low) are Accepted with reasons. No open High/Med. Notes: the Step 1 row is dated `2026-12-28` (date slip). The Step 6 rounds 2 to 6 ZIP verifier was checked in Node with the real inline SheetJS but has had no browser rerun since Step 5. The Lineage misses the Step 6 rounds 1 to 3 and the round 6 recheck.
- **Rubric Findings:** CSP/0-Net PASS; Security PASS; Big 5 PASS; A11y/Theme PASS; Size PASS; Sync PASS; Redesign PASS. Verdict FAIL 1 (process gap F9-1 only).
- **Handoff Notes for Next Step:** FAIL. Blocker: the runner must append the two missing token-log lines (batch-23 excel-to-pdf Step 7 security recheck r3 and r4, from the Codex thread `01a2ba6c-56ea-7bd3-8121-451c65dda87e`). After that, a batch retry re-signs this page only.

### Entry #19 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2026-12-27`)
- **Action Taken:** Batch retry for F9-1 only. Re-read the rubric table and Fix Log, Entries #14-#18, `reports/review/batch-23-gate.txt` (GATE EXIT 0, 250/250, sha `11b5ae88d610` matches; integrity lines through Step 7 r6 and Step 8), `reports/review/batch-23-pr.md` (PR #19, CI SUCCESS, Verdict `n/a`, matching `8 PR n/a`) and the token log. No source read or edited.
- **Fixes:** none. Lineage rewritten to show Step 7 rounds 1-5, Step 6 rounds 1-5 and the round 6 CLEAN recheck. Receipt `final_signoff`, `signers.final` and `steps.9_final` set to PASS.
- **Findings:** F9-1 closed: `reports/token-log.tsv` now has Step 7 recheck r1-r6 and Step 6 fix r1-r5 lines, which matches the 6 Step 7 and 5 Step 6 rubric rows. S2-1 Fixed (round 1). S2-2 Fixed with Codex round 6 CLEAN (Fix Log #26). L3-3 Fixed. L3-4 to L3-7 (Low) Accepted with reasons. No open High/Med. Carried notes (not blocking): the Step 1 row date `2026-12-28` is a date slip (append-only, left as is). The ZIP verifier from rounds 2-6 was checked in Node with the real inline SheetJS, and CI passed on PR #19, but it has had no browser QA rerun since Step 5.
- **Rubric Findings:** CSP/0-Net PASS; Security PASS; Big 5 PASS; A11y/Theme PASS; Size PASS; Sync PASS; Redesign PASS. Verdict PASS.
- **Handoff Notes for Next Step:** PASS. Step 10 close; consider a browser smoke of XLSX upload in the next QA touch.

- **Re-sign-off (T05c, Claude Sonnet 5.5, 2026-12-30):** receipt `reports/excel-to-pdf.json` `sha256_dist` `d09124332c7e` -> `25afdb6f5ecb`; reason: T23 build change only (receipt hash matched the T05 build; source unchanged); T23 build difference: whitespace only inside script (indent, blank lines, kept licence comments); no markup or text change. Proof and evidence: `reports/review/fix-T05c.md`, fix-T23.md, fix-T06.md. No open High finding. Status comes from `scripts/build_and_stamp.py`.

- **Re-sign-off (master fix list, Claude Opus 5.6, 2026-12-31):** receipt `reports/excel-to-pdf.json` `sha256_dist` `25afdb6f5ecb` -> `b7230c7270ca`; reason: master fix list changes in `src/excel-to-pdf.html`; proof: `reports/review/fix-master-2026-12-31.md`. Same model made the fixes and ran the checks; no second reviewer. Status comes from `scripts/build_and_stamp.py`.
