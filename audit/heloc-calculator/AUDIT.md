# AUDIT REPORT — HELOC Calculator (`heloc-calculator`)

## Current Snapshot (Update After Each Pass)
- **Status:** `PASS`
- **Version:** `v2.0.0`
- **Batch:** `batch-07` (plan `todo/batch-07.md`, status `todo/batch-07-STATUS.md`)
- **Current Lineage:** Built by `Freebuff (Step 1 BUILDER / SELF_SMOKE)` → `Codex (Step 2 SECURITY / BLIND_AUDIT; FAIL 2)` → `Claude Sonnet (Step 3 REVIEWER+FIXER; FIXED 1)` → `Antigravity (Gemini) (Step 5 TESTER / RE_VERIFY; CLEAN)` → `Codex (Step 7 SECURITY / RE_VERIFY; CLEAN; round 1)` → PR Review by `n/a - owner skipped the Copilot review (PR #3; CI passed; Copilot not available for this account)` → Final Sign-off by `Claude Opus (Step 9 FINAL_SIGNOFF / SIGN_OFF; PASS)`
- **Steps:** `1 Build OK · 2 Security FAIL 2 · 3 Lead+Fix FIXED 1 · 4 Gate OK · 5 QA CLEAN · 6 Fix n/a · 7 Recheck CLEAN · 8 PR n/a · 9 Final PASS (pass 9) · 10 Close OK`
- **Dist Size:** `54,792 B raw / 15,326 B gzip` *(Budget: <= 10 MB / <= 3 MB)*
- **CSP (`connect-src 'none'`, `P0`):** `PASS`
- **Redesign (Design B "Signs"):** `PASS`
- **SHA-256 (`dist/`):** `bc7bb69ab03c8203830b3e2c6316115593cf8f659cc07c23aadc6241124248fe`
- **Last Updated:** `2026-12-26` (Step 9)

---

## Grading Rubric Ledger (Append-Only — Never Delete Rows)

| Step | Pass # | Date | Role | Mode | Model | CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign | Verdict | Ref |
| :-: | :-: | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | 1 | 2026-12-26 | BUILDER | SELF_SMOKE | Freebuff | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | Entry #1 |

| 2 | 2 | 2026-12-26 | SECURITY | BLIND_AUDIT | Codex | PASS | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 2 | Entry #2 |
| 3 | 3 | 2026-12-26 | REVIEWER | BLIND_AUDIT | Claude Sonnet | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 1 | Entry #3 |
| 3 | 4 | 2026-12-26 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FIXED 1 | Entry #4 |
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
| 1 | 3 | L3-1 / S2-1 | Med | [SEC:compute-loan] line 522 `pmt` | Used log1p/expm1 with finite fallback so tiny APR no longer gives Infinity / $0.00 | Read of formula only; no run | 1 | Fixed |
| 2 | 3 | S2-2 | Low | [SEC:render-hero] 1140, [SEC:render-table] 1172, [SEC:theme] 1509 | No change: fixed labels outside MSG, no user input involved | Reasoned | 1 | Accepted |
| 3 | 3 | L3-2 | Low | [SEC:describe] line 853 | No change: drawYears + 1 is correct for whole-year draws | Reasoned | 1 | Accepted |
| 4 | 5 | L3-1 / S2-1 | Med | [SEC:compute-loan] line 522 `pmt` | Re-verified in Playwright: APR 0.00000000000001 gives $333.33 (loan) and $500.00 (HELOC), no Infinity/NaN | Playwright browser run | 1 | Fixed |
| 5 | 5 | S2-2 | Low | [SEC:render-hero] 1140, [SEC:render-table] 1172, [SEC:theme] 1509 | Confirmed accepted: fixed copy outside MSG, no user input involved | QA review | 1 | Accepted |
| 6 | 5 | L3-2 | Low | [SEC:describe] line 853 | Confirmed accepted: drawYears + 1 is correct for whole-year draws | QA review | 1 | Accepted |
| 7 | 7 | L3-1 / S2-1 | Med | [SEC:compute-loan]+522–568 | Rechecked log1p/expm1 payment fix; no code changes | Node VM: original tiny-APR reproduction, defaults, zero cases and 90-case finite/conservation sweep | 1 | Fixed |

---

