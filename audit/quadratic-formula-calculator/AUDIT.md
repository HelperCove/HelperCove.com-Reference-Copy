# AUDIT REPORT — Quadratic Formula Calculator (`quadratic-formula-calculator`)

## Current Snapshot (Update After Each Pass)
- **Status:** `DRAFT`
- **Version:** `v2.0.0`
- **Batch:** `batch-41` (plan `todo/batch-41.md`, status `todo/batch-41-STATUS.md`)
- **Current Lineage:** Built by `Freebuff (Step 1 BUILDER / SELF_SMOKE; DRAFT)` → `Codex (Step 2 SECURITY / BLIND_AUDIT; FAIL 3)` → `Claude Sonnet (Step 3 REVIEWER / BLIND_AUDIT; FAIL 1)` → `Claude Sonnet (Step 3 FIXER / DEPENDENT_REVIEW; FIXED 3)` → `Antigravity (Gemini) (Step 5 TESTER / RE_VERIFY; CLEAN)` → `Codex (Step 7 SECURITY / RE_VERIFY; FAIL 2)` → `Codex (Step 7 SECURITY / RE_VERIFY round 2; FAIL 1)` → `Claude Sonnet (Step 6 FIXER / DEPENDENT_REVIEW round 2; FIXED 1)` → `Codex (Step 7 SECURITY / RE_VERIFY round 3; CLEAN)` → PR + CI: `n/a - no PR review; PR #38 open, CI passed` → Final Sign-off by `Claude Opus (Step 9 FINAL_SIGNOFF / SIGN_OFF; PASS)`
- **Steps:** `1 Build OK · 2 Security FAIL 3 · 3 Lead+Fix FIXED 3 · 4 Gate OK · 5 QA CLEAN · 6 Fix FIXED 3 · 7 Recheck CLEAN · 8 PR n/a · 9 Final PASS · 10 Close OK`
- **Dist Size:** `31,194 B raw / 10,214 B gzip` *(Budget: <= 10 MB / <= 3 MB)*
- **CSP (`connect-src 'none'`, `P0`):** `PASS`
- **Redesign (Design B "Signs"):** `PASS`
- **SHA-256 (`dist/`):** `fcd36106725d4da8bf4fa0940611e51fb3c8b2484df51b46c255180bf8357feb`
- **Last Updated:** `2027-01-02`

---

## Grading Rubric Ledger (Append-Only — Never Delete Rows)

| Step | Pass # | Date | Role | Mode | Model | CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign | Verdict | Ref |
| :-: | :-: | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | 1 | 2027-01-02 | BUILDER | SELF_SMOKE | Freebuff | PASS | UNVERIFIED | PASS | PASS | PASS | N/A | PASS | DRAFT | reports/review/quadratic-formula-calculator-build.md |
| 2 | 2 | 2027-01-02 | SECURITY | BLIND_AUDIT | Codex | PASS | FAIL | FAIL | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FAIL 3 | reports/review/quadratic-formula-calculator-security.md |
| 3 | 3 | 2027-01-02 | REVIEWER | BLIND_AUDIT | Claude Sonnet | PASS | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FAIL 1 | reports/review/quadratic-formula-calculator-lead.md |
| 3 | 4 | 2027-01-02 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | PASS | PASS | PASS | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FIXED 3 | reports/review/quadratic-formula-calculator-fixes.md |
| 5 | 5 | 2027-01-02 | TESTER | RE_VERIFY | Antigravity (Gemini) | PASS | PASS | PASS | PASS | PASS | N/A | PASS | CLEAN | reports/review/quadratic-formula-calculator-qa.md |
| 7 | 6 | 2027-01-02 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | FAIL | FAIL | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FAIL 2 | reports/review/quadratic-formula-calculator-security.md |
| 6 | 7 | 2027-01-02 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | PASS | PASS | PASS | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FIXED 2 | reports/review/quadratic-formula-calculator-fixes.md |
| 7 | 8 | 2027-01-02 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | FAIL | FAIL | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | FAIL 1 | reports/review/quadratic-formula-calculator-security.md |
| 7 | 9 | 2027-01-02 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | PASS | PASS | UNVERIFIED | UNVERIFIED | N/A | UNVERIFIED | CLEAN | reports/review/quadratic-formula-calculator-security.md |
| 8 | 10 | 2027-01-02 | PR_REVIEWER | PR_REVIEW | none (PR + CI check; no PR review) | N/A | N/A | N/A | N/A | N/A | N/A | N/A | n/a | Entry #10 |
| 9 | 11 | 2027-01-02 | FINAL_SIGNOFF | SIGN_OFF | Claude Opus | PASS | PASS | PASS | PASS | PASS | N/A | PASS | PASS | Entry #11 |

