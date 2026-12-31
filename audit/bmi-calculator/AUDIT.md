# AUDIT REPORT — BMI Calculator (`bmi-calculator`)

## Current Snapshot (Update After Each Pass)
- **Status:** `PASS`
- **Version:** `v2.0.0`
- **Batch:** `batch-05` (plan `todo/batch-05.md`, status `todo/batch-05-STATUS.md`)
- **Current Lineage:** Built by `Claude Sonnet (Step 1 BUILDER / SELF_SMOKE; DRAFT)` → `Codex (Step 2 SECURITY / BLIND_AUDIT; FAIL 2)` → `Claude Sonnet (Step 3 REVIEWER / BLIND_AUDIT; FAIL 7)` → `Claude Sonnet (Step 3 FIXER / DEPENDENT_REVIEW; FIXED 7)` → `Antigravity (Gemini) (Step 5 TESTER / RE_VERIFY; CLEAN)` → `Codex (Step 7 SECURITY / RE_VERIFY; CLEAN)` → PR Review by `n/a - owner skipped the Copilot review (PR #3; CI passed; Copilot not available for this account)` → Final Sign-off by `Claude Opus (Step 9 FINAL_SIGNOFF / SIGN_OFF; PASS)`
- **Steps:** `1 Build OK · 2 Security FAIL 2 · 3 Lead+Fix FIXED 7 · 4 Gate OK · 5 QA CLEAN · 6 Fix n/a · 7 Recheck CLEAN · 8 PR n/a · 9 Final PASS (pass 9) · 10 Close OK`
- **Dist Size:** `25,790 B raw / 8,819 B gzip` *(Budget: <= 10 MB / <= 3 MB)*
- **CSP (`connect-src 'none'`, `P0`):** `PASS`
- **Redesign (Design B "Signs"):** `PASS`
- **SHA-256 (`dist/`):** `e4440fc56658c4cbe9aaf3aadf0d7aef8a8c67806b35eefa6b6a0ccbf3aa51f7`
- **Last Updated:** `2026-12-26` (Step 9)

---

## Grading Rubric Ledger (Append-Only — Never Delete Rows)

| Step | Pass # | Date | Role | Mode | Model | CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign | Verdict | Ref |
| :-: | :-: | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | 1 | 2026-12-26 | BUILDER | SELF_SMOKE | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | Entry #1 |
| 2 | 2 | 2026-12-26 | SECURITY | BLIND_AUDIT | Codex | PASS | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 2 | Entry #2 |
| 3 | 3 | 2026-12-26 | REVIEWER | BLIND_AUDIT | Claude Sonnet | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 7 | Entry #3 |
| 3 | 4 | 2026-12-26 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FIXED 7 | Entry #4 |
| 5 | 5 | 2026-12-26 | TESTER | RE_VERIFY | Antigravity (Gemini) | PASS | PASS | PASS | PASS | PASS | N/A | PASS | CLEAN | Entry #5 |
| 7 | 6 | 2026-12-26 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | CLEAN | Entry #6 |
| 8 | 8 | 2026-12-26 | PR_REVIEWER | PR_REVIEW | GitHub Copilot (skipped by owner; n/a) | N/A | N/A | N/A | N/A | N/A | N/A | N/A | n/a | Entry #8 |
| 9 | 9 | 2026-12-26 | FINAL_SIGNOFF | SIGN_OFF | Claude Opus | PASS | PASS | PASS | PASS | PASS | N/A | PASS | PASS | Entry #9 |

Next row: Step 10 close (runner). Rows are appended in step order; Steps 6 and 7 rows exist only when there is something to fix or recheck. Only the Step 9 row may write the final `PASS`.

---

## Fix Log (Append-Only — Every Fix or Accepted Finding Gets One Row)

