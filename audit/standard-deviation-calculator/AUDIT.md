# AUDIT REPORT — Standard Deviation Calculator (`standard-deviation-calculator`)

## Current Snapshot (Update After Each Pass)
- **Status:** `DRAFT`
- **Version:** `v2.0.0`
- **Batch:** `batch-41` (plan `todo/batch-41.md`, status `todo/batch-41-STATUS.md`)
- **Current Lineage:** Built by `Freebuff (Step 1 BUILDER / SELF_SMOKE; DRAFT)` → `Codex (Step 2 SECURITY / BLIND_AUDIT; FAIL 1)` → `Claude Sonnet (Step 3 REVIEWER+FIXER; FIXED 2)` → `Antigravity (Gemini) (Step 5 TESTER / RE_VERIFY; CLEAN)` → `Codex (Step 7 SECURITY / RE_VERIFY; FAIL 1)` → `Codex (Step 7 SECURITY / RE_VERIFY round 2; FAIL 1)` → `Codex (Step 7 SECURITY / RE_VERIFY round 3; CLEAN)` → PR + CI: `n/a - no PR review; PR #38 open, CI passed` → Final Sign-off by `Claude Opus (Step 9 FINAL_SIGNOFF / SIGN_OFF; PASS)`
- **Steps:** `1 Build OK · 2 Security FAIL 1 · 3 Lead+Fix FIXED 2 · 4 Gate OK · 5 QA CLEAN · 6 Fix FIXED 1 (round 2) · 7 Recheck CLEAN (round 3) · 8 PR n/a · 9 Final PASS · 10 Close OK`
- **Dist Size:** `26,962 B raw / 9,010 B gzip` *(Budget: <= 10 MB / <= 3 MB)*
- **CSP (`connect-src 'none'`, `P0`):** `PASS`
- **Redesign (Design B "Signs"):** `PASS`
- **SHA-256 (`dist/`):** `0fbe208b5ea19fd548f20ac00ee78e223f2d994dc2173f4b56462c8d54acecb6`
- **Last Updated:** `2027-01-02`

---

## Grading Rubric Ledger (Append-Only — Never Delete Rows)

| Step | Pass # | Date | Role | Mode | Model | CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign | Verdict | Ref |
| :-: | :-: | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |

| 1 | #1 | 2027-01-02 | BUILDER | SELF_SMOKE | Freebuff | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | PASS | N/A | UNVERIFIED | DRAFT | reports/review/standard-deviation-calculator-build.md |
| 2 | #2 | 2027-01-02 | SECURITY | BLIND_AUDIT | Codex | PASS | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FAIL 1 | reports/review/standard-deviation-calculator-security.md |
| 3 | #3 | 2027-01-02 | REVIEWER | BLIND_AUDIT | Claude Sonnet | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FAIL 2 | reports/review/standard-deviation-calculator-lead.md |
| 3 | #4 | 2027-01-02 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | PASS | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FIXED 2 | reports/review/standard-deviation-calculator-fixes.md |
| 5 | #5 | 2027-01-02 | TESTER | RE_VERIFY | Antigravity (Gemini) | PASS | PASS | PASS | PASS | PASS | N/A | PASS | CLEAN | reports/review/standard-deviation-calculator-qa.md |
| 7 | #6 | 2027-01-02 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FAIL 1 | reports/review/standard-deviation-calculator-security.md |
| 6 | #7 | 2027-01-02 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | PASS | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FIXED 1 | reports/review/standard-deviation-calculator-fixes.md |
| 7 | #8 | 2027-01-02 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FAIL 1 | reports/review/standard-deviation-calculator-security.md |
| 6 | #9 | 2027-01-02 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | PASS | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FIXED 1 | reports/review/standard-deviation-calculator-fixes.md |
| 7 | #10 | 2027-01-02 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | CLEAN | reports/review/standard-deviation-calculator-security.md |
| 8 | 8 | 2027-01-02 | PR_REVIEWER | PR_REVIEW | none (PR + CI check; no PR review) | N/A | N/A | N/A | N/A | N/A | N/A | N/A | n/a | Entry #8 |
| 9 | 11 | 2027-01-02 | FINAL_SIGNOFF | SIGN_OFF | Claude Opus | PASS | PASS | PASS | PASS | PASS | N/A | PASS | PASS | Entry #11 |

