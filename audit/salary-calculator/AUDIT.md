# AUDIT REPORT — Salary to Hourly / Take-Home Calculator (`salary-calculator`)

## Current Snapshot (Update After Each Pass)
- **Status:** `PASS`
- **Version:** `v2.0.0`
- **Batch:** `batch-08` (plan `todo/batch-08.md`, status `todo/batch-08-STATUS.md`)
- **Current Lineage:** Built by `Freebuff (Step 1 BUILDER / SELF_SMOKE; DRAFT)` → `Codex (Step 2 SECURITY / BLIND_AUDIT; FAIL 4)` → `Claude Sonnet (Step 3 REVIEWER / BLIND_AUDIT; CLEAN 0 new, FIXER / DEPENDENT_REVIEW; FIXED 6)` → `Antigravity (Gemini) (Step 5 TESTER / RE_VERIFY; CLEAN)` → `Codex (Step 7 SECURITY / RE_VERIFY; CLEAN; round 1)` → PR Review by `n/a - owner skipped the Copilot review (PR #3; CI passed; Copilot not available for this account)` → Final Sign-off by `Claude Opus (Step 9 FINAL_SIGNOFF / SIGN_OFF; PASS)`
- **Steps:** `1 Build OK · 2 Security FAIL 4 · 3 Lead+Fix FIXED 6 · 4 Gate OK · 5 QA CLEAN · 6 Fix n/a · 7 Recheck CLEAN · 8 PR n/a · 9 Final PASS (pass 9) · 10 Close OK`
- **Dist Size:** `59,552 B raw / 16,415 B gzip` *(Budget: <= 10 MB / <= 3 MB)*
- **CSP (`connect-src 'none'`, `P0`):** `PASS`
- **Redesign (Design B "Signs"):** `PASS`
- **SHA-256 (`dist/`):** `82279eaf91e6b1e468ccf08ceb3d74d67fcd8d6b99e699743dd9c3d5a213eb9f`
- **Last Updated:** `2026-12-26` (Step 9)

---

## Grading Rubric Ledger (Append-Only — Never Delete Rows)

| Step | Pass # | Date | Role | Mode | Model | CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign | Verdict | Ref |
| :-: | :-: | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | 1 | 2026-12-26 | BUILDER | SELF_SMOKE | Freebuff | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | Entry #1 |
| 2 | 2 | 2026-12-26 | SECURITY | BLIND_AUDIT | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FAIL 4 | Entry #2 |
| 3 | 3 | 2026-12-26 | REVIEWER | BLIND_AUDIT | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FAIL 2 | Entry #3 |
| 3 | 4 | 2026-12-26 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FIXED 6 | Entry #4 |
| 5 | 5 | 2026-12-26 | TESTER | RE_VERIFY | Antigravity (Gemini) | PASS | PASS | PASS | PASS | PASS | N/A | PASS | CLEAN | Entry #5 |
| 7 | 6 | 2026-12-26 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | CLEAN | Entry #6 |
| 8 | 8 | 2026-12-26 | PR_REVIEWER | PR_REVIEW | GitHub Copilot (skipped by owner; n/a) | N/A | N/A | N/A | N/A | N/A | N/A | N/A | n/a | Entry #8 |
| 9 | 9 | 2026-12-26 | FINAL_SIGNOFF | SIGN_OFF | Claude Opus | PASS | PASS | PASS | PASS | PASS | N/A | PASS | PASS | Entry #9 |

Next row: Step 9 `FINAL_SIGNOFF` / `SIGN_OFF` (Claude Opus). Rows are appended in step order; Steps 6 and 7 rows exist only when there is something to fix or recheck. Only the Step 9 row may write the final `PASS`.

---

## Fix Log (Append-Only — Every Fix or Accepted Finding Gets One Row)