## Detailed Pass Entries (Append-Only)


### Entry #1 — Step 1 — `BUILDER` (`SELF_SMOKE`) — `Freebuff` (`2026-12-26`)
- **Action Taken:** Built `src/heloc-calculator.html` from the live Home Equity Loan vs. HELOC tool and the v2 template; wrote `reports/review/heloc-calculator-build.md` with the tag table. Ported all eight inputs, the hero comparison, payment-shift callout, side-by-side table and copy summary; added a Download .txt button.
- **Fixes:** none.
- **Findings:** none.
- **Rubric Findings:** All rubric columns UNVERIFIED (no gate or browser run in this step). Self-smoke on a temp copy: Node logic tests and a stub-DOM run of the controls passed with 0 failures.
- **Handoff Notes for Next Step:** Step 2 SECURITY (Codex, blind audit). Live defaults kept: loan $582.08/mo and $44,775.16 total interest; HELOC $437.50 draw, $784.62 repayment, $86,654.57 total interest; jump +$347.12 (79.3%). Page size 84,426 B raw / 22,291 B gzip.

### Entry #2 — Step 2 — `SECURITY` (`BLIND_AUDIT`) — `Codex` (`2026-12-26`)
- **Action Taken:** Audited the page, brief facts/rules and build tag table; wrote `reports/review/heloc-calculator-security.md`. Inspected all 22 SEC anchors, CSP, API/DOM sinks, parsing, bounds, formulas, formatting, labels and keyboard event wiring, copy and download paths.
- **Fixes:** none.
- **Findings:** S2-1 (Med): tiny accepted positive APR yields Infinity, masked as $0.00; S2-2 (Low): runtime wording outside MSG. Verdict: FAIL 2.
- **Rubric Findings:** CSP/0-Net PASS by static inspection; Security FAIL. Other rubric columns UNVERIFIED. Node VM reproduced the tiny-APR failure and checked defaults, zero APR and malformed/oversize rejection; no browser or full gate run.
- **Handoff Notes for Next Step:** Step 3 Lead+Fix: perform the blind lead review before reading the security report, then resolve S2-1 and disposition S2-2. Source unchanged in Step 2.

### Entry #3 — Step 3 — `REVIEWER` (`BLIND_AUDIT`) — `Claude Sonnet` (`2026-12-26`)
- **Action Taken:** Read Zone 3 (constants to summary) and the build report before the security report; wrote `reports/review/heloc-calculator-lead.md`.
- **Fixes:** none in this role.
- **Findings:** L3-1 (Med): tiny APR makes `pmt` return Infinity, shown as $0.00. L3-2 (Low): accepted note.
- **Rubric Findings:** Security FAIL (L3-1). Zone 4 DOM blocks and Design B were not browser-checked; other columns UNVERIFIED.
- **Handoff Notes for Next Step:** FIXER merges with S2-1 (same defect) and S2-2.

### Entry #4 — Step 3 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-26`)
- **Action Taken:** Read the security report after the lead report. Fixed `pmt` in `src/heloc-calculator.html`; appended `reports/review/heloc-calculator-fixes.md`.
- **Fixes:** Fix #1 (L3-1 / S2-1). Accepted: S2-2, L3-2.
- **Findings:** none new.
- **Rubric Findings:** Fix checked by reading only; no Node, browser or gate run. All rubric columns UNVERIFIED.
- **Handoff Notes for Next Step:** Step 4 gate: rerun the tiny-APR check (APR 0.00000000000001, $60,000, 15 yr should give about $333.33) and confirm the worked defaults ($582.08, $784.62) are unchanged.

### Entry #5 — Step 5 — `TESTER` (`RE_VERIFY`) — `Antigravity (Gemini)` (`2026-12-26`)
- **Action Taken:** Ran Playwright checks on `src/heloc-calculator.html` via `file://` (Big 5 inputs, request log, theme/keyboard at 320/768/1280, Design B check, worked numbers, tiny-APR fix re-verify); reviewed `reports/review/batch-07-gate.txt` (69/69 passed). Wrote `reports/review/heloc-calculator-qa.md` and drafted `reports/heloc-calculator.json`.
- **Fixes:** Confirmed Fix #1 (`L3-1 / S2-1`) closed and accepted dispositions for `S2-2` and `L3-2` (Fix Log rows 4-6).
- **Findings:** none.
- **Rubric Findings:** CSP/0-Net PASS, Security PASS, Big 5 PASS, A11y/Theme PASS, Size PASS, Sync N/A, Redesign PASS. Verdict: CLEAN.
- **Handoff Notes for Next Step:** Step 8 PR review (Steps 6-7 skipped). Draft receipt `reports/heloc-calculator.json` ready with `final_signoff: PENDING`.