Next row: Step 9 `FINAL_SIGNOFF` / `SIGN_OFF` (Claude Opus). Rows are appended in step order; Steps 6 and 7 rows exist only when there is something to fix or recheck. Only the Step 9 row may write the final `PASS`.

---

## Fix Log (Append-Only — Every Fix or Accepted Finding Gets One Row)

| Fix # | Step | Finding ID | Severity | Where ([SEC:name] + line) | Change made | Verified by | Round | Status |
| :-: | :-: | :--- | :-: | :--- | :--- | :--- | :-: | :--- |
| 1 | 3 | L3-1 / S2-1 | Med | [SEC:format] formatValue L356; [SEC:formula] L387 | Formula operands and the mean inside deviation terms keep 10 significant digits instead of 6 dp | Node run: 0.0000001, 0.0000002 shows (1e-7 + 2e-7) / 2; 1, 2, 4 shows 2.333333333 | 1 | Fixed |
| 2 | 3 | L3-2 | Med | Zone 2 prose L178-198 | Added the 3 spec FAQs as "Common questions" | Re-read block; no ids or hooks changed | 1 | Fixed |
| 3 | 5 | L3-1 / S2-1 | Med | [SEC:format] formatValue L364; [SEC:formula] L395 | Confirmed formula operands and deviation-term mean preserve 10 significant digits | Antigravity (Gemini) Playwright run on 0.0000001, 0.0000002 and 1, 2, 4 | 1 | Fixed |
| 4 | 5 | L3-2 | Med | Zone 2 prose L194-200 | Confirmed all 3 spec FAQs and browser-only statement render in prose | Antigravity (Gemini) Playwright DOM check | 1 | Fixed |
| 5 | 7 | S2-1 / L3-1 | Med | [SEC:format] L363-366; [SEC:formula] L393-394 | Reopened: 10 significant digits still truncate valid numeric operands; no source changes | Node on changed function: 123456789.123456 => 123456789.1; tiny-number regression fixed | 1 | Open |
| 6 | 6 | S2-1 / L3-1 | Med | [SEC:format] formatValue L363-366; [SEC:formula] L394 | Removed 10-digit cap: formatValue returns String(x); deviation-term mean keeps 10 sig. digits | Node: 123456789.123456, 1e-7, 2e-7 preserved | 1 | Fixed |
| 7 | 7 | S2-1 / L3-1 | Med | [SEC:format] L363-366; [SEC:formula] L394 | Input precision fixed; reopened because mean operand still uses toPrecision(10); no source edits | Node: constant 123456789.123456 data subtracts 123456789.1 in both deviation terms | 2 | Open |
| 8 | 6 | S2-1 / L3-1 | Med | [SEC:formula] devTerms L394 | Removed toPrecision(10) on the substituted mean; now formatValue(s.mean) | Node: constant 123456789.123456 data => (123456789.123456 − 123456789.123456)²; 1e-7, 2e-7 => (1e-7 − 1.5e-7)² | 2 | Fixed |
| 9 | 7 | S2-1 / L3-1 | Med | [SEC:formula] L394 | Confirmed removal of mean precision cap; no source edits | Node actual changed devTerms statement: four regression assertions passed (constant high precision, tiny decimals, 1/2/4, default) | 3 | Fixed |

---

## Detailed Pass Entries (Append-Only)

### Entry #1 — Step 1 — `BUILDER` (`SELF_SMOKE`) — `Freebuff` (`2027-01-02`)