| Fix # | Step | Finding ID | Severity | Where ([SEC:name] + line) | Change made | Verified by | Round | Status |
| :-: | :-: | :--- | :-: | :--- | :--- | :--- | :-: | :--- |
| 1 | 3 | L3-1 | Med | [SEC:parse-number]+303 | Commas stripped only for strict thousands grouping (GROUPED_RE) | Read and hand trace; not run | 1 | Fixed |
| 2 | 3 | L3-2 / S2-1 | Low | [SEC:constants]+241, [SEC:parse-number]+304 | Added MAX_INPUT_LEN, used in parseNum | Read; not run | 1 | Fixed |
| 3 | 3 | L3-3 | Low | [SEC:state]+442, [SEC:render]+470, [SEC:copy]+527, [SEC:events-main]+562, +577 | JSDoc added to `$`, flag, legacy, say, reset | Read | 1 | Fixed |
| 4 | 3 | L3-4 / S2-2 | Low | build report tag table | Correct anchor list and function count written in bmi-calculator-fixes.md | Grep of `[SEC:` | 1 | Fixed |
| 5 | 3 | L3-5 | Low | [SEC:compute]+380 | Unrounded-BMI category kept (matches live tool, [DECISION]) | Read | 1 | Accepted |
| 6 | 3 | L3-6 | Low | Zone 2 markup (result box) | Inline margin:0 kept; harmless under P0 CSP | Read | 1 | Accepted |
| 7 | 3 | L3-7 | Low | Zone 2 markup (results panel) | No live region, to avoid per-keystroke announcements; QA to judge | Read | 1 | Accepted |
| 8 | 5 | L3-1 | Med | [SEC:parse-number]+303 | Confirmed closed: 1,75 and 9,5 rejected; 1,102 accepted | Antigravity (Gemini) Playwright | 1 | Fixed |
| 9 | 5 | L3-2 / S2-1 | Low | [SEC:constants]+267, [SEC:parse-number]+304 | Confirmed closed: MAX_INPUT_LEN = 40 used in parseNum | Antigravity (Gemini) source read | 1 | Fixed |
| 10 | 5 | L3-3 | Low | [SEC:state]+442, [SEC:render]+470, [SEC:copy]+527, [SEC:events-main]+562, +577 | Confirmed closed: JSDoc present on all 5 helpers | Antigravity (Gemini) source read | 1 | Fixed |
| 11 | 5 | L3-4 / S2-2 | Low | reports/review/bmi-calculator-fixes.md | Confirmed closed: 13 [SEC:] anchors and 15 functions documented | Antigravity (Gemini) report read | 1 | Fixed |
| 12 | 5 | L3-5 | Low | [SEC:compute]+380 | Agreed: unrounded BMI category matches live tool | Antigravity (Gemini) QA | 1 | Accepted |
| 13 | 5 | L3-6 | Low | Zone 2 markup (result box) | Agreed: two inline margin:0 styles harmless under P0 CSP | Antigravity (Gemini) QA | 1 | Accepted |
| 14 | 5 | L3-7 | Low | Zone 2 markup (results panel) | Agreed: omitting live region avoids per-keystroke noise | Antigravity (Gemini) QA | 1 | Accepted |
| 15 | 7 | L3-1 | Med | [SEC:constants]+266, [SEC:parse-number]+303-308 | Rechecked strict comma grouping; malformed decimal commas rejected | Codex scoped Node assertions | 1 | Fixed |
| 16 | 7 | L3-2 / S2-1 | Low | [SEC:constants]+267, [SEC:parse-number]+303 | Rechecked named MAX_INPUT_LEN and 40/41-character boundary | Codex source read and scoped Node assertions | 1 | Fixed |
| 17 | 7 | L3-3 | Low | [SEC:state]+435-442, [SEC:render]+462-470, [SEC:copy]+521-527, [SEC:events-main]+554-577 | Rechecked JSDoc on $, flag, legacy, say and reset | Codex scoped source read; documentation presence only | 1 | Fixed |
| 18 | 7 | L3-4 / S2-2 | Low | reports/review/bmi-calculator-fixes.md anchor index; [SEC:constants]+239 to [SEC:web-only]+637 | Accepted replacement anchor index in fixes report; all 13 names and exact locations match source; original build report remains historical | Codex automated anchor-location comparison | 1 | Accepted |

---

## Detailed Pass Entries (Append-Only)

### Entry #1 - Step 1 BUILDER / SELF_SMOKE (Claude Sonnet, 2026-12-26)
- **Action Taken:** Wrote `src/bmi-calculator.html` (P0, Design B, hue-text) from `src/template-master.html`, porting the live BMI engine (validation ranges, exact NIST factors, WHO/CDC categories, healthy range, pediatric note, copy, reset). Wrote `reports/review/bmi-calculator-build.md`.
- **Fixes:** none
- **Findings:** none
- **Rubric Findings:** All scores UNVERIFIED. No shell was available, so no syntax check, browser smoke, gzip size or contrast check ran. Only file-level reads and greps were done (CSP line copied from template; no innerHTML/eval/network/storage; 13 `[SEC:]` anchors).
- **Handoff Notes:** Step 2 should check `parseNum` (regex, length cap), `validateInputs` limits against MSG range strings (literals must match `LIMITS`), `copyText` fallback, and layout at 320 px. Raw/gzip size still to be measured by the gate.