Next row: Step 9 `FINAL_SIGNOFF` / `SIGN_OFF` (Claude Opus). Rows are appended in step order; Steps 6 and 7 rows exist only when there is something to fix or recheck. Only the Step 9 row may write the final `PASS`.

---

## Fix Log (Append-Only — Every Fix or Accepted Finding Gets One Row)

| Fix # | Step | Finding ID | Severity | Where ([SEC:name] + line) | Change made | Verified by | Round | Status |
| :-: | :-: | :--- | :-: | :--- | :--- | :--- | :-: | :--- |
| 1 | 3 | S2-1 | Med | [SEC:roots] + [SEC:solve-inputs] | Added `resultTooLarge` + `MSG.errResult`; non-finite or over 1e20 results give "Result is too large to show" | Node: (1e-320,1,1) gives the error; self-test 52/52 | 1 | Fixed |
| 2 | 3 | S2-2 | Med | [SEC:format-number] | Same guard keeps values under 1e20 so toFixed never gives exponent text | Node: (1e-21,-1e9,0) gives the error; (1e9,1e9,1e9) D shown in plain digits | 1 | Fixed |
| 3 | 3 | S2-3 / L3-1 | Med | [SEC:equation] | New `formatCoefficient` (12 dp) used by `formatEquation` | Node: (0.00001,1,1) gives `0.00001x² + x + 1 = 0` | 1 | Fixed |
| 4 | 3 | L3-2 | Low | [SEC:parse-input] | None; Number() accepts 0x/0b/0o inside the limits, harmless | Read | 1 | Accepted |
| 5 | 3 | L3-3 | Low | [SEC:format-roots] | None; existing [DECISION], tiny negative D only | Read | 1 | Accepted |
| 6 | 7 | S2-1 | Med | [SEC:roots]+424-427; [SEC:solve-inputs]+511 | Rechecked non-finite result protection | Node: (1e-320,1,1) blocked | 1 | Fixed |
| 7 | 7 | S2-2 | Med | [SEC:solve-inputs]+511 | Rechecked exponent corruption protection | Node: (1e-21,-1e9,0) blocked; large-coefficient control displays correctly | 1 | Fixed |
| 8 | 7 | S2-3 / L3-1 | Med | [SEC:equation]+343-348 | Residual coefficient precision loss | Node: 1.234567e-7 displays as 0.000000123457 | 1 | Open |
| 9 | 7 | S7-1 | Med | [SEC:constants]+267; [SEC:solve-inputs]+511 | New output cap rejects spec-valid finite results | Node: (1e-12,-1e9,0) rejected | 1 | Open |
| 10 | 6 | S2-3 / L3-1 | Med | [SEC:equation] | `formatCoefficient` now uses new `plainDigits` (shortest round-trip digits, exponent expanded); no 12 dp limit | Node: (1.234567e-7,1,1) gives `0.0000001234567x² + x + 1 = 0`; (0.00001,1,1) and (0.00001,0.00001,0) unchanged | 2 | Fixed |
| 11 | 6 | S7-1 | Med | [SEC:format-number] + [SEC:solve-inputs] | Removed 1e20 cap (non-finite check kept); `formatNumber` prints values >= 1e21 as plain digits via `plainDigits` | Node: (1e-12,-1e9,0) roots 0 and 1000000000000000100000; (1e-21,-1e9,0) shows plain digits; (1e-320,1,1) still blocked; self-test 52/52 | 2 | Fixed |
| 12 | 7 | S2-3 / L3-1 | Med | [SEC:equation]+354-357 | Rechecked full coefficient precision and original examples | Node: 1.234567e-7 preserved as 0.0000001234567 | 2 | Fixed |
| 13 | 7 | S7-1 | Med | [SEC:format-number]+317; [SEC:solve-inputs]+519 | Cap removed but rounding still overflows on large finite results | Node: (1e-305,1,0) rejected despite all raw results finite; roundTo(1e305) = Infinity | 2 | Open |
| 14 | 6 | S7-1 | Med | [SEC:format-number] roundTo | `roundTo` returns non-finite or abs >= 1e15 values unchanged (no 4 dp to round there), so the x10000 multiply cannot overflow; `resultTooLarge` still blocks real non-finite results | Node: (1e-305,1,0) solves (roots -1e305 and 0); (1e-300,1,0), (1e-12,-1e9,0), (1e-21,-1e9,0) solve; (1e-320,1,1) blocked; self-test 52/52 | 2 | Fixed |
| 15 | 7 | S7-1 | Med | [SEC:format-number]+316-320 | Verified overflow-safe rounding; finite cases solve and genuine non-finite case stays blocked | Node: 26 scoped assertions passed | 3 | Fixed |