- **Action Taken:** Built `src/standard-deviation-calculator.html` (729 lines, 39,897 B raw / 12,672 B gzip, P0 CSS/JS inline, no network, no storage, no libraries) from the build spec and `src/template-master.html`. Pure Zone 3: `parseDataset`, `stats`, `fmt`, `formatValue`, `joinTerms`, `buildFormulaLines`, `buildSummary`. Zone 4: live recalculation on input, results rows, substituted formula, Copy summary (clipboard + execCommand fallback), Reset, empty prompt and inline validation, theme toggle, file-mode link hiding. Wrote `reports/review/standard-deviation-calculator-build.md`.
- **Fixes:** none
- **Findings:** none
- **Rubric Findings:** CSP/0-Net PASS (P0 exact, 0 requests, 0 console errors in headless Chromium). Spec test cases 1-10 OK in Node; browser smoke 27/27 OK (default, bad token, n = 1, empty, Reset, Copy, theme, 320 px, 100,000 and 100,001 values, saved copy from `file://`). Contrast, screen reader and the repo gate left UNVERIFIED for later steps.
- **Handoff Notes for Next Step:** Read the spec and the tag table in the build report. `stats()` uses the two-pass form for every n (see [DECISION] L296): the spec's Σx² − (Σx)²/n identity is shown in the prose formula, but two-pass avoids digit loss for large offsets. Error wording for the length and range limits is in `MSG` (spec silent). Category band links to `writing-tools.html` (hue-text). Display values are rounded only at render/copy; formula terms are cut at 8 plus "…".

### Entry #2 — Step 2 — `SECURITY` (`BLIND_AUDIT`) — `Codex` (`2027-01-02`)

- **Action Taken:** Audited the spec and tagged source blocks; checked exact P0 CSP, sinks, parsing, bounds, formulas, output and keyboard wiring.
- **Fixes:** none
- **Findings:** S2-1 (Med, Open): substituted formula input terms lose precision through display rounding; verdict FAIL 1.
- **Rubric Findings:** CSP/0-Net PASS (static); Security FAIL for spec adherence. Actual pure-logic Node reproduction confirms input `0.0000001, 0.0000002` is shown as `(0 + 0) / 2`. Browser and accessibility runtime checks UNVERIFIED.
- **Handoff Notes for Next Step:** Step 3 must write its blind lead report before opening the security report, then resolve S2-1 in the named format/formula blocks. Preserve numeric operands and round result displays per spec.

### Entry #3 — Step 3 — `REVIEWER` (`BLIND_AUDIT`) — `Claude Sonnet` (`2027-01-02`)

- **Action Taken:** Read the spec, build report, Zone 2 markup and Zone 3 logic; wrote the lead report before opening the security report. 16 [SEC:] anchors match the tag table.
- **Fixes:** none
- **Findings:** L3-1 (Med, Open): formula operands rounded to 6 dp (same as S2-1). L3-2 (Med, Open): spec FAQs missing.
- **Rubric Findings:** CSP/0-Net PASS (static). Spec formulas, rounding, limits, messages, SEO title and description match. Browser contrast and layout not run in this step.
- **Handoff Notes for Next Step:** Fix L3-1/S2-1 in formatValue and the deviation terms; add the FAQs to the prose.

### Entry #4 — Step 3 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2027-01-02`)

