# AUDIT REPORT — PDF Page Numbers (`pdf-page-numbers`)

## Current Snapshot (Update After Each Pass)
- **Status:** `DRAFT`
- **Version:** `v2.0.0`
- **Batch:** `batch-32` (plan `todo/batch-32.md`, status `todo/batch-32-STATUS.md`)
- **Current Lineage:** Built by `Freebuff (Step 1 BUILDER / SELF_SMOKE)` → `Codex (Step 2 SECURITY / BLIND_AUDIT; FAIL 3)` → `Claude Sonnet (Step 3 REVIEWER / BLIND_AUDIT; FIXER / DEPENDENT_REVIEW; FIXED 3)` → `Antigravity (Gemini) (Step 5 TESTER / RE_VERIFY; CLEAN)` → `Codex (Step 7 SECURITY / RE_VERIFY; FAIL 1)` → `Claude Sonnet (Step 6 FIXER / DEPENDENT_REVIEW; FIXED 1)` → `Codex (Step 7 SECURITY / RE_VERIFY round 2; CLEAN)` → PR + CI: `n/a - no PR review; PR #28 open, CI passed` → Final Sign-off by `Claude Opus (Step 9 FINAL_SIGNOFF / SIGN_OFF; PASS)`
- **Steps:** `1 Build OK · 2 Security FAIL 3 · 3 Lead+Fix FIXED 3 · 4 Gate OK · 5 QA CLEAN · 6 Fix FIXED 1 · 7 Recheck CLEAN · 8 PR n/a · 9 Final PASS · 10 Close OK`
- **Dist Size:** `564,566 B raw / 220,638 B gzip` *(Budget: <= 10 MB / <= 3 MB)*
- **CSP (`connect-src 'none'`, `P0`):** `PASS`
- **Redesign (Design B "Signs"):** `PASS`
- **SHA-256 (`dist/`):** `16629d6346fa5e2f6420ec0e89c096596873e7164f8b0115d1ce4fa54f677e77`
- **Last Updated:** `2026-12-31`

---

## Grading Rubric Ledger (Append-Only — Never Delete Rows)

| Step | Pass # | Date | Role | Mode | Model | CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign | Verdict | Ref |
| :-: | :-: | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | 1 | 2026-12-31 | BUILDER | SELF_SMOKE | Freebuff | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | 574 KB raw / 220 KB gz | UNVERIFIED | UNVERIFIED | DRAFT | reports/review/pdf-page-numbers-build.md |
| 2 | 2 | 2026-12-31 | SECURITY | BLIND_AUDIT | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FAIL 3 | reports/review/pdf-page-numbers-security.md |
| 3 | 3 | 2026-12-31 | REVIEWER | BLIND_AUDIT | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | DRAFT | reports/review/pdf-page-numbers-lead.md |
| 3 | 4 | 2026-12-31 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FIXED 3 | reports/review/pdf-page-numbers-fixes.md |
| 5 | 5 | 2026-12-31 | TESTER | RE_VERIFY | Antigravity (Gemini) | PASS | PASS | PASS | PASS | 551 KB raw / 215 KB gz | PASS | PASS | CLEAN | reports/review/pdf-page-numbers-qa.md |
| 7 | 6 | 2026-12-31 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FAIL 1 | reports/review/pdf-page-numbers-security.md |
| 6 | 7 | 2026-12-31 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FIXED 1 | reports/review/pdf-page-numbers-fixes.md |
| 7 | 8 | 2026-12-31 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | CLEAN | reports/review/pdf-page-numbers-security.md |
| 8 | 9 | 2026-12-31 | PR_REVIEWER | PR_REVIEW | none (PR + CI check; no PR review) | N/A | N/A | N/A | N/A | N/A | N/A | N/A | n/a | Entry #9 |
| 9 | 10 | 2026-12-31 | FINAL_SIGNOFF | SIGN_OFF | Claude Opus | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | Entry #10 |

Next row: Step 9 `FINAL_SIGNOFF` / `SIGN_OFF` (Claude Opus). Rows are appended in step order; Steps 6 and 7 rows exist only when there is something to fix or recheck. Only the Step 9 row may write the final `PASS`.

---

## Fix Log (Append-Only — Every Fix or Accepted Finding Gets One Row)