---

## Detailed Pass Entries (Append-Only)

### Entry #1 — Step 1 — `BUILDER` (`SELF_SMOKE`) — `Freebuff` (`2027-01-02`)

**Action Taken:** Built `src/quadratic-formula-calculator.html` from `_team/specs/build/quadratic-formula-calculator.md`: three coefficient boxes with defaults 1, -3, 2; exact validation states (blank prompt, `a = 0`, non-numeric, over 1e9); simplified equation text; discriminant and meaning; stable-form real roots in ascending order, repeated root note, complex `p ± qi` roots; vertex and axis of symmetry; Copy summary, Reset, inline status. Design B shell with `writing-tools.html` band link, hue-text, prose, spec FAQs and footer panels. Wrote `reports/review/quadratic-formula-calculator-build.md`.

**Fixes:** none

**Findings:** none

**Rubric Findings:** P0 CSP exact; no network, storage, URL or storage sinks; 0 `innerHTML`/`eval`/`new Function`/`Math.random`; results rendered with `textContent` only (L601); user text parsed with `Number()` only (L290); `runSelfTest()` 52/52 pass in Node on a temp copy (spec cases 1-8, 10 and case 9 errors); headless Chromium on `file://`: all cases match, errors and prompt state work, reset and copy work, theme toggles, 0 console errors, 0 requests, no sideways scroll at 320/768/1280 px.

**Handoff Notes for Next Step:** Step 2 SECURITY: check `parseCoefficient` (`Number()` only, 12-char cap, NaN/Infinity and 1e9 cap), the textContent-only rendering in `renderResult` (L600), the copy fallback textarea, and the absence of storage, URL changes and network. Note `[DECISION]`: text over 12 characters returns "Value is too large".

### Entry #2 — Step 2 — `SECURITY` (`BLIND_AUDIT`) — `Codex` (`2027-01-02`)

**Action Taken:** Reviewed the spec, build tag index and scoped source blocks for CSP, sinks, parsing, numeric behavior, copy/download, labels and keyboard wiring.

**Fixes:** none

**Findings:** S2-1: valid tiny a produces non-finite results; S2-2: exponent trailing zeros are removed by formatting; S2-3: small nonzero equation coefficients display as zero. Verdict: FAIL 3.

**Rubric Findings:** Exact P0 CSP at L25; no network/storage or executable DOM sinks found; 19 anchors match the index. Node pure-engine self-test 52/52. Reproduced inputs (1e-320, 1, 1), (1e-21, -1e9, 0), (0.00001, 1, 1); details in the security report. Browser checks not run.

**Handoff Notes for Next Step:** Step 3 must perform its blind lead audit before reading the security report, then resolve S2-1 through S2-3. Build report CSP location is L25 rather than L32.

### Entry #3 — Step 3 — `REVIEWER` (`BLIND_AUDIT`) — `Claude Sonnet` (`2027-01-02`)

**Action Taken:** Read the spec, build report and Zone 3 before opening the security report. Checked formulas, rounding, limits, messages, SEO, CSP, shell anchors.

**Fixes:** none

**Findings:** L3-1 Low (small coefficient shows as 0 in the equation, same defect as S2-3); L3-2 Low (Number() accepts hex/binary/octal); L3-3 Low (repeated real part for tiny negative D). Verdict: FAIL 1.

**Rubric Findings:** Spec formulas, messages, SEO and P0 CSP match. Browser layout and contrast not run.

**Handoff Notes for Next Step:** FIXER merges with S2-1 to S2-3 and fixes the Medium ones.

### Entry #4 — Step 3 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2027-01-02`)

**Action Taken:** Merged lead and security findings. Added `formatCoefficient`, `resultTooLarge`, `MSG.errResult`, `LIMITS.MAX_SHOWN` and `LIMITS.EQ_DECIMALS` in src/quadratic-formula-calculator.html.