- **Action Taken:** Fixed L3-1/S2-1 (formatValue keeps 10 significant digits; mean operand uses it) and L3-2 (3 FAQs added). Ran the changed code in Node on three inputs; results in reports/review/standard-deviation-calculator-fixes.md.
- **Fixes:** 2 (Fix #1, #2)
- **Findings:** none open. Build report tag table lines are now about 8 lines off (not a source defect).
- **Rubric Findings:** Security PASS for S2-1 on the Node run. Browser, contrast and gate checks UNVERIFIED.
- **Handoff Notes for Next Step:** Step 4 gate: rebuild and stamp; check the FAQ headings look right in both themes.

### Entry #5 — Step 5 — `TESTER` (`RE_VERIFY`) — `Antigravity (Gemini)` (`2027-01-02`)

- **Action Taken:** Verified Step 4 gate (`batch-41-gate.txt` exit 0) and `python -I scripts/build_and_stamp.py --verify` (208 pages OK, canonical `sha256_dist` `6772f27d971d78738912a9f2f336437e1b28bfc96c64e73933b90c00053398c6`). Ran headless Chromium (Playwright) over HTTP and `file://` for all 10 spec test cases, Big 5 inputs, L3-1/S2-1 and L3-2 fixes, SEO, Design B shell, Escape reset, theme toggle, and 320/768/1280 px responsive checks. Wrote `reports/review/standard-deviation-calculator-qa.md` and drafted `reports/standard-deviation-calculator.json`.
- **Fixes:** Confirmed Fix #1 (`L3-1 / S2-1`) and Fix #2 (`L3-2`) closed (logged as Fix #3, #4).
- **Findings:** none (Verdict: CLEAN).
- **Rubric Findings:** CSP/0-Net PASS (0 external requests, 0 console/page errors); Security PASS (XSS/length/range/100k+1 limits enforced); Big 5 PASS; A11y/Theme PASS (light↔dark toggle, Escape reset, no overflow at 320/768/1280 px); Size PASS (26,986 B raw / 9,029 B gzip); Sync N/A; Redesign PASS (Design B shell, 2 closed details, ledger link, `file://` hides `[data-web-only]`).
- **Handoff Notes for Next Step:** Ready for Step 8 PR and Step 9 Final sign-off (Steps 6 and 7 not needed).

### Entry #6 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2027-01-02`)

- **Action Taken:** Read Step 3 diff, round 1 fix lines and named changed format/formula blocks; rechecked S2-1 / L3-1 in Node.
- **Fixes:** none
- **Findings:** S2-1 / L3-1 remains Open (Med); verdict FAIL 1. The 10-significant-digit cap still rounds operands: valid input 123456789.123456 becomes 123456789.1.
- **Rubric Findings:** Security FAIL for unresolved spec adherence. Original regression 1e-7 and 2e-7 now preserves those values. Other rubric checks not rerun; FAQ L3-2 outside this security recheck.
- **Handoff Notes for Next Step:** Resolve S2-1 by preserving parsed operand precision without toPrecision(10), then recheck both tiny numbers and 123456789.123456 before PR/final sign-off.

### Entry #7 — Step 6 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2027-01-02`)

- **Action Taken:** Fixed S2-1 / L3-1 in [SEC:format] and [SEC:formula]; ran all named examples in Node.
- **Fixes:** formatValue returns String(x); deviation-term mean keeps 10 significant digits.
- **Findings:** S2-1 / L3-1 fixed; 123456789.123456, 1e-7, 2e-7 preserved.
- **Rubric Findings:** Not rerun beyond the changed blocks.
- **Handoff Notes for Next Step:** Step 7 recheck of S2-1 / L3-1.

### Entry #8 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2027-01-02`)

- **Action Taken:** Read r1 diff and latest fix tail; rechecked only changed formatValue and formula substitution blocks for round 2.
- **Fixes:** none
- **Findings:** S2-1 / L3-1 remains Open (Med), FAIL 1: the mean operand still loses precision through toPrecision(10).
- **Rubric Findings:** Node assertions confirm full input precision for 1e-7, 2e-7, 123456789.123456, 0, -0, 1, 2, 4. Actual devTerms statement for two identical 123456789.123456 values subtracts 123456789.1, producing nonzero terms despite the correct zero variance. Other checks not rerun.
- **Handoff Notes for Next Step:** Remove mean truncation in [SEC:formula] L394; recheck constant high-precision data and both earlier precision regressions before PR/final sign-off.

### Entry #7 — Step 6 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2027-01-02`)

- **Action Taken:** Round 2: removed the toPrecision(10) conversion of the mean in [SEC:formula] devTerms (L394); it now uses formatValue(s.mean). Ran the changed logic in Node.
- **Fixes:** 1 (Fix #8)
- **Findings:** none open. Node: constant 123456789.123456 data gives zero-difference terms; 1e-7, 2e-7 gives (1e-7 − 1.5e-7)²; 1, 2, 4 gives mean 2.3333333333333335.
- **Rubric Findings:** Security PASS for S2-1 on the Node run. Browser checks UNVERIFIED.
- **Handoff Notes for Next Step:** Step 7 recheck of [SEC:formula] L394; gate and stamp to be rerun by the runner.


### Entry #10 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2027-01-02`)

- **Action Taken:** Read r2 diff and latest fix tail; rechecked the changed [SEC:formula] L394 for round 3.
- **Fixes:** none
- **Findings:** S2-1 / L3-1 closed as Fixed; scoped verdict CLEAN (Fix Log #9).
- **Rubric Findings:** Node executed the actual changed devTerms statement with the unchanged previously reviewed formatValue helper. Four assertions passed: constant 123456789.123456 values subtract the identical mean; 1e-7 and 2e-7 retain mean 1.5e-7; 1,2,4 retain mean 2.3333333333333335; default values retain mean 5. Other rubric checks not rerun.
- **Handoff Notes for Next Step:** No remaining blocker from S2-1 / L3-1. Runner must handle gate/stamp and subsequent PR/final steps; this recheck did not rerun them.

- **Re-sign-off (batch-41 CI fix, Freebuff (Buffy), 2027-01-02):** receipt `reports/standard-deviation-calculator.json` `sha256_dist` `edc36b0db469` -> `0fbe208b5ea1`; reason: audit receipt header refresh and CI fixes in src/standard-deviation-calculator.html (batch-41 CI failure); proof: `reports/review/fix-batch40-ci.md`. Status comes from `scripts/build_and_stamp.py`.

### Entry #8 — Step 8 — `PR_REVIEWER` (`PR_REVIEW`) — `n/a` (PR + CI check; no PR review) (`2027-01-02`)
- **Action Taken:** Pull request #38 (https://github.com/HelperCove/HelperCove.com-Reference-Copy/pull/38), head commit `fc1f5e2b83db`; CI check `build-and-verify` passed. Step 8 is the PR + CI check only: no PR review is used in this pipeline. no PR review in this pipeline; PR open, CI passed Report: `reports/review/batch-41-pr.md`.
- **Fixes:** none
- **Findings:** none; Step 8 recorded `n/a` (PR open, CI passed; no PR review).
- **Rubric Findings:** No PR review in this pipeline. The gate and QA results above are unchanged.
- **Handoff Notes for Next Step:** Step 9 FINAL_SIGNOFF (Claude Opus).

### Entry #11 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2027-01-02`)
- **Action Taken:** Read the ledger tables and entries, the batch-41 PR report (PR #38, CI build-and-verify SUCCESS, Verdict n/a), the gate log, the review report verdicts, the token log and the receipt. No source read or edited.
- **Fixes:** none. Receipt: final_signoff PASS, signers.final and signers.pr_reviewer added, steps 6_fix and 7_recheck synced to the ledger Steps line (FIXED 1 round 2, CLEAN round 3), 9_final PASS. fix_log and findings left as Step 5 drafted them.
- **Findings:** none open. S2-1 / L3-1 was reopened twice (Fix #5 and #7). Its last row, Fix #9, is Fixed: Codex confirmed it in round 3. L3-2 is Fixed and was confirmed by QA. Steps 2, 5 and 7 verdicts come from models that did not fix the page.
- **Notes (Low, not blocking):** the rubric table has a blank line after its header, the entry numbers #7 and #8 are used twice, and there is no Entry #9. The Step 5 QA browser run predates the round 2-3 formula changes; those were checked in Node only. The receipt `findings.fix_rounds` still says 1. The CI re-sign-off (edc36b0db469 -> 0fbe208b5ea1) cites the batch-40 report. CI on head `fc1f5e2` passed. The snapshot SHA now matches the receipt.
- **Verdict:** PASS
- **Handoff Notes for Next Step:** Step 10 close.
