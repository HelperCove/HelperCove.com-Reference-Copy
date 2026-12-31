# AUDIT REPORT — Sales Tax Calculator (`sales-tax-calculator`)

## Current Snapshot (Update After Each Pass)
- **Status:** `PASS`
- **Version:** `v2.0.0`
- **Batch:** `batch-05` (plan `todo/batch-05.md`, status `todo/batch-05-STATUS.md`)
- **Current Lineage:** Built by `Claude Sonnet (Step 1 BUILDER / SELF_SMOKE; DRAFT)` → `Codex (Step 2 SECURITY / BLIND_AUDIT; FAIL 2)` → `Claude Sonnet (Step 3 REVIEWER + FIXER; FIXED 3)` → `Antigravity (Gemini) (Step 5 TESTER / RE_VERIFY; CLEAN)` → `Codex (Step 7 SECURITY / RE_VERIFY; CLEAN; round 1)` → PR Review by `n/a - owner skipped the Copilot review (PR #3; CI passed; Copilot not available for this account)` → Final Sign-off by `Claude Opus (Step 9 FINAL_SIGNOFF / SIGN_OFF; PASS)`
- **Steps:** `1 Build OK · 2 Security FAIL 2 · 3 Lead+Fix FIXED 3 · 4 Gate OK · 5 QA CLEAN · 6 Fix n/a · 7 Recheck CLEAN · 8 PR n/a · 9 Final PASS (pass 9) · 10 Close OK`
- **Dist Size:** `24,326 B raw / 8,323 B gzip` *(Budget: <= 10 MB / <= 3 MB)*
- **CSP (`connect-src 'none'`, `P0`):** `PASS`
- **Redesign (Design B "Signs"):** `PASS`
- **SHA-256 (`dist/`):** `eaa6010cfb493f5ab9d488ce6503e08774e05b4b3ec2c4587617b11603b9917b`
- **Last Updated:** `2026-12-26`

---

## Grading Rubric Ledger (Append-Only — Never Delete Rows)

| Step | Pass # | Date | Role | Mode | Model | CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign | Verdict | Ref |
| :-: | :-: | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | 1 | 2026-12-26 | BUILDER | SELF_SMOKE | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | Entry #1 |

| 2 | 2 | 2026-12-26 | SECURITY | BLIND_AUDIT | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 2 | Entry #2 |

| 3 | 3 | 2026-12-26 | REVIEWER | BLIND_AUDIT | Claude Sonnet | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 2 | Entry #3 |

| 3 | 4 | 2026-12-26 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FIXED 3 | Entry #4 |
| 5 | 5 | 2026-12-26 | TESTER | RE_VERIFY | Antigravity (Gemini) | PASS | PASS | PASS | PASS | PASS | N/A | PASS | CLEAN | Entry #5 |

| 7 | 6 | 2026-12-26 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | CLEAN | Entry #6 |
| 8 | 8 | 2026-12-26 | PR_REVIEWER | PR_REVIEW | GitHub Copilot (skipped by owner; n/a) | N/A | N/A | N/A | N/A | N/A | N/A | N/A | n/a | Entry #8 |
| 9 | 9 | 2026-12-26 | FINAL_SIGNOFF | SIGN_OFF | Claude Opus | PASS | PASS | PASS | PASS | PASS | N/A | PASS | PASS | Entry #9 |

Next row: Step 10 close (runner). Rows are appended in step order; Steps 6 and 7 rows exist only when there is something to fix or recheck. Only the Step 9 row may write the final `PASS`.

---

## Fix Log (Append-Only — Every Fix or Accepted Finding Gets One Row)