| Fix # | Step | Finding ID | Severity | Where ([SEC:name] + line) | Change made | Verified by | Round | Status |
| :-: | :-: | :--- | :-: | :--- | :--- | :--- | :-: | :--- |
| 1 | 3 | S2-1 | Med | [SEC:compute-offer] 854-855 | Offer SS and Medicare use full gross (SS cap kept) | Code read; not run | 1 | Fixed |
| 2 | 3 | S2-2 | Med | [SEC:compute-offer] 851-852 | Offers honor effective federal mode/rate | Code read; not run | 1 | Fixed |
| 3 | 3 | S2-3 | Low | [SEC:constants] 355-358 | None: strict regex + finite checks; limits sit beside messages | Code read | 1 | Accepted |
| 4 | 3 | S2-4 | Low | [SEC:constants]..[SEC:web-only] | None: anchor map written in fixes report; build report not editable | Fixes report | 1 | Accepted |
| 5 | 3 | L3-1 | Low | [SEC:parse-money] 535 | None: inner space stripped, harmless, length capped | Code read | 1 | Accepted |
| 6 | 3 | L3-2 | Low | [SEC:events-input] 1420 | None: Escape reset kept per brief | Code read | 1 | Accepted |
| 7 | 5 | S2-1 | Med | [SEC:compute-offer] 856-857 | Confirmed in browser: $75,000/$10,000 pre-tax FICA $5,737.50, taxes $11,357.50, net $53,642.50 | Antigravity (Gemini) Playwright | 1 | Fixed |
| 8 | 5 | S2-2 | Med | [SEC:compute-offer] 851-854 | Confirmed in browser: effective 15% mode fed $9,750.00, taxes $15,487.50, net $49,512.50 | Antigravity (Gemini) Playwright | 1 | Fixed |
| 9 | 5 | S2-3 | Low | [SEC:constants] 355-358 | Agreed with Step 3 acceptance reason | Antigravity (Gemini) | 1 | Accepted |
| 10 | 5 | S2-4 | Low | [SEC:constants]..[SEC:web-only] | Agreed with Step 3 acceptance reason | Antigravity (Gemini) | 1 | Accepted |
| 11 | 5 | L3-1 | Low | [SEC:parse-money] 535 | Agreed with Step 3 acceptance reason | Antigravity (Gemini) | 1 | Accepted |
| 12 | 5 | L3-2 | Low | [SEC:events-input] 1424 | Agreed with Step 3 acceptance reason; Escape reset verified | Antigravity (Gemini) Playwright | 1 | Accepted |
| 13 | 7 | S2-1 | Med | [SEC:compute-offer] 856-858 | Rechecked full-gross FICA and preserved SS cap; no edit | Codex scoped code read + isolated Node checks with helper adapters | 1 | Fixed |
| 14 | 7 | S2-2 | Med | [SEC:compute-offer] 850-854 | Rechecked effective-mode selection, rate validation and ppm calculation; no edit | Codex scoped code read + isolated Node checks with helper adapters | 1 | Fixed |

---

## Detailed Pass Entries (Append-Only)

### Entry #1 — Step 1 — `BUILDER` (`SELF_SMOKE`) — `Freebuff` (`2026-12-26`)
- **Action Taken:** Built `src/salary-calculator.html` (v2, P0 CSP, Design B "Signs", `hue-money`, single file) from the live `SalaryEstimator` copy: 6 pay fields with anchor switching, hours/days/paid weeks/unpaid leave weeks, 401(k) percent or amount, HSA, health premium, filing status, flat state rate, bracket or effective federal mode, result boxes, assumptions list, overtime helper, two-offer comparison, Copy summary, Download summary (.txt) and Reset. Wrote `reports/review/salary-calculator-build.md` (40 lines, tag table with line numbers).
- **Fixes:** none.
- **Findings:** none.
- **Rubric Findings:** Line count 1,501; 85,149 B raw / 22,238 B gzip; 4 zones; 34 functions with JSDoc headers; 28 unique [SEC:] anchors; 13 risk tags; one MSG object; textContent only. Engine parity against live `assets/core.js`: 39 state cases, zero differences on valid inputs (only deliberate strict errors when deductions exceed gross). Headless Chromium on a temp copy: 74/74 checks passed (defaults, anchor switch, reset/Escape, empty form, Big 5 bad inputs, pre-tax/filing/state/effective modes, offers, copy and download, theme, `[data-web-only]` hidden on `file://`, 0 sideways scroll at 320/768/1280 px, 0 console errors, 0 outside requests). CSP/0-Net: UNVERIFIED; Security: UNVERIFIED; Big 5: UNVERIFIED (QA pending); A11y/Theme: UNVERIFIED; Size: UNVERIFIED; Sync: N/A (P0); Redesign: UNVERIFIED.
- **Handoff Notes for Next Step:** Step 2 `SECURITY` / `BLIND_AUDIT` (Codex) on `src/salary-calculator.html`; read scope is the tag table in `reports/review/salary-calculator-build.md`. Check the strict deduction errors, the sign-safe `mulDiv`, the Blob download name and the textContent-only render.