| Fix # | Step | Finding ID | Severity | Where ([SEC:name] + line) | Change made | Verified by | Round | Status |
| :-: | :-: | :--- | :-: | :--- | :--- | :--- | :-: | :--- |
| 1 | 3 | S2-1 | Med | [SEC:file-load]+859-900 | Pages inspected in a try/catch before state changes; preview wrapped in try/catch with the damaged message | Re-read of the edited block (no run) | 1 | Fixed |
| 2 | 3 | S2-2 | Med | [SEC:render-preview]+744; [SEC:state]+626 | Preview scale bounded by width and height (PREVIEW_MAX_HEIGHT_PX 640); non-finite or non-positive page sizes rejected | Re-read of the edited blocks (no run) | 1 | Fixed |
| 3 | 3 | S2-3 | Med | [SEC:layout]+511-541 | Margin shrinks to 40% of a side on undersized pages, font capped at half the page height, scaling floor 0.01 | Re-read of the edited block (no run) | 1 | Fixed |
| 4 | 7 | S2-1 | Med | [SEC:file-load]+879-906 | Rechecked guarded inspection before state commit and guarded initial preview | Static review of changed source | 1 | Fixed |
| 5 | 7 | S2-2 | Med | [SEC:state]+629-631; [SEC:render-preview]+750-754; [SEC:file-load]+885 | Rechecked finite positive dimensions and both canvas caps | Static review and isolated equation checks for extreme aspect ratios | 1 | Fixed |
| 6 | 7 | S2-3 | Med | [SEC:layout]+525-538 | Reopened: minimum available width 1 exceeds usable space on a 1 pt page; positive font floor also remains | Isolated Python reproduction: fallback label right edge 1.3405 on width 1, all six positions | 1 | Open |
| 7 | 6 | S2-3 | Med | [SEC:layout]+511-541 | Removed the width floor of 1, the 0.01 font floor and the 1 pt size expansion; font scales to the real usable width (x0.999) | Re-read of the edited block (no run) | 2 | Fixed |
| 8 | 7 | S2-3 | Med | [SEC:layout]+511-548 | Verified actual positive dimensions and floor-free scaling into usable width | 288 isolated Node layout cases with Helvetica AFM and fallback widths; six sizes, four rotations, six positions | 2 | Fixed |

---

## Detailed Pass Entries (Append-Only)

### Entry #1 — Step 1 — `BUILDER` (`SELF_SMOKE`) — `Freebuff` (`2026-12-31`)

- **Action Taken:** Built `src/pdf-page-numbers.html` from the spec (Class A / effort S). Inlined pdf-lib 1.17.1 (MIT, unmodified except the source-map comment line) in its own script tag. Design B "Signs" shell (`hue-text`, band link `pdf-tools.html`): file picker + drop zone, options (format, position, start number, font size, margin, skip first page), live canvas preview with a page pager and an aria-live caption, download of `{name}-numbered.pdf` stamped from the original bytes every time. Pure helpers: `normalizeOptions`, `normalizeRotation`, `formatLabel`, `stampedPageCount`, `pageLabel`, `computeLayout`, `displayToPage`, `validatePdfBytes`, `outputFilename`, `stampPdf`.
- **Fixes:** none.
- **Findings:** none.
- **Rubric Findings:** CSP/0-Net: P0 meta line present; 0 requests seen in the headless smoke (UNVERIFIED until Step 4/5). Security: `textContent` only, no storage, no `eval`/`new Function`; `validatePdfBytes` and `stampPdf` carry [SECURITY] anchors (UNVERIFIED until Step 2). Big 5: empty file, non-PDF text, damaged PDF, out-of-range numbers and cleared fields handled in the Node self-check (UNVERIFIED as a formal pass). A11y/Theme: T42 and T53 static checks pass on the repo (0 failing); theme toggle and no sideways scroll at 320 px seen in the headless smoke (UNVERIFIED until Step 5). Size: 587,853 bytes raw / 225,526 bytes gzip. Sync: no shared files changed; no Sync step. Redesign: Design B shell from `src/template-master.html`.
- **Handoff Notes for Next Step:** Step 2 `SECURITY` / `BLIND_AUDIT` (Codex): use the tag table in `reports/review/pdf-page-numbers-build.md` and the anchors list. Check `validatePdfBytes`, `stampPdf` (encrypted and damaged branches, `ignoreEncryption: false`, `updateMetadata: false`), `computeLayout` / `displayToPage` rotation math, `handleFile` local read, `downloadNumbered` Blob/URL handling, `drawPreview` `fillText`, and the inlined vendor lib boundary (search for `VENDOR: pdf-lib`).

### Entry #2 — Step 2 — `SECURITY` (`BLIND_AUDIT`) — `Codex` (`2026-12-31`)