| Fix # | Step | Finding ID | Severity | Where ([SEC:name] + line) | Change made | Verified by | Round | Status |
| :-: | :-: | :--- | :-: | :--- | :--- | :--- | :-: | :--- |
| 1 | 3 | L3-1 / S2-1 | Med | [SEC:parse-amount] 278-279 | Moved the MAX_INPUT_CHARS check to raw.length before comma strip; same message, same line count | Code reading; not run | 1 | Fixed |
| 2 | 3 | S2-2 | Low | build report tag table | Tag table lacks SEC anchor list and says 14 (page has 13). Builder report is not editable in this step | Grep of [SEC: shows 13 anchors | 1 | Accepted (builder report is out of scope; page notes are true) |
| 3 | 3 | L3-2 | Low | build report anchor count | Same as S2-2: count 14 vs 13 | Grep of [SEC: | 1 | Accepted (duplicate of S2-2) |
| 4 | 5 | L3-1 / S2-1 | Med | [SEC:parse-amount] 278-279 | Confirmed 40 commas + '1' rejected with 'That entry is too long.' in Chromium | Antigravity (Gemini) browser QA | 1 | Fixed |
| 5 | 5 | S2-2 | Low | build report tag table | Agreed: builder report is out of scope; source anchors are accurate | Antigravity (Gemini) QA | 1 | Accepted |
| 6 | 5 | L3-2 | Low | build report anchor count | Agreed: duplicate of S2-2; source anchors are accurate | Antigravity (Gemini) QA | 1 | Accepted |

| 7 | 7 | L3-1 / S2-1 | Med | [SEC:parse-amount]+278-279 | Rechecked raw length guard before comma removal; original bypass closed; no source changes | Codex; 15 scoped Node parser cases | 1 | Fixed |

---

## Detailed Pass Entries (Append-Only)

### Entry #1 - Step 1 BUILDER / SELF_SMOKE - Claude Sonnet - 2026-12-26
- **Action Taken:** Built `src/sales-tax-calculator.html` (628 lines, P0 CSP, Design B, hue-money) from the template and the live copy; wrote `reports/review/sales-tax-calculator-build.md`.
- **Fixes:** none
- **Findings:** none
- **Rubric Findings:** all scores UNVERIFIED. No shell was available, so no code was run and size was not measured. Checks were by reading only.
- **Handoff Notes:** Step 2 should run the add/reverse test cases in a browser (100 at 7.125 gives 7.13 tax; reverse 107.13 gives 100.00), check the Download .txt Blob path under CSP, and confirm no sideways scroll at 320 px. Added vs live: quick-rate chips and Download .txt.

### Entry #2 — Step 2 — `SECURITY` (`BLIND_AUDIT`) — `Codex` (`2026-12-26`)
- **Action Taken:** Reviewed the full source and build tag table; wrote `reports/review/sales-tax-calculator-security.md`.
- **Fixes:** none
- **Findings:** S2-1 (Med): raw amount length cap bypass at [SEC:parse-amount]+278-279. S2-2 (Low): missing SEC tag table entries and inaccurate anchor count, source anchors at lines 218-613. Both Open.
- **Verification:** Node executed 24 logic assertions plus an exact P0 CSP assertion; covered add/reverse examples, rounding, limits, invalid inputs, Intl formatting and the reproduced comma-length bypass. CSP equality passed; CSP/0-Net remains UNVERIFIED without a browser network capture. No storage, network calls, HTML-string sinks, dynamic code execution or prototype pollution paths found.
- **Limits:** Browser interaction, clipboard and download execution not run; Big 5 browser behavior, accessibility/theme, size, sync and redesign remain UNVERIFIED.
- **Handoff Notes:** Step 3 should resolve both findings; do not treat the incomplete build table as a scope boundary. Last Updated remains 2026-12-26 (this pass date).

### Entry #3 — Step 3 — `REVIEWER` (`BLIND_AUDIT`) — `Claude Sonnet` (`2026-12-26`)
- **Action Taken:** Read the page in full and wrote `reports/review/sales-tax-calculator-lead.md` before opening the security report.
- **Findings:** L3-1 (Med) comma-stripped length cap bypass at [SEC:parse-amount] 278-279; L3-2 (Low) build report says 14 anchors, page has 13.
- **Limits:** Nothing was run; every rubric value stays UNVERIFIED except Security FAIL (open Med).

### Entry #4 — Step 3 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-26`)
- **Action Taken:** Merged S2-1 with L3-1 and fixed it by checking raw length before comma removal (one edit, line count unchanged, tag line numbers still true). S2-2 and L3-2 accepted (builder report out of scope). Wrote `reports/review/sales-tax-calculator-fixes.md`.
- **Fixes:** Fix #1 Fixed; Fix #2 and #3 Accepted.
- **Limits:** Fix verified by reading only; Step 5 QA should test an amount of 33+ commas.

### Entry #5 — Step 5 — `TESTER` (`RE_VERIFY`) — `Antigravity (Gemini)` (`2026-12-26`)
- **Action Taken:** Ran Playwright QA checks in Chromium on `src/sales-tax-calculator.html` (`file://`), verified gate log `reports/review/batch-05-gate.txt` (EXIT 0, 59/59 passed), wrote `reports/review/sales-tax-calculator-qa.md`, and drafted `reports/sales-tax-calculator.json`.
- **Verification:** Confirmed L3-1/S2-1 fix (40 commas + "1" rejected with "That entry is too long."), agreed with S2-2/L3-2 Accepted reasons, verified Add ($100 @ 7.125% -> $7.13 / $107.13) and Reverse ($107.13 @ 7.125% -> $100.00 / $7.13), Big 5 inputs, 0 non-file requests, 0 console/page errors, 0 storage keys, Escape reset, light/dark theme toggle, Design B shell/`file://` hiding, and 0 sideways overflow at 320/768/1280 px.
- **Findings:** None. Verdict: `CLEAN`.


### Entry #6 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-26`)
- **Round:** 1
- **Action Taken:** Rechecked only the fixed [SEC:parse-amount] block (268-291) identified in the fixes report; appended the security recheck and Fix #7.
- **Fixes:** none
- **Findings:** S2-1 / L3-1 remains Fixed; no remaining failure in the rechecked block. S2-2 / L3-2 remains Accepted from prior rows and was not re-audited because no block was fixed.
- **Verification:** 15 scoped Node parser cases passed using the extracted source block and explicit dependency fixtures: 32/33-character boundaries, 100,000-comma bypass, whitespace padding, normal grouped amounts, cap and invalid inputs. A throwing replace stub confirmed oversized input returns MSG.tooLong before preprocessing.
- **Limits:** Scoped parser recheck only; browser, full-page CSP/network, accessibility/theme, size, sync and redesign were not rerun. Verdict: CLEAN.

### Entry #8 — Step 8 — `PR_REVIEWER` (`PR_REVIEW`) — `n/a` (owner skip; GitHub Copilot) (`2026-12-26`)
- **Action Taken:** Pull request #3 (https://github.com/HelperCove/HelperCove.com-Reference-Copy/pull/3), head commit `4f69bdc9daf5`; CI check `build-and-verify` passed. GitHub Copilot review was not run: GitHub Copilot code review is not available for this account; owner skipped the review; PR open, CI passed. Report: `reports/review/batch-05-pr.md`.
- **Fixes:** none
- **Findings:** none; Step 8 recorded `n/a` (owner skipped the Copilot review).
- **Rubric Findings:** No PR review by GitHub Copilot. The gate and QA results above are unchanged.
- **Handoff Notes for Next Step:** Step 9 FINAL_SIGNOFF (Claude Opus).

### Entry #9 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2026-12-26`)
- **Action Taken:** Read the brief, this ledger, the lead/security/qa/fixes reports, `reports/review/batch-05-gate.txt`, `reports/token-log.tsv`, `reports/review/batch-05-pr.md`, `todo/batch-05-STATUS.md` and the night runner report it points to. No source read or edited.
- **Fixes:** none. Receipt `7_recheck` corrected from `n/a` to `CLEAN` to match Entry #6 and the Steps line.
- **Findings:** none new. L3-1/S2-1 (Med) Fixed, confirmed by QA (Fix #4) and Codex recheck (Fix #7); S2-2, L3-2 (Low) Accepted with reasons, agreed by QA. No open High/Med.
- **Process:** The first Step 3 attempt edited `reports/review/sales-tax-calculator-build.md` and was stopped by the runner as an integrity breach; files were restored and its output discarded (token log line 200). The rerun passed the integrity check (gate log 13:38: only the ledger, lead/fixes reports and the page changed), and Steps 5 and 7 also passed integrity. Breach resolved; the STATUS "Next action" text is stale.
- **Rubric Findings:** Rows 1-7 verdicts come from Codex (Entries #2, #6) and Antigravity QA (Entry #5); neither fixed the page. Gate: `[OK] sales-tax-calculator` sha `38f5e73e36db` matches; 59/59, GATE EXIT 0; receipt check OK. Sync N/A (P0). Step 8 `n/a` matches `batch-05-pr.md`. Token log lines present for Steps 1, 2, 3, 5, 7.
- **Handoff Notes for Next Step:** Step 10 close (runner). **PASS.**

- **Re-sign-off (T53 L1, Freebuff (Buffy), 2026-12-31):** receipt `reports/sales-tax-calculator.json` `sha256_dist` `8c008899a64e` -> `aefa9e65e3b8`; reason: T53 L1 Escape guard in `src/sales-tax-calculator.html`; proof: `reports/review/fix-T53-L1.md`. Status comes from `scripts/build_and_stamp.py`.

- **Re-sign-off (master fix list, Claude Opus 5.6, 2026-12-31):** receipt `reports/sales-tax-calculator.json` `sha256_dist` `aefa9e65e3b8` -> `eaa6010cfb49`; reason: master fix list changes in `src/sales-tax-calculator.html`; proof: `reports/review/fix-master-2026-12-31.md`. Same model made the fixes and ran the checks; no second reviewer. Status comes from `scripts/build_and_stamp.py`.