### Entry #2 — Step 2 — `SECURITY` (`BLIND_AUDIT`) — `Codex` (`2026-12-26`)
- **Action Taken:** Reviewed security task, brief digest, builder tag table, source anchor/sink matches and bounded engine/controller ranges. Wrote `reports/review/salary-calculator-security.md`. No source edits, network requests, commits or pushes.
- **Fixes:** none.
- **Findings:** S2-1 Med: offer FICA incorrectly deducts income-tax-only pre-tax amounts. S2-2 Med: offers ignore effective federal mode/rate. S2-3 Low: named-limit/comment and Number() requirements unmet. S2-4 Low: builder tag table omits SEC anchor mapping. All Open; verdict FAIL 4.
- **Rubric Findings:** Static sink review found text-only rendering, bounded numeric syntax/finite checks, integer rounding, fixed summary filename and no network/storage calls. Label nesting and input/change/click/Escape wiring reviewed statically. Arithmetic check: $75,000 gross/$10,000 pre-tax understates offer FICA by $765; 15% federal should be $9,750 rather than bracket $5,620. CSP/0-Net UNVERIFIED (canonical P0 absent; browser not run); Security FAIL; Big 5/A11y/Theme/Size/Redesign UNVERIFIED; Sync N/A. No full gate or external tax-table verification run.
- **Handoff Notes for Next Step:** Step 3 must write its independent lead findings before reading the security report, then resolve S2-1 through S2-4 within its authorized outputs. Confirm canonical P0 equality when the policy is available. Continue Pass #3 / Entry #3.

### Entry #3 — Step 3 — `REVIEWER` (`BLIND_AUDIT`) — `Claude Sonnet` (`2026-12-26`)
- **Action Taken:** Read build report, anchors and engine/controller blocks; wrote `reports/review/salary-calculator-lead.md` before opening the security report.
- **Fixes:** none in this entry.
- **Findings:** L3-1 Low (inner whitespace stripped in money/percent text), L3-2 Low (Escape resets while typing). No High/Med from lead read; I did not independently find S2-1/S2-2, which the security report found and I then confirmed.
- **Rubric Findings:** Parsers, BigInt rounding, fixed download name and message object verified by read. Design B, contrast, CSP equality to P0: UNVERIFIED (no browser run).
- **Handoff Notes for Next Step:** Step 3 FIXER resolves S2-1..S2-4 and L3-1..L3-2.

### Entry #4 — Step 3 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-26`)
- **Action Taken:** Edited only `computeOffer` in `src/salary-calculator.html`: offer FICA on full gross (S2-1) and effective federal mode support (S2-2). Wrote `reports/review/salary-calculator-fixes.md`.
- **Fixes:** S2-1 Fixed, S2-2 Fixed; S2-3, S2-4, L3-1, L3-2 Accepted (Fix Log rows 1-6).
- **Findings:** none new.
- **Rubric Findings:** Edit checked by code read only; no node/browser run. JSDoc and anchors unchanged (compute-offer onward shifted +4 lines).
- **Handoff Notes for Next Step:** Step 4 gate and Step 5 QA should rerun offers: $75,000/$10,000 pre-tax (FICA $5,737.50) and effective 15% mode (federal $9,750); the build report tag table lines after 853 are now +4.

### Entry #5 — Step 5 — `TESTER` (`RE_VERIFY`) — `Antigravity (Gemini)` (`2026-12-26`)
- **Action Taken:** Ran headless Chromium (Playwright) QA on `src/salary-calculator.html` (`file://`), checked `reports/review/batch-08-gate.txt`, wrote `reports/review/salary-calculator-qa.md` and drafted `reports/salary-calculator.json`.
- **Fixes:** Verified S2-1 and S2-2 closed; agreed with Accepted reasons for S2-3, S2-4, L3-1, L3-2 (Fix Log rows 7-12).
- **Findings:** none new.
- **Rubric Findings:** CSP/0-Net PASS (0 external requests, 0 storage, `connect-src 'none'`, gate `csp_verified: true`); Security PASS (S2-1/S2-2 verified, XSS safe); Big 5 PASS (empty, negative, overflow, unicode, XSS all handled cleanly); A11y/Theme PASS (skip link, `#themeBtn` light/dark, Escape reset, 0 overflow at 320/768/1280 px); Size PASS (59,543 B raw / 16,408 B gzip); Sync N/A (P0); Redesign PASS (Design B "Signs", `hue-money`, `.keep`, 2 closed footer `<details>`, `[data-web-only]` hidden on `file://`).
- **Handoff Notes for Next Step:** Step 8 `PR_REVIEWER` / `DEPENDENT_REVIEW` (Steps 6 and 7 n/a). All 6 findings closed/accepted; `reports/salary-calculator.json` drafted with `final_signoff: PENDING`.