### Entry #6 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-26`)
- **Action Taken:** Round 1 recheck of the fixed [SEC:compute-loan] block only, per `reports/review/heloc-calculator-fixes.md`; appended recheck evidence to the security report and Fix Log row #7.
- **Fixes:** none.
- **Findings:** S2-1 / L3-1 remains Fixed. S2-2 remains Accepted per existing disposition, outside the fixed-block scope. No new findings; verdict CLEAN for this recheck.
- **Rubric Findings:** Security PASS for the fixed block only; other columns UNVERIFIED in this pass. Node VM with standard monthly-rate/finite helpers passed the original tiny-APR reproduction, default payment rounding, zero cases and 90-case finite totals/payoff/conservation sweep. No browser or full gate run.
- **Handoff Notes for Next Step:** Step 8 PR review. Tiny-APR payment is about $333.33 for the default loan and $500.00 for 120-month repayment; existing historical entries and accepted findings are preserved.

### Entry #8 — Step 8 — `PR_REVIEWER` (`PR_REVIEW`) — `n/a` (owner skip; GitHub Copilot) (`2026-12-26`)
- **Action Taken:** Pull request #3 (https://github.com/HelperCove/HelperCove.com-Reference-Copy/pull/3), head commit `81e286d09f0b`; CI check `build-and-verify` passed. GitHub Copilot review was not run: GitHub Copilot code review is not available for this account; owner skipped the review; PR open, CI passed. Report: `reports/review/batch-07-pr.md`.
- **Fixes:** none
- **Findings:** none; Step 8 recorded `n/a` (owner skipped the Copilot review).
- **Rubric Findings:** No PR review by GitHub Copilot. The gate and QA results above are unchanged.
- **Handoff Notes for Next Step:** Step 9 FINAL_SIGNOFF (Claude Opus).

### Entry #9 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2026-12-26`)
- **Action Taken:** Read the brief, this ledger, the lead/security/qa/fixes reports, `reports/review/batch-07-gate.txt`, `reports/token-log.tsv`, `reports/review/batch-07-pr.md`, `todo/batch-07-STATUS.md` and `manifests/tools.json`. No source read or edited.
- **Fixes:** none. Receipt: `7_recheck` set to `CLEAN` to match the Steps line (Entry #6); Fix Log row 7 copied into `fix_log`; `final_signoff`, `signers.pr_reviewer`, `signers.final` and `9_final` set.
- **Findings:** none new. S2-1/L3-1 (Med) Fixed (rows 4, 7: QA Playwright $333.33 / $500.00; Codex Node sweep). S2-2 and L3-2 (Low) Accepted with reasons, and QA agreed. No open High/Med.
- **Rubric Findings:** Rows 1-7 verdicts come from Codex (Entries #2, #6) and Antigravity QA (Entry #5). Neither fixed the page. Gate log is the latest run: `[OK] heloc-calculator` sha `aada42f08d70` (54,783 B), 69/69, GATE EXIT 0. That sha matches the snapshot, the receipt and `manifests/tools.json`. All columns PASS; Sync N/A (P0). Step 8 `n/a` matches `batch-07-pr.md` (owner skip; PR #3 open, CI passed). Token log lines present for Steps 1, 2, 3, 5, 7 r1.
- **Handoff Notes for Next Step:** Step 10 close (runner). **PASS.**

- **Re-sign-off (master fix list, Claude Opus 5.6, 2026-12-31):** receipt `reports/heloc-calculator.json` `sha256_dist` `936c1855de4d` -> `bc7bb69ab03c`; reason: master fix list changes in `src/heloc-calculator.html`; proof: `reports/review/fix-master-2026-12-31.md`. Same model made the fixes and ran the checks; no second reviewer. Status comes from `scripts/build_and_stamp.py`.