### Entry #2 — Step 2 — `SECURITY` (`BLIND_AUDIT`) — `Codex` (`2026-12-26`)
- **Action Taken:** Audited the full page and build tag table; wrote `reports/review/bmi-calculator-security.md`. Verdict: FAIL 2.
- **Fixes:** none
- **Findings:** S2-1 Low: unnamed parser length cap ([SEC:parse-number]+301). S2-2 Low: build tag table omits the 13 security anchors ([SEC:constants]+239 through [SEC:web-only]+599). Both Open.
- **Rubric Findings:** Exact P0 CSP and absence of automatic network/storage calls verified by source inspection. No unsafe HTML/code sink or prototype-pollution path found. Node checks passed for syntax, parsing, metric/imperial examples, numeric boundaries, finite outputs and pediatric threshold. Labels/ARIA and keyboard wiring inspected; browser interactions, Big 5, theme, size, sync and redesign remain UNVERIFIED.
- **Handoff Notes:** Step 3 must independently review before opening the security report, then disposition both findings. No source changes made.

### Entry #3 — Step 3 — `REVIEWER` (`BLIND_AUDIT`) — `Claude Sonnet` (`2026-12-26`)
- **Action Taken:** Read the page, build report and ledger; wrote `reports/review/bmi-calculator-lead.md` before opening the security report.
- **Fixes:** none
- **Findings:** L3-1 Med (decimal comma read as thousands), L3-2 to L3-7 Low. All Open at this row.
- **Rubric Findings:** Source read only; no shell, so syntax, browser, contrast and layout checks are UNVERIFIED. CSP text equals P0 by reading.
- **Handoff Notes:** Security S2-1 and S2-2 match L3-2 and L3-4.

### Entry #4 — Step 3 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-26`)
- **Action Taken:** Merged the security report, fixed L3-1, L3-2/S2-1, L3-3, L3-4/S2-2; accepted L3-5 to L3-7. Wrote `reports/review/bmi-calculator-fixes.md`. Edited only `src/bmi-calculator.html`.
- **Fixes:** Fix #1 to #7 (4 fixed, 3 accepted).
- **Findings:** none new.
- **Rubric Findings:** Edits verified by reading only; no syntax run. Ids, hooks, messages and limits unchanged.
- **Handoff Notes:** Gate (Step 4) should run the syntax check; QA should check contrast, 320 px layout, keyboard order and "1,75" in the cm field.

### Entry #5 — Step 5 — `TESTER` (`RE_VERIFY`) — `Antigravity (Gemini)` (`2026-12-26`)
- **Action Taken:** Ran Playwright checks on `src/bmi-calculator.html` (HTTP and `file://`) covering Big 5 inputs, worked numbers, decimal-comma fix, theme toggle, Escape reset, 320/768/1280 px layout, Design B structure, and 0-network log; checked `reports/review/batch-05-gate.txt`. Wrote `reports/review/bmi-calculator-qa.md` and drafted `reports/bmi-calculator.json`.
- **Fixes:** Confirmed Fix #1 to #7 (logged as Fix #8 to #14).
- **Findings:** none.
- **Rubric Findings:** CSP/0-Net PASS, Security PASS, Big 5 PASS, A11y/Theme PASS, Size PASS (25,781 B raw / 8,811 B gzip), Sync N/A (P0), Redesign PASS. Verdict: CLEAN.
- **Handoff Notes:** Ready for Step 8 PR review (Steps 6 and 7 n/a).

