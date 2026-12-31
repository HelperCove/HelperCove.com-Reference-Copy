# AUDIT REPORT — Mortgage Calculator (`mortgage-calculator`)

## Current Snapshot (Update After Each Pass)
- **Status:** `PASS`
- **Version:** `v2.0.0`
- **Batch:** `batch-04` (plan `todo/batch-04.md`, status `todo/batch-04-STATUS.md`)
- **Current Lineage:** Built by `Claude Sonnet (Step 1 BUILDER / SELF_SMOKE; DRAFT)` → `Codex (Step 2 SECURITY / BLIND_AUDIT; FAIL 3)` → `Claude Sonnet (Step 3 REVIEWER+FIXER; FIXED 3)` → `Antigravity (Gemini) (Step 5 TESTER / RE_VERIFY; CLEAN)` → `Codex (Step 7 SECURITY / RE_VERIFY; CLEAN)` → PR Review by `n/a - owner skipped the Copilot review (PR #3; CI passed; Copilot not available for this account)` → Final Sign-off by `Claude Opus (Step 9 FINAL_SIGNOFF / SIGN_OFF; PASS)`
- **Steps:** `1 Build OK · 2 Security FAIL 3 · 3 Lead+Fix FIXED 3 · 4 Gate OK · 5 QA CLEAN · 6 Fix n/a · 7 Recheck CLEAN · 8 PR n/a · 9 Final PASS (pass 9) · 10 Close OK`
- **Dist Size:** `32,571 B raw / 10,464 B gzip` *(Budget: <= 10 MB / <= 3 MB)*
- **CSP (`connect-src 'none'`, `P0`):** `PASS`
- **Redesign (Design B "Signs"):** `PASS`
- **SHA-256 (`dist/`):** `fbba6e47f9f14442653e17411c88eb2f112b96ef487d07f047e9f27424ae2ddf`
- **Last Updated:** `2026-12-26`

---

## Grading Rubric Ledger (Append-Only — Never Delete Rows)

| Step | Pass # | Date | Role | Mode | Model | CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign | Verdict | Ref |
| :-: | :-: | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | 1 | 2026-12-26 | BUILDER | SELF_SMOKE | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | Entry #1 |

| 2 | 2 | 2026-12-26 | SECURITY | BLIND_AUDIT | Codex | PASS | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 3 | Entry #2 |

| 3 | 3 | 2026-12-26 | REVIEWER | BLIND_AUDIT | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 3 | Entry #3 |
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
| 1 | 3 | S2-1 / L3-1 | Med | [SEC:compute] monthlyPayment | pow-1 via expm1/log1p; finite fallback P/n | Code reading only | 1 | Fixed |
| 2 | 3 | S2-3 / L3-2 | Med | [SEC:compute] amortize | last month pays remaining balance | Code reading only | 1 | Fixed |
| 3 | 3 | S2-2 / L3-3 | Med | [SEC:compute] calculate, [SEC:render] render | total includes extra; sub-line shows extra | Code reading only | 1 | Fixed |
| 4 | 3 | L3-4 | Low | [SEC:parse-inputs] validateInputs | none; unused warnings array is harmless | Code reading only | 1 | Accepted |
| 5 | 5 | S2-1 / L3-1 | Med | [SEC:compute] monthlyPayment | Confirmed closed: rate 0.00000000000001 -> $888.89 P&I, 30y, $0.00 balance | Antigravity (Gemini) Playwright | 1 | Fixed |
| 6 | 5 | S2-3 / L3-2 | Med | [SEC:compute] amortize | Confirmed closed: $10bn/20%/30%/50y ends with $0.00 balance | Antigravity (Gemini) Playwright | 1 | Fixed |
| 7 | 5 | S2-2 / L3-3 | Med | [SEC:compute] calculate, [SEC:render] render | Confirmed closed: $500 extra + $180 escrow -> $2,702.62 total with extra in sub-line | Antigravity (Gemini) Playwright | 1 | Fixed |
| 8 | 5 | L3-4 | Low | [SEC:parse-inputs] validateInputs | Confirmed accepted: unused warnings array is harmless | Antigravity (Gemini) QA review | 1 | Accepted |
| 9 | 7 | S2-1 / L3-1 | Med | [SEC:compute]+420-425 | Rechecked stable tiny-rate formula: finite $888.89 P&I, 360 months | Codex Node assertions | 1 | Fixed |
| 10 | 7 | S2-2 / L3-3 | Med | [SEC:compute]+494; [SEC:render]+642-643 | Rechecked $500 extra + $180 escrow: $2,702.62 total and extra in breakdown | Codex Node assertions and DOM stubs | 1 | Fixed |
| 11 | 7 | S2-3 / L3-2 | Med | [SEC:compute]+442-450 | Rechecked cap case: 600 months, zero final balance; summed payments reconcile within $0.001 | Codex Node assertions | 1 | Fixed |