- **Action Taken:** Statically audited the spec and all tagged source blocks; checked all 23 SEC anchors, CSP, sinks, numeric parsing, numbering/layout, local PDF handling, downloads and keyboard wiring.
- **Fixes:** none.
- **Findings:** S2-1 (Med): page inspection/preview exceptions escape the file-load handler; S2-2 (Med): unbounded preview height and non-finite page dimensions; S2-3 (Med): stamps can escape undersized page bounds. Verdict: FAIL 3.
- **Rubric Findings:** Security: FAIL. Exact P0 meta and no network/storage sinks found statically; runtime CSP/0-Net remains UNVERIFIED. No execution tests performed. Other rubric areas remain UNVERIFIED.
- **Handoff Notes for Next Step:** Step 3: complete the independent lead review before opening reports/review/pdf-page-numbers-security.md; resolve S2-1 through S2-3 in their named source blocks and verify malformed pages, extreme aspect ratios and undersized pages at all six positions.

### Entry #3 — Step 3 — `REVIEWER` (`BLIND_AUDIT`) — `Claude Sonnet` (`2026-12-31`)

- **Action Taken:** Read the spec, build report and Zone 3 (lines 273-609) and the head meta; wrote reports/review/pdf-page-numbers-lead.md before opening the security report.
- **Fixes:** none in this pass.
- **Findings:** none (0 High, 0 Med, 0 Low). Anchors (23), P0 CSP, SEO title and description, limits, numbering formula and sinks match the spec.
- **Rubric Findings:** all rubric columns stay UNVERIFIED; no run was made. Design B and Zone 4 were not re-read.
- **Handoff Notes for Next Step:** Fixer pass: merge S2-1 to S2-3 and fix them.

### Entry #4 — Step 3 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-31`)

- **Action Taken:** Fixed S2-1, S2-2 and S2-3 in `src/pdf-page-numbers.html` (`[SEC:file-load]`, `[SEC:render-preview]`, `[SEC:state]`, `[SEC:layout]`); JSDoc of `computeLayout` updated.
- **Fixes:** Fix #1 to #3 (see Fix Log). Details in reports/review/pdf-page-numbers-fixes.md.
- **Findings:** none new. Decision: on pages smaller than 2.5x the margin the margin shrinks so the stamp stays on the page.
- **Rubric Findings:** Security: fixes by re-reading only, no test run, so UNVERIFIED. Other columns UNVERIFIED.
- **Handoff Notes for Next Step:** Step 4 gate and Step 5 QA: run the layout checks for undersized pages (width 100 with margin 120, six positions), a page with a huge height, and a malformed page dictionary; confirm test case 7 still passes.

### Entry #5 — Step 5 — `TESTER` (`RE_VERIFY`) — `Antigravity (Gemini)` (`2026-12-31`)
- **Summary:** Verified all spec test cases (TC1–TC10), Big 5 inputs, Design B shell/theme/viewports (320/768/1280 px), `file://` offline run (0 network requests, 0 console/page errors, 0 dialogs), `build_and_stamp.py --verify`, and all three Step 3 security fixes (S2-1, S2-2, S2-3).
- **Draft Receipt:** `reports/pdf-page-numbers.json` written with `final_signoff: PENDING` and `sha256_dist` matching `manifests/tools.json`.
- **Verdict:** `CLEAN` (`reports/review/pdf-page-numbers-qa.md`).
- **Handoff Notes for Next Step:** Ready for Step 8 PR review and Step 9 final sign-off; no open findings.

### Entry #6 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-31`)

- **Action Taken:** Round 1: read the Step 3 diff first, fixes tail and only fixed security source blocks. Rechecked S2-1, S2-2 and S2-3.
- **Fixes:** none. Appended Fix Log #4-#6 with current recheck statuses.
- **Findings:** S2-1 Fixed: page inspection exceptions are caught before state commit and initial preview exceptions show MSG.damaged. S2-2 Fixed: finite positive sizes are required and both canvas dimensions are capped. S2-3 Open: maxWidth floor 1 and positive font floor still allow overflow on tiny pages.
- **Verification:** Isolated Python reproduction of the changed layout equations with the documented 0.55 em fallback: 100x100 pt at margin 120 fits all six positions; 1x1 pt with Page 99999 of 99999 ends at x=1.3405, outside width 1 in all six positions. Extreme-aspect-ratio canvas equations stayed within 360x640. These are equation checks, not browser or real-font integration tests; S2-1 was verified statically. No receipt-only fix applies.
- **Verdict:** FAIL 1. Security FAIL; other rubric areas not rerun.
- **Handoff Notes for Next Step:** Resolve S2-3 using actual usable page width without an oversized minimum or font floor; account for positive dimensions below 1 pt currently expanded by computeLayout. Recheck with real Helvetica and all positions/rotations before PR review.