**Fixes:** S2-1, S2-2, S2-3 (= L3-1) Fixed; L3-2, L3-3 Accepted. Node results in reports/review/quadratic-formula-calculator-fixes.md; self-test 52/52.

**Findings:** none open.

**Rubric Findings:** No new network, storage or DOM sinks. New error text "Result is too large to show" is additional to the spec messages. Browser and gate not run.

**Handoff Notes for Next Step:** Step 4 gate: rebuild and stamp; the Zone 1 line counts and anchor index in the build report are now stale (new functions formatCoefficient and resultTooLarge, anchors unchanged). A temp file %TEMP%\qfc_t.js is outside the repo.

### Entry #5 — Step 5 — `TESTER` (`RE_VERIFY`) — `Antigravity (Gemini)` (`2027-01-02`)

**Action Taken:** Verified build stamp (`build_and_stamp.py --verify`), gate log (`batch-41-gate.txt`, 445/445), and ran Playwright Chromium QA on `file://` covering spec test cases 1-10, Big 5 / XSS, all Step 3 fixes (S2-1, S2-2, S2-3 / L3-1), accepted findings (L3-2, L3-3), theme toggle, 320/768/1280 px viewports, Design B shell, SEO and FAQs. Drafted `reports/quadratic-formula-calculator.json`.

**Fixes:** none (verified S2-1, S2-2, S2-3 / L3-1 closed; agreed with L3-2, L3-3 Accepted).

**Findings:** none. Verdict: CLEAN.

**Rubric Findings:** CSP/0-Net PASS (exact P0, 0 requests/errors/storage); Security PASS; Big 5 PASS; A11y/Theme PASS (light/dark toggle, no sideways scroll at 320/768/1280); Size PASS (30,818 B raw / 10,053 B gzip); Sync N/A; Redesign PASS.

**Handoff Notes for Next Step:** Ready for Step 8 PR review and Step 9 final sign-off.

### Entry #6 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2027-01-02`)

**Action Taken:** Round 1 scoped recheck of Step 3 security fixes; Node engine checks through stdin on seven cases. No source edits or temporary files.

**Fixes:** none

**Findings:** S2-1 and S2-2 original defects Fixed. S2-3 / L3-1 remains Open for accepted coefficient precision loss; S7-1 Open for the new 1e20 output cap absent from the spec. Verdict: FAIL 2.

**Rubric Findings:** Original examples and large-coefficient control verified; additional (1.234567e-7,1,1) and (1e-12,-1e9,0) expose the remaining issues. Details and line refs in the appended security report. Browser, CSP and full-suite checks not rerun.

**Handoff Notes for Next Step:** Resolve both open findings and repeat the scoped security recheck before PR review. Preserve non-finite protection while supporting finite spec-valid results and exact equation coefficients.

### Entry #7 — Step 6 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2027-01-02`)

**Action Taken:** Fixed S2-3 / L3-1 and S7-1 in src/quadratic-formula-calculator.html: new `plainDigits` expands exponent text to plain digits; `formatCoefficient` uses it (full precision); `formatNumber` uses it for values >= 1e21; `resultTooLarge` now blocks only non-finite values (1e20 cap removed).

**Fixes:** S2-3 / L3-1 Fixed; S7-1 Fixed.

**Findings:** none new.

**Rubric Findings:** Node: self-test 52/52; (1.234567e-7,1,1) gives 0.0000001234567x² + x + 1 = 0; (1e-12,-1e9,0) roots 0 and 1000000000000000100000; (1e-320,1,1) still blocked. No browser or gate run.

**Handoff Notes for Next Step:** Repeat Step 7 SECURITY / RE_VERIFY.

### Entry #8 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2027-01-02`)

**Action Taken:** Round 2 scoped recheck of diff-r1 and affected numeric blocks; eight Node solver cases and direct finite-arithmetic checks. No source edits or temporary files.

**Fixes:** none

**Findings:** S2-3 / L3-1 Fixed. S7-1 remains Open: valid (1e-305,1,0) has finite raw roots and vertex but rounding overflows, causing rejection. Verdict: FAIL 1.

**Rubric Findings:** Original cap examples now solve with plain digits; coefficient precision preserved; genuine non-finite case still blocked. roundTo(1e305) returns Infinity due to multiplication by 10000. Browser, CSP and full-suite checks not rerun.

**Handoff Notes for Next Step:** Fix large finite rounding without weakening genuine non-finite checks, then repeat Step 7. Recheck (1e-305,1,0), both original cap cases and the non-finite control.