---

## Detailed Pass Entries (Append-Only)

### Entry #1 - Step 1 BUILDER / SELF_SMOKE (Claude Sonnet, 2026-12-26)
- **Action Taken:** Built `src/mortgage-calculator.html` (P0, Design B, hue-money, 4 zones, 14 [SEC:] anchors) by porting the live tool's validation, amortization, extra-payment savings, yearly schedule, copy and reset. Wrote `reports/review/mortgage-calculator-build.md`.
- **Fixes:** none
- **Findings:** none
- **Rubric Findings:** all scores UNVERIFIED. No shell was available, so nothing was executed (no node check, no browser, no Big 5, no viewport or contrast check).
- **Handoff Notes:** Step 2 should check [SEC:parse-inputs] (NUMBER_PATTERN, caps), [SEC:render] (textContent only), [SEC:copy] (clipboard fallback). Sanity case: 400000, 20% down, 6.5%, 30 y gives P&I about $2,022.62. Blank price/rate shows a prompt instead of an error by design. FAQ, JSON-LD and ads dropped on purpose.

### Entry #2 — Step 2 — `SECURITY` (`BLIND_AUDIT`) — `Codex` (`2026-12-26`)
- **Action Taken:** Read the brief facts/rules, full source, and build tag table; independently enumerated all 14 SEC anchors. Wrote `reports/review/mortgage-calculator-security.md`.
- **Fixes:** none
- **Findings:** S2-1 (Med): tiny positive rate yields Infinity and false one-month payoff. S2-2 (Med): total monthly outlay excludes extra payment. S2-3 (Med): cap case reports payoff with $2.08 residual balance. All Open; verdict FAIL 3.
- **Verification:** Node syntax compilation and isolated pure-logic checks for standard, zero-rate, extra, tiny-rate, cap and malformed-input cases. Exact P0 CSP and absence of executable network/storage/unsafe DOM sinks verified by source inspection. Labels/keyboard/clipboard inspected statically; browser, Big 5, layout and theme behavior UNVERIFIED.
- **Handoff Notes:** Step 3 reviews independently before opening the security findings, then resolves confirmed findings. No source changes made. Last Updated: 2026-12-26.

### Entry #3 — Step 3 — `REVIEWER` (`BLIND_AUDIT`) — `Claude Sonnet` (`2026-12-26`)
- **Action Taken:** Read Zone 3 and Zone 4 JS before opening the security report. Wrote `reports/review/mortgage-calculator-lead.md`. All 14 [SEC:] anchors match the tag table.
- **Fixes:** none
- **Findings:** L3-1 (Med) tiny-rate Infinity; L3-2 (Med) residual balance at term end; L3-3 (Low, raised to Med by S2-2) total omits extra; L3-4 (Low) unused warnings. Same three Med issues as S2-1..S2-3.
- **Rubric Findings:** Zone 1-2 markup/CSS not read; Design B, contrast, viewports UNVERIFIED. Nothing was executed.
- **Handoff Notes:** Fixer pass follows.

### Entry #4 — Step 3 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-26`)
- **Action Taken:** Merged S2-1..S2-3 with L3-1..L3-4. Edited only `src/mortgage-calculator.html` in monthlyPayment, amortize, calculate and render. Appended `reports/review/mortgage-calculator-fixes.md`.
- **Fixes:** Fix #1-#3 Fixed; Fix #4 Accepted.
- **Findings:** none new.
- **Rubric Findings:** verified by reading only; no node check or browser run. All scores stay UNVERIFIED.
- **Handoff Notes:** Gate/QA should rerun: 400000/20%/6.5%/30y gives P&I $2,022.62; rate 0.00000000000001 gives finite payment; $10bn/30%/50y ends with zero balance; extra 500 total = P&I + escrow + 500.

### Entry #5 — Step 5 — `TESTER` (`RE_VERIFY`) — `Antigravity (Gemini)` (`2026-12-26`)
- **Action Taken:** Executed Playwright QA checks against `src/mortgage-calculator.html` (`file://`) and reviewed `reports/review/batch-04-gate.txt` (54/54 passed, GATE EXIT 0). Wrote `reports/review/mortgage-calculator-qa.md` and drafted `reports/mortgage-calculator.json`.
- **Fixes:** Confirmed Fix #1-#3 closed (S2-1/L3-1 tiny rate -> $888.89 P&I, 30y, $0.00 balance; S2-3/L3-2 $10bn/20%/30%/50y -> $0.00 balance; S2-2/L3-3 $500 extra + $180 escrow -> $2,702.62 total with extra in sub-line). Confirmed Fix #4 (L3-4) Accepted.
- **Findings:** none new.
- **Rubric Findings:** CSP/0-Net PASS (0 external requests, 0 storage, gate verified), Security PASS, Big 5 PASS (empty, malformed, overflow, zero-rate, down >= price), A11y/Theme PASS (light/dark toggle, Escape reset, aria-invalid), Size PASS (32,562 B raw / 10,453 B gzip), Sync N/A (P0), Redesign PASS (`hue-money`, `.keep`, 2 closed footer `<details>`, `[data-web-only]` hidden on `file://`, 0 overflow at 320/768/1280 px). Verdict: CLEAN.
- **Handoff Notes:** Ready for Step 8 PR Review and Step 9 Final Sign-off.