### Entry #6 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-26`)
- **Action Taken:** Round 1 recheck limited to fixed constants/parser, helper JSDoc blocks, and the replacement anchor index in `reports/review/bmi-calculator-fixes.md`. Appended the recheck to `reports/review/bmi-calculator-security.md`. Verdict: CLEAN.
- **Fixes:** none. Recheck dispositions recorded as Fix #15 through #18; source unchanged.
- **Findings:** L3-1 and L3-2/S2-1 confirmed Fixed by scoped Node assertions. L3-3 confirmed Fixed for JSDoc presence. L3-4/S2-2 Accepted: the fixes report supplies the complete, accurate replacement security-anchor index, preserving audit navigation without rewriting the historical build report.
- **Rubric Findings:** Security PASS within the recheck scope. Valid grouped/plain decimals accepted; malformed commas, nonfinite strings, non-string inputs and overlength text rejected; 40/41-character boundary verified. All 13 anchor names and exact line locations compared automatically. CSP/0-Net, Big 5, browser interactions, theme, size, sync and redesign not rerun (UNVERIFIED for this pass). Previously accepted L3-5 through L3-7 remain outside scope.
- **Handoff Notes:** No open security findings from this recheck. Next: Step 8 PR review.

### Entry #8 — Step 8 — `PR_REVIEWER` (`PR_REVIEW`) — `n/a` (owner skip; GitHub Copilot) (`2026-12-26`)
- **Action Taken:** Pull request #3 (https://github.com/HelperCove/HelperCove.com-Reference-Copy/pull/3), head commit `4f69bdc9daf5`; CI check `build-and-verify` passed. GitHub Copilot review was not run: GitHub Copilot code review is not available for this account; owner skipped the review; PR open, CI passed. Report: `reports/review/batch-05-pr.md`.
- **Fixes:** none
- **Findings:** none; Step 8 recorded `n/a` (owner skipped the Copilot review).
- **Rubric Findings:** No PR review by GitHub Copilot. The gate and QA results above are unchanged.
- **Handoff Notes for Next Step:** Step 9 FINAL_SIGNOFF (Claude Opus).

### Entry #9 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2026-12-26`)
- **Action Taken:** Read the brief, this ledger, the lead/security/qa/fixes reports, `reports/review/batch-05-gate.txt`, `reports/token-log.tsv`, `reports/review/batch-05-pr.md` and `todo/batch-05-STATUS.md`. No source read or edited.
- **Fixes:** none. Receipt `7_recheck` corrected from `n/a` to `CLEAN` to match Entry #6 and the Steps line.
- **Findings:** none new. L3-1 (Med) and L3-2/S2-1, L3-3 Fixed and rechecked (Fix #8-#10, #15-#17); L3-4/S2-2 Accepted at recheck (Fix #18); L3-5..L3-7 Accepted with reasons, agreed by QA. No open High/Med.
- **Rubric Findings:** Rows 1-7 verdicts come from Codex (Entries #2, #6) and Antigravity QA (Entry #5); neither fixed the page. Gate log is the latest run: `[OK] bmi-calculator` sha `8dc4d5720b28` matches snapshot and receipt; 59/59, GATE EXIT 0. Step 8 `n/a` matches `batch-05-pr.md` (owner skip; PR #3 open, CI passed). Token log lines present for Steps 1, 2, 3, 5, 7.
- **Handoff Notes for Next Step:** Step 10 close (runner). **PASS.**

- **Re-sign-off (T05c, Claude Sonnet 5.5, 2026-12-30):** receipt `reports/bmi-calculator.json` `sha256_dist` `4a3e1ab6275b` -> `47ad0304fae4`; reason: T12 source change (never re-signed); T23 build difference: none: old-script and new-script builds of the same source are byte-identical. Proof and evidence: `reports/review/fix-T05c.md`, fix-T12.md. No open High finding. Status comes from `scripts/build_and_stamp.py`.

- **Re-sign-off (T53 L1, Freebuff (Buffy), 2026-12-31):** receipt `reports/bmi-calculator.json` `sha256_dist` `47ad0304fae4` -> `4e419b909e4f`; reason: T53 L1 Escape guard in `src/bmi-calculator.html`; proof: `reports/review/fix-T53-L1.md`. Status comes from `scripts/build_and_stamp.py`.

- **Re-sign-off (master fix list, Claude Opus 5.6, 2026-12-31):** receipt `reports/bmi-calculator.json` `sha256_dist` `4e419b909e4f` -> `e4440fc56658`; reason: master fix list changes in `src/bmi-calculator.html`; proof: `reports/review/fix-master-2026-12-31.md`. Same model made the fixes and ran the checks; no second reviewer. Status comes from `scripts/build_and_stamp.py`.