### Entry #7 — Step 6 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-31`)

- **Action Taken:** Fixed S2-3 (round 2) in `[SEC:layout]` of `src/pdf-page-numbers.html`: dimensions only fall back to 1 when non-finite or not positive (no 1 pt expansion); `maxWidth` has no floor; the font floor 0.01 and rounding are gone and the font scales to `maxWidth/textWidth * 0.999`.
- **Fixes:** Fix #7 (see Fix Log). Details in reports/review/pdf-page-numbers-fixes.md.
- **Findings:** none new.
- **Rubric Findings:** fix verified by re-reading only, no run; all columns UNVERIFIED.
- **Handoff Notes for Next Step:** Step 7 round 2: recheck with real Helvetica on 1x1 pt and sub-1 pt pages, label Page 99999 of 99999, margin 120, font 72, six positions and four rotations; run the build/QA gate again since src changed.

### Entry #8 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-31`)

- **Action Taken:** Round 2: read diff-r1 first, the latest S2-3 fix note, and only computeLayout lines 511-548. Rechecked S2-3; S2-1 and S2-2 retain their round 1 Fixed statuses.
- **Fixes:** none. Appended Fix Log #8: S2-3 Fixed.
- **Verification:** 288 isolated Node cases using a transcription of the current computeLayout block and minimal helper stubs: six sizes (1x1, 0.1x0.01, 0.001x0.5, 100x100, 300x400, 595x842), four rotations, six positions, and two width measurements. Helvetica AFM width for Page 99999 of 99999 at 1 pt was obtained locally from ReportLab (9.563); the second measurement used the documented 0.55 em fallback. All results were finite, font sizes positive, actual dimensions preserved, and displayed plus transformed label rectangles within page bounds. On 1x1 pt, Helvetica width is 0.1998 pt from x=0.4, ending at 0.5998. No temporary files or network requests.
- **Findings:** none remaining in the scoped security recheck. Removed width/font floors and dimension expansion resolve S2-3.
- **Rubric Findings:** Security PASS for the scoped recheck; verdict CLEAN. Browser rendering, PDF serialization, build/QA gates and unrelated rubric areas were not rerun. This is not final sign-off.
- **Handoff Notes for Next Step:** Step 8 PR review; ensure required build/QA checks cover the latest source revision before final sign-off.

### Entry #9 — Step 8 — `PR_REVIEWER` (`PR_REVIEW`) — `n/a` (PR + CI check; no PR review) (`2026-12-31`)
- **Action Taken:** Pull request #28 (https://github.com/HelperCove/HelperCove.com-Reference-Copy/pull/28), head commit `07458aa04431`; CI check `build-and-verify` passed. Step 8 is the PR + CI check only: no PR review is used in this pipeline. no PR review in this pipeline; PR open, CI passed Report: `reports/review/batch-32-pr.md`.
- **Fixes:** none
- **Findings:** none; Step 8 recorded `n/a` (PR open, CI passed; no PR review).
- **Rubric Findings:** No PR review in this pipeline. The gate and QA results above are unchanged.
- **Handoff Notes for Next Step:** Step 9 FINAL_SIGNOFF (Claude Opus).

### Entry #10 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2026-12-31`)
- **Action Taken:** Read the ledger tables and entries, report tails, `batch-32-gate.txt`, `batch-32-pr.md` (PR #28, CI SUCCESS, Verdict `n/a`) and the token log. No source read or edited. Updated `reports/pdf-page-numbers.json`: final_signoff PASS, signers.final and signers.pr_reviewer, steps 6_fix/7_recheck synced (they said `n/a`), fix_rounds 2. fix_log unchanged.
- **Fixes:** none.
- **Findings:** none blocking. S2-1 (#4) and S2-2 (#5) are Fixed. S2-3 is Fixed: last row #8, Codex r2 ran 288 layout cases. No open High or Med.
- **Rubric Findings:** Rubric verdicts come from Codex and Antigravity (Gemini), not from the fixer (Claude Sonnet). Latest gate: 363/363, EXIT 0, and the gate log lists the Step 2-7 integrity checks as OK. sha `16629d6346fa` matches the ledger and the receipt. `8 PR n/a` matches the PR report. QA predates the round-2 layout fix; the r2 recheck, the gate and CI cover the final source.
- **Verdict:** PASS.
- **Handoff Notes for Next Step:** Step 10 close.