### Entry #6 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-26`)
- **Action Taken:** Round 1; read the fix report and rechecked only fixed security blocks [SEC:compute] and [SEC:render].
- **Fixes:** none
- **Findings:** S2-1/L3-1, S2-2/L3-3, S2-3/L3-2 confirmed Fixed; new current-status Fix Log rows #9-#11. Verdict CLEAN for this scoped recheck.
- **Verification:** Executed extracted current source blocks in Node with assertions: standard, tiny and zero rate, $500 extra with $180 escrow, maximum-price/rate/term, and no-loan cases. All finite; applicable schedules finish at zero; summed yearly payments match reported totals within $0.001. Extra-payment render asserted with minimal DOM stubs. Browser, clipboard, CSP/network and unrelated blocks not rerun.
- **Handoff Notes:** Proceed to Step 8 PR Review. Source unchanged.

### Entry #8 — Step 8 — `PR_REVIEWER` (`PR_REVIEW`) — `n/a` (owner skip; GitHub Copilot) (`2026-12-26`)
- **Action Taken:** Pull request #3 (https://github.com/HelperCove/HelperCove.com-Reference-Copy/pull/3), head commit `ab0d2674a252`; CI check `build-and-verify` passed. GitHub Copilot review was not run: GitHub Copilot code review is not available for this account; owner skipped the review; PR open, CI passed. Report: `reports/review/batch-04-pr.md`.
- **Fixes:** none
- **Findings:** none; Step 8 recorded `n/a` (owner skipped the Copilot review).
- **Rubric Findings:** No PR review by GitHub Copilot. The gate and QA results above are unchanged.
- **Handoff Notes for Next Step:** Step 9 FINAL_SIGNOFF (Claude Opus).

### Entry #9 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2026-12-26`)
- **Action Taken:** Read the brief, this ledger, the lead/security/qa/fixes reports, `reports/review/batch-04-gate.txt`, `reports/token-log.tsv`, `reports/review/batch-04-pr.md` and `todo/batch-04-STATUS.md`. No source read or edited.
- **Fixes:** none. Receipt synced: Fix Log #9-#11 added, `7_recheck` set to CLEAN.
- **Findings:** none new. S2-1..S2-3 / L3-1..L3-3 (Med) Fixed and rechecked by Step 5 Playwright and Step 7 Codex; L3-4 (Low) Accepted with reason. No open High/Med.
- **Rubric Findings:** All columns PASS from Entry #5 (Antigravity QA) and Entry #6 (Codex recheck); neither fixed the page. Sync N/A (P0). Gate `[OK] mortgage-calculator`, sha `bb872d79da85` matches, GATE EXIT 0. Step 8 `n/a` matches `batch-04-pr.md` (owner skip; PR #3 open, CI passed). Token log lines present for Steps 1, 2, 3, 5, 7.
- **Handoff Notes for Next Step:** Step 10 close (runner). PASS.

- **Re-sign-off (T05c, Claude Sonnet 5.5, 2026-12-30):** receipt `reports/mortgage-calculator.json` `sha256_dist` `5793394e717e` -> `954c68b408d6`; reason: T19 source change; T23 build difference: none: old-script and new-script builds of the same source are byte-identical. Proof and evidence: `reports/review/fix-T05c.md`, fix-T19.md. No open High finding. Status comes from `scripts/build_and_stamp.py`.

- **Re-sign-off (T53 L1, Freebuff (Buffy), 2026-12-31):** receipt `reports/mortgage-calculator.json` `sha256_dist` `954c68b408d6` -> `52fb1975c4f3`; reason: T53 L1 Escape guard in `src/mortgage-calculator.html`; proof: `reports/review/fix-T53-L1.md`. Status comes from `scripts/build_and_stamp.py`.

- **Re-sign-off (master fix list, Claude Opus 5.6, 2026-12-31):** receipt `reports/mortgage-calculator.json` `sha256_dist` `52fb1975c4f3` -> `fbba6e47f9f1`; reason: master fix list changes in `src/mortgage-calculator.html`; proof: `reports/review/fix-master-2026-12-31.md`. Same model made the fixes and ran the checks; no second reviewer. Status comes from `scripts/build_and_stamp.py`.
