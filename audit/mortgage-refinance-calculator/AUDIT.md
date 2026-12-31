# AUDIT REPORT — Mortgage Refinance Calculator (`mortgage-refinance-calculator`)

## Current Snapshot (Update After Each Pass)
- **Status:** `PASS`
- **Version:** `v2.0.0`
- **Batch:** `batch-07` (plan `todo/batch-07.md`, status `todo/batch-07-STATUS.md`)
- **Current Lineage:** Built by `Freebuff (Step 1 BUILDER / SELF_SMOKE; DRAFT)` → `Codex (Step 2 SECURITY / BLIND_AUDIT; FAIL 2)` → `Claude Sonnet (Step 3 REVIEWER / BLIND_AUDIT; FAIL 2)` → `Claude Sonnet (Step 3 FIXER / DEPENDENT_REVIEW; FIXED 2)` → `Antigravity (Gemini) (Step 5 TESTER / RE_VERIFY; CLEAN)` → `Codex (Step 7 SECURITY / RE_VERIFY; CLEAN; round 1)` → PR Review by `n/a - owner skipped the Copilot review (PR #3; CI passed; Copilot not available for this account)` → Final Sign-off by `Claude Opus (Step 9 FINAL_SIGNOFF / SIGN_OFF; PASS)`
- **Steps:** `1 Build OK · 2 Security FAIL 2 · 3 Lead+Fix FIXED 2 · 4 Gate OK · 5 QA CLEAN · 6 Fix n/a · 7 Recheck CLEAN · 8 PR n/a · 9 Final PASS (pass 9) · 10 Close OK`
- **Dist Size:** `60,941 B raw / 17,064 B gzip` *(Budget: <= 10 MB / <= 3 MB)*
- **CSP (`connect-src 'none'`, `P0`):** `PASS`
- **Redesign (Design B "Signs"):** `PASS`
- **SHA-256 (`dist/`):** `83f989058bf4c0c15f06c473027e76a136836120f510c41420202a435f8b32d9`
- **Last Updated:** `2026-12-26` (Step 9)

---

## Grading Rubric Ledger (Append-Only — Never Delete Rows)

| Step | Pass # | Date | Role | Mode | Model | CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign | Verdict | Ref |
| :-: | :-: | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | 1 | 2026-12-26 | BUILDER | SELF_SMOKE | Freebuff | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | Entry #1 |

| 2 | 2 | 2026-12-26 | SECURITY | BLIND_AUDIT | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 2 | Entry #2 |

| 3 | 3 | 2026-12-26 | REVIEWER | BLIND_AUDIT | Claude Sonnet | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 2 | Entry #3 |

| 3 | 4 | 2026-12-26 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FIXED 2 | Entry #4 |
| 5 | 5 | 2026-12-26 | TESTER | RE_VERIFY | Antigravity (Gemini) | PASS | PASS | PASS | PASS | PASS | N/A | PASS | CLEAN | Entry #5 |

| 7 | 6 | 2026-12-26 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | CLEAN | Entry #6 |
| 8 | 8 | 2026-12-26 | PR_REVIEWER | PR_REVIEW | GitHub Copilot (skipped by owner; n/a) | N/A | N/A | N/A | N/A | N/A | N/A | N/A | n/a | Entry #8 |
| 9 | 9 | 2026-12-26 | FINAL_SIGNOFF | SIGN_OFF | Claude Opus | PASS | PASS | PASS | PASS | PASS | N/A | PASS | PASS | Entry #9 |