### Entry #6 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-26`)
- **Action Taken:** Round 1: read Step 3 source diff first, round 1 fixes tail and ledger tail; rechecked only source lines 829-872 ([SEC:compute-offer]) for fixed S2-1/S2-2. Appended the security recheck section and Fix Log rows 13-14.
- **Fixes:** none. S2-1 and S2-2 remain Fixed. S2-3/S2-4 and L3-1/L3-2 retain prior Accepted status and were outside this fixed-block recheck.
- **Findings:** none new in the changed block. Verdict CLEAN.
- **Rubric Findings:** Actual computeOffer executed in an isolated Node harness with test adapters for unchanged helpers (bracket helper returns the known fixture); eight cases passed: bracket baseline, effective 15%, four invalid effective rates, SS-cap/blank-rate case and 100% rate. $75,000/$10,000 pre-tax: FICA $5,737.50; bracket net $53,642.50; effective 15% federal $9,750 and net $49,512.50. $200,000 gross: SS plus Medicare $14,339 despite $10,000 pre-tax. This verifies the changed function's wiring, not unchanged helper implementations. Security PASS scoped to S2-1/S2-2; CSP/0-Net, Big 5, A11y/Theme, Size and Redesign UNVERIFIED this pass; Sync N/A. No browser, full gate, network, source edits, commit or push.
- **Handoff Notes for Next Step:** Step 8 PR_REVIEWER / DEPENDENT_REVIEW. Fixed security findings reverified in round 1; continue Pass #7 / Entry #7. Prior Step 5 results remain historical evidence, not checks rerun here.

### Entry #8 — Step 8 — `PR_REVIEWER` (`PR_REVIEW`) — `n/a` (owner skip; GitHub Copilot) (`2026-12-26`)
- **Action Taken:** Pull request #3 (https://github.com/HelperCove/HelperCove.com-Reference-Copy/pull/3), head commit `610538db8606`; CI check `build-and-verify` passed. GitHub Copilot review was not run: GitHub Copilot code review is not available for this account; owner skipped the review; PR open, CI passed. Report: `reports/review/batch-08-pr.md`.
- **Fixes:** none
- **Findings:** none; Step 8 recorded `n/a` (owner skipped the Copilot review).
- **Rubric Findings:** No PR review by GitHub Copilot. The gate and QA results above are unchanged.
- **Handoff Notes for Next Step:** Step 9 FINAL_SIGNOFF (Claude Opus).

### Entry #9 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2026-12-26`)
- **Action Taken:** Read the brief, this ledger's tables and entries, report verdict lines, `reports/review/batch-08-gate.txt`, `reports/token-log.tsv`, `reports/review/batch-08-pr.md` and the receipt. No source read or edited.
- **Fixes:** none. Receipt: `7_recheck` set to `CLEAN` to match the Steps line (Entry #6); Fix Log rows 13-14 copied into `fix_log`; `final_signoff`, `signers.pr_reviewer`, `signers.final` and `9_final` set.
- **Findings:** none new. S2-1/S2-2 (Med) Fixed (rows 7-8 QA Playwright; rows 13-14 Codex recheck). S2-3, S2-4, L3-1, L3-2 (Low) Accepted with reasons; QA agreed. No open High/Med. Note: pass/entry #7 unused (Step 8 took #8); numbering gap only, no breach. Snapshot Lineage now lists the Step 7 recheck.
- **Rubric Findings:** Rows 1-7 verdicts come from Antigravity QA (Entry #5) and Codex (Entries #2, #6); neither fixed the page (fixer: Claude Sonnet). Gate log is the latest run: `[OK] salary-calculator` sha `ae721f757214` (59,543 B), 74/74, GATE EXIT 0; sha matches snapshot and receipt. Sync N/A (P0). Step 8 `n/a` matches `batch-08-pr.md` (owner skip; PR #3 open, CI passed). Token log lines present for Steps 1, 2, 3, 5, 7 r1.
- **Handoff Notes for Next Step:** Step 10 close (runner). **PASS.**

- **Re-sign-off (T53 L1, Freebuff (Buffy), 2026-12-31):** receipt `reports/salary-calculator.json` `sha256_dist` `6c325c1908df` -> `f684d8083fe1`; reason: T53 L1 Escape guard in `src/salary-calculator.html`; proof: `reports/review/fix-T53-L1.md`. Status comes from `scripts/build_and_stamp.py`.

- **Re-sign-off (master fix list, Claude Opus 5.6, 2026-12-31):** receipt `reports/salary-calculator.json` `sha256_dist` `f684d8083fe1` -> `82279eaf91e6`; reason: master fix list changes in `src/salary-calculator.html`; proof: `reports/review/fix-master-2026-12-31.md`. Same model made the fixes and ran the checks; no second reviewer. Status comes from `scripts/build_and_stamp.py`.