### Entry #9 — Step 6 — `FIXER` (`DEPENDENT_REVIEW`, round 2) — `Claude Sonnet` (`2027-01-02`)

**Action Taken:** Fixed the S7-1 residual in `roundTo` ([SEC:format-number]): non-finite values and values with abs >= 1e15 are returned unchanged, so rounding no longer overflows on large finite results.

**Fixes:** S7-1 Fixed.

**Findings:** none new.

**Rubric Findings:** Node: self-test 52/52; (1e-305,1,0) solves with roots -1e305 and 0; (1e-300,1,0), (1e-12,-1e9,0), (1e-21,-1e9,0) solve; (1e-320,1,1) still blocked; (1e9,1e9,1e9) and (1,-3,2) unchanged. No browser or gate run.

**Handoff Notes for Next Step:** Repeat Step 7 SECURITY / RE_VERIFY.

### Entry #10 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2027-01-02`)

**Action Taken:** Round 3 scoped recheck of diff-r2, latest fixes and affected numeric blocks. Executed 26 Node assertions via stdin; no temporary files or source edits.

**Fixes:** none

**Findings:** S7-1 Fixed; no open security findings from this recheck. Verdict: CLEAN.

**Rubric Findings:** (1e-305,1,0) now solves with finite roots and vertex. Both original cap cases and (1e-300,1,0) solve; plain-digit summaries contain no exponent corruption or non-finite values. (1e-320,1,1) remains blocked. Threshold, half-up, negative-zero and coefficient-precision checks pass; default and large-coefficient complex controls pass. Browser, CSP and full-suite checks not rerun.

**Handoff Notes for Next Step:** Proceed to Step 8 PR review and CI; this verdict covers the scoped security recheck only.

- **Re-sign-off (batch-41 CI fix, Freebuff (Buffy), 2027-01-02):** receipt `reports/quadratic-formula-calculator.json` `sha256_dist` `0366d92ed5a8` -> `fcd36106725d`; reason: audit receipt header refresh and CI fixes in src/quadratic-formula-calculator.html (batch-41 CI failure); proof: `reports/review/fix-batch40-ci.md`. Status comes from `scripts/build_and_stamp.py`.

### Entry #10 — Step 8 — `PR_REVIEWER` (`PR_REVIEW`) — `n/a` (PR + CI check; no PR review) (`2027-01-02`)
- **Action Taken:** Pull request #38 (https://github.com/HelperCove/HelperCove.com-Reference-Copy/pull/38), head commit `fc1f5e2b83db`; CI check `build-and-verify` passed. Step 8 is the PR + CI check only: no PR review is used in this pipeline. no PR review in this pipeline; PR open, CI passed Report: `reports/review/batch-41-pr.md`.
- **Fixes:** none
- **Findings:** none; Step 8 recorded `n/a` (PR open, CI passed; no PR review).
- **Rubric Findings:** No PR review in this pipeline. The gate and QA results above are unchanged.
- **Handoff Notes for Next Step:** Step 9 FINAL_SIGNOFF (Claude Opus).

### Entry #11 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2027-01-02`)
- **Action Taken:** Read the ledger tables and entries, the batch-41 PR report (PR #38, CI build-and-verify SUCCESS, Verdict n/a), the gate log, the review report verdicts, the token log and the receipt. No source read or edited.
- **Fixes:** none. Receipt: final_signoff PASS, signers.final and signers.pr_reviewer added, steps 6_fix and 7_recheck synced to the ledger Steps line (FIXED 3, CLEAN round 3), 9_final PASS. fix_log and findings left as Step 5 drafted them.
- **Findings:** none open. S2-1 and S2-2 are Fixed. S2-3 / L3-1 is Fixed: it reopened as Fix #8, and Fix #12 is the last row. S7-1 is Fixed: it reopened as Fix #9 and #13, and Fix #15 (round 3) is the last row. L3-2 and L3-3 are Low and Accepted with reasons. Steps 2, 5 and 7 verdicts come from models that did not fix the page.
- **Notes (Low, not blocking):** there is no rubric row for the Entry #9 Step 6 round-2 fixer, and the number Entry #10 is used twice. The Step 5 QA browser run predates the round 2-3 numeric changes; those were checked in Node only. The CI re-sign-off (0366d92ed5a8 -> fcd36106725d) cites the batch-40 report. CI on head `fc1f5e2` passed. The snapshot SHA now matches the receipt.
- **Verdict:** PASS
- **Handoff Notes for Next Step:** Step 10 close.