Next row: Step 9 `FINAL_SIGNOFF` / `SIGN_OFF` (Claude Opus). Rows are appended in step order; Steps 6 and 7 rows exist only when there is something to fix or recheck. Only the Step 9 row may write the final `PASS`.
Update (Entry #9): Step 9 PASS; next row: Step 10 close (runner).

---

## Fix Log (Append-Only — Every Fix or Accepted Finding Gets One Row)

| Fix # | Step | Finding ID | Severity | Where ([SEC:name] + line) | Change made | Verified by | Round | Status |
| :-: | :-: | :--- | :-: | :--- | :--- | :--- | :-: | :--- |
| 1 | 3 | L3-1 / S2-1 | Med | [SEC:payment] 779 | Stable expm1/log1p payment formula with principal/months fallback; tiny rates no longer give Infinity | Code read; Node run unavailable (UNVERIFIED by execution) | 1 | Fixed |
| 2 | 3 | L3-2 / S2-2 | Med | [SEC:analyze] 868 | No code change; prose now says net subtracts closing costs once even when rolled (cautious estimate); zero-upfront change would make rolled break-even month 1 and break live parity | Reasoned against prose and live engine | 1 | Accepted |
| 3 | 3 | L3-3 | Low | Zone 2 markup 181, 313 | `sr-only` changed to `sr` so the form h2 and table caption are hidden | Class `sr` exists in CSS 65 | 1 | Fixed |
| 4 | 3 | L3-4 | Low | [SEC:controller], [SEC:clipboard], [SEC:web-only] | JSDoc added to six small callbacks | Code read | 1 | Fixed |
| 5 | 3 | L3-5 | Low | markup 254, 281 | Radio error not linked, banner live region chatty; matches live tool | n/a | 1 | Accepted |
| 6 | 3 | L3-6 | Low | [SEC:export] 1702 | Blob URL revoked at once is the stated [SECURITY] decision; Chromium only | Build report self-check | 1 | Accepted |
| 7 | 5 | L3-1 / S2-1 | Med | [SEC:payment] 779 | Confirmed expm1/log1p payment formula in browser; tiny rate 0.000000000000001 yields finite $905.27 | Antigravity (Gemini) Step 5 Playwright | 1 | Fixed |
| 8 | 5 | L3-2 / S2-2 | Med | [SEC:analyze] 868 | Agreed with acceptance: cautious net definition matches live tool and is disclosed in prose | Antigravity (Gemini) Step 5 QA | 1 | Accepted |
| 9 | 5 | L3-3 | Low | Zone 2 markup 181, 313 | Confirmed sr-only removed and .sr hides form h2 and table caption (1x1 px) | Antigravity (Gemini) Step 5 Playwright | 1 | Fixed |
| 10 | 5 | L3-4 | Low | [SEC:controller], [SEC:clipboard], [SEC:web-only] | Confirmed JSDoc headers on all 6 callbacks (clearOne, showOne, copiedOk, copiedFail, hideOne, dropLink) | Antigravity (Gemini) Step 5 QA | 1 | Fixed |
| 11 | 5 | L3-5 | Low | markup 254, 281 | Agreed with acceptance: matches live behavior with no data loss | Antigravity (Gemini) Step 5 QA | 1 | Accepted |
| 12 | 5 | L3-6 | Low | [SEC:export] 1702 | Agreed with acceptance: stated [SECURITY] decision to revoke Blob URL immediately | Antigravity (Gemini) Step 5 QA | 1 | Accepted |

| 13 | 7 | L3-1 / S2-1 | Med | [SEC:payment] 769-787 | Reverified stable log1p/expm1 formula and finite fallback; original tiny-rate reproduction now finite | Codex local Node VM: 168 boundary combinations plus default, tiny/zero-rate and invalid-argument assertions | 1 | Fixed |

---

## Detailed Pass Entries (Append-Only)

### Entry #1 — Step 1 — `BUILDER` (`SELF_SMOKE`) — `Freebuff` (`2026-12-26`)
- **Action Taken:** Built `src/mortgage-refinance-calculator.html` (v2, P0, single file) from the live MortgageRefinanceCalculator feature set: all 8 inputs, current/new P&I payments, monthly difference chip, break-even month with sub-label and note, net savings at planned stay, 3/5/10-year plus planned-stay savings table, loan summary, rate/term/break-even notices, banner tones, dated defaults (2026-12-16), reset and live update. Added v2 Copy results and Download summary (.txt, fixed name), 4-zone layout with JSDoc on all 56 functions and 20 [SEC:] anchors. Wrote `reports/review/mortgage-refinance-calculator-build.md` with the tag table (line numbers).
- **Fixes:** none.
- **Findings:** none.
- **Rubric Findings:** Engine parity against the live `assets/calc.js`: 0 differences on defaults, 27 edge cases and 300 random valid inputs. Headless Chromium on a temp copy: default result matches (break-even 14 months, net $23,575 over 7 years), rolled costs update the result, invalid input shows the field error, Reset and Escape restore defaults, Copy and Download work, theme toggles, 0 network requests, 0 console errors, no sideways scroll at 320/768/1280 px and with extreme inputs at 320 px. CSP/0-Net, Big 5, A11y/Theme, Size, Sync and Redesign were checked on the temp copy only, so the rubric columns stay UNVERIFIED until the router gate (Step 4) runs.
- **Handoff Notes for Next Step:** Step 2 `SECURITY` / `BLIND_AUDIT` (Codex) on `src/mortgage-refinance-calculator.html`; read scope is the tag table in `reports/review/mortgage-refinance-calculator-build.md`.

### Entry #2 — Step 2 — `SECURITY` (`BLIND_AUDIT`) — `Codex` (`2026-12-26`)
- **Action Taken:** Audited the source and build tag inventory for P0 CSP, network/storage/API and DOM sinks, parsing/limits, prototype pollution, numeric formulas/rounding, labels/ARIA/keyboard wiring, and fixed plain-text copy/download paths. All 20 anchors match the inventory.
- **Fixes:** none.
- **Findings:** S2-1 (Med): tiny accepted positive rates produce Infinity payments which format as $0.00; S2-2 (Med): rolled costs are financed and also deducted as upfront cash, understating cash savings and delaying cash break-even. Verdict: FAIL 2. See `reports/review/mortgage-refinance-calculator-security.md` for line references and fixes.
- **Rubric Findings:** Local Node VM reproduced both issues and checked defaults and malformed/overlong rejection. Static inspection found the stated exact P0 CSP and no automatic network/storage, HTML injection or dynamic evaluation paths. Browser checks and router gate were not run; remaining rubric columns stay UNVERIFIED.
- **Handoff Notes for Next Step:** Step 3 reviewer writes independent lead findings before reading the security report, then resolves S2-1 and S2-2 in the dependent fix review. Source unchanged.

### Entry #3 — Step 3 — `REVIEWER` (`BLIND_AUDIT`) — `Claude Sonnet` (`2026-12-26`)
- **Action Taken:** Read the full page and build report, wrote `reports/review/mortgage-refinance-calculator-lead.md` before opening the security report. Tag table and all 20 anchors match.
- **Fixes:** none in this entry.
- **Findings:** L3-1 (Med) tiny rate gives Infinity payment; L3-2 (Med) rolled costs counted twice in net (judgement); L3-3 (Low) `sr-only` class undefined; L3-4 (Low) six callbacks without JSDoc; L3-5, L3-6 (Low). Verdict: FAIL 2.
- **Rubric Findings:** Static read only: P0 CSP line matches, no storage/network/innerHTML/eval. Browser checks (contrast, scroll, themes, file://) not run; stay UNVERIFIED.
- **Handoff Notes for Next Step:** Fixer merges with S2-1 and S2-2 and applies the smallest safe edits.

### Entry #4 — Step 3 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-26`)
- **Action Taken:** Merged S2-1 with L3-1 and S2-2 with L3-2. Edited only `src/mortgage-refinance-calculator.html`: stable payment formula, `sr` class fix, six JSDoc headers, one prose sentence on rolled net. Details in `reports/review/mortgage-refinance-calculator-fixes.md`.
- **Fixes:** Fix Log rows 1, 3, 4 Fixed; rows 2, 5, 6 Accepted with reasons.
- **Findings:** none new. S2-2 was not applied as the security report proposed; reason in Fix Log row 2.
- **Rubric Findings:** Bash was unavailable, so the new payment formula was checked by reading only (same math as before), not run. Rubric columns stay UNVERIFIED until Step 4 gate and Step 5 QA. Build report line numbers have shifted.
- **Handoff Notes for Next Step:** Step 4 gate, then Step 5 QA: run the payment formula for default and tiny-rate inputs, check the hidden h2/caption in a browser, and decide whether Accepted S2-2 stands.

### Entry #5 — Step 5 — `TESTER` (`RE_VERIFY`) — `Antigravity (Gemini)` (`2026-12-26`)
- **Action Taken:** Ran Step 5 QA in headless Chromium (`file://`) for Big 5 inputs, worked numbers (defaults, rolled mode, tiny rate `0.000000000000001`), request/storage log, theme/keyboard (`#themeBtn`, `Escape`, `ArrowRight` on `costMode` radios), 320/768/1280 px + 320 px extreme viewports, and Design B ("Signs"). Verified all Step 3 fixes and accepted findings, wrote `reports/review/mortgage-refinance-calculator-qa.md`, and drafted `reports/mortgage-refinance-calculator.json`.
- **Fixes:** Confirmed Fix Log rows 7–12 (L3-1/S2-1, L3-3, L3-4 Fixed; L3-2/S2-2, L3-5, L3-6 Accepted).
- **Findings:** none.
- **Rubric Findings:** CSP/0-Net PASS (exact P0 CSP, 0 network requests, 0 storage, gate EXIT 0); Security PASS (tiny rate yields `$905.27`, no Infinity/NaN/$0.00); Big 5 PASS; A11y/Theme PASS; Size PASS (60,932 B raw / 17,055 B gzip); Sync N/A (P0); Redesign PASS (0 overflow at 320/768/1280 px and 320 px extreme, `.sr` 1x1 px, 2 closed details, `[data-web-only]` hidden on `file://`). Verdict: CLEAN.
- **Handoff Notes for Next Step:** Ready for Step 8 PR review (Steps 6–7 n/a). Open question from Step 3 for Step 9 remains whether to switch rolled-cost net to balance-based in a later version.

### Entry #6 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-26`)
- **Action Taken:** Round 1; read the fixes report and rechecked only the fixed security block, `[SEC:payment]` lines 769-787. Executed that isolated source function in a local Node VM.
- **Fixes:** none.
- **Findings:** S2-1 / L3-1 remains Fixed (Fix Log row 13). S2-2 / L3-2 was Accepted rather than fixed and was not rechecked; its existing Accepted status remains unchanged. No new findings in the scoped block. Verdict: CLEAN.
- **Rubric Findings:** All assertions passed: 168 combinations spanning principal $0.01-$101M, rates 0%-30% including 1e-60 and 1e-15, and terms 1-600 months; default payment matches the previous formula within 1e-8; zero-rate limit and invalid arguments checked. Original tiny-rate reproduction with source defaults ($320,000 / 324 months) yields $987.65, finite, rather than Infinity/$0.00. This differs from the Step 5 entry's $905.27, whose input combination was not established in this scoped check. No browser, CSP/network, other blocks, or gate checks rerun.
- **Handoff Notes for Next Step:** Step 8 PR review; CLEAN applies only to this fixed-block security recheck. Source and other pages unchanged.

### Entry #8 — Step 8 — `PR_REVIEWER` (`PR_REVIEW`) — `n/a` (owner skip; GitHub Copilot) (`2026-12-26`)
- **Action Taken:** Pull request #3 (https://github.com/HelperCove/HelperCove.com-Reference-Copy/pull/3), head commit `81e286d09f0b`; CI check `build-and-verify` passed. GitHub Copilot review was not run: GitHub Copilot code review is not available for this account; owner skipped the review; PR open, CI passed. Report: `reports/review/batch-07-pr.md`.
- **Fixes:** none
- **Findings:** none; Step 8 recorded `n/a` (owner skipped the Copilot review).
- **Rubric Findings:** No PR review by GitHub Copilot. The gate and QA results above are unchanged.
- **Handoff Notes for Next Step:** Step 9 FINAL_SIGNOFF (Claude Opus).

### Entry #9 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2026-12-26`)
- **Action Taken:** Read the brief, this ledger, the lead/security/qa/fixes reports, `reports/review/batch-07-gate.txt`, `reports/token-log.tsv`, `reports/review/batch-07-pr.md`, `todo/batch-07-STATUS.md`, `reports/review/nightly-2026-12-26.md` and `manifests/tools.json`. No source read or edited.
- **Fixes:** none. Receipt: `7_recheck` set to `CLEAN` to match the Steps line (Entry #6); Fix Log row 13 copied into `fix_log`; `final_signoff`, `signers.pr_reviewer`, `signers.final`, `9_final` set; `improve_list` added.
- **Findings:** none new. The Step 3 integrity breach in the nightly report was rolled back and the step re-ran cleanly (token log lines 239-240); the STATUS "Next action" note is stale. S2-1/L3-1 (Med) Fixed (rows 7, 13). S2-2/L3-2 (Med) Accepted: costs are subtracted once as a cautious estimate that matches the live tool, and the prose now says so. QA agreed. I agree for v2. A balance-based net for rolled costs is logged as `[IMPROVE]`. L3-3, L3-4 Fixed; L3-5, L3-6 Low Accepted with reasons. No open High/Med. The tiny-rate payment is $905.27 (QA) vs $987.65 (Codex, default $320,000 / 324 months). The two runs used different inputs, and both are finite, so this does not block.
- **Rubric Findings:** Rows 1-7 verdicts come from Codex (Entries #2, #6) and Antigravity QA (Entry #5). Neither fixed the page. Gate log is the latest run: `[OK] mortgage-refinance-calculator` sha `50cc36656284` (60,932 B), 69/69, GATE EXIT 0. That sha matches the snapshot, the receipt and `manifests/tools.json`. All columns PASS; Sync N/A (P0). Step 8 `n/a` matches `batch-07-pr.md` (owner skip; PR #3 open, CI passed). Token log lines present for Steps 1, 2, 3, 5, 7 r1.
- **Handoff Notes for Next Step:** Step 10 close (runner). **PASS.**

- **Re-sign-off (T53 L1, Freebuff (Buffy), 2026-12-31):** receipt `reports/mortgage-refinance-calculator.json` `sha256_dist` `c93c1dff8261` -> `8f0710c01d29`; reason: T53 L1 Escape guard in `src/mortgage-refinance-calculator.html`; proof: `reports/review/fix-T53-L1.md`. Status comes from `scripts/build_and_stamp.py`.

- **Re-sign-off (master fix list, Claude Opus 5.6, 2026-12-31):** receipt `reports/mortgage-refinance-calculator.json` `sha256_dist` `8f0710c01d29` -> `83f989058bf4`; reason: master fix list changes in `src/mortgage-refinance-calculator.html`; proof: `reports/review/fix-master-2026-12-31.md`. Same model made the fixes and ran the checks; no second reviewer. Status comes from `scripts/build_and_stamp.py`.
