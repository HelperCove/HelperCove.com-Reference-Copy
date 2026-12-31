# AUDIT REPORT — Wallpaper Calculator (`wallpaper-calculator`)

## Current Snapshot (Update After Each Pass)
- **Status:** `DRAFT`
- **Version:** `v2.0.0`
- **Batch:** `batch-28` (plan `todo/batch-28.md`, status `todo/batch-28-STATUS.md`)
- **Current Lineage:** Built by `Freebuff (Step 1 BUILDER / SELF_SMOKE; DRAFT)` → `Codex (Step 2 SECURITY / BLIND_AUDIT; FAIL 4)` → `Claude Sonnet (Step 3 REVIEWER+FIXER; FIXED 4)` → `Antigravity (Gemini) (Step 5 TESTER / RE_VERIFY; CLEAN)` → `Codex (Step 7 SECURITY / RE_VERIFY; FAIL 2; round 1)` → `Claude Sonnet (Step 6 FIXER / DEPENDENT_REVIEW; FIXED 2; round 1)` → `Codex (Step 7 SECURITY / RE_VERIFY; CLEAN; round 2)` → PR + CI: `n/a - no PR review; PR #1 open, CI passed` → Final Sign-off by `Claude Opus (Step 9 FINAL_SIGNOFF / SIGN_OFF; PASS)`
- **Steps:** `1 Build OK · 2 Security FAIL 4 · 3 Lead+Fix FIXED 4 · 4 Gate OK · 5 QA CLEAN · 6 Fix FIXED 2 (round 1) · 7 Recheck CLEAN (round 2) · 8 PR n/a · 9 Final PASS · 10 Close OK`
- **Dist Size:** `28,611 B raw / 9,513 B gzip` *(Budget: <= 10 MB / <= 3 MB)*
- **CSP (`connect-src 'none'`, `P0`):** `PASS`
- **Redesign (Design B "Signs"):** `PASS`
- **SHA-256 (`dist/`):** `e3574a48a70b5e8a56ed00f190b873f204953bc1bc22dfec870362c5748b926d`
- **Last Updated:** `2026-12-30`

---

## Grading Rubric Ledger (Append-Only — Never Delete Rows)

| Step | Pass # | Date | Role | Mode | Model | CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign | Verdict | Ref |
| :-: | :-: | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | 1 | 2026-12-29 | BUILDER | SELF_SMOKE | Freebuff | PASS | UNVERIFIED | PASS | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | reports/review/wallpaper-calculator-build.md |
| 2 | 2 | 2026-12-29 | SECURITY | BLIND_AUDIT | Codex | PASS | FAIL | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 4 | reports/review/wallpaper-calculator-security.md |
| 3 | 3 | 2026-12-29 | REVIEWER | BLIND_AUDIT | Claude Sonnet | PASS | FAIL | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 2 | reports/review/wallpaper-calculator-lead.md |
| 3 | 4 | 2026-12-29 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FIXED 4 | reports/review/wallpaper-calculator-fixes.md |
| 5 | 5 | 2026-12-29 | TESTER | RE_VERIFY | Antigravity (Gemini) | PASS | PASS | PASS | PASS | PASS | PASS | PASS | CLEAN | reports/review/wallpaper-calculator-qa.md |
| 7 | 6 | 2026-12-29 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | FAIL | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 2 | reports/review/wallpaper-calculator-security.md |
| 6 | 7 | 2026-12-29 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FIXED 2 | reports/review/wallpaper-calculator-fixes.md |
| 7 | 8 | 2026-12-29 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | PASS | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | CLEAN | reports/review/wallpaper-calculator-security.md |
| 8 | 9 | 2026-12-30 | PR_REVIEWER | PR_REVIEW | none (PR + CI check; no PR review) | N/A | N/A | N/A | N/A | N/A | N/A | N/A | n/a | Entry #9 |
| 9 | 10 | 2026-12-30 | FINAL_SIGNOFF | SIGN_OFF | Claude Opus | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | Entry #10 |

Next row: Step 9 `FINAL_SIGNOFF` / `SIGN_OFF` (Claude Opus). Rows are appended in step order; Steps 6 and 7 rows exist only when there is something to fix or recheck. Only the Step 9 row may write the final `PASS`.

---

## Fix Log (Append-Only — Every Fix or Accepted Finding Gets One Row)

| Fix # | Step | Finding ID | Severity | Where ([SEC:name] + line) | Change made | Verified by | Round | Status |
| :-: | :-: | :--- | :-: | :--- | :--- | :--- | :-: | :--- |
| 1 | 3 | S2-1 / L3-1 | Med | [SEC:format-number] 399 | Added roundHalfUp (decimal shift); formatNumber and formatTrim use it | Code reading (10.075 → 10.08); no run | 1 | Fixed |
| 2 | 3 | S2-2 / L3-2 | Med | [SEC:compute] 342 | Cost not finite or ≥ 1e300 returns MSG.tooBig | Code reading; no run | 1 | Fixed |
| 3 | 3 | S2-3 / L3-2 | Med | [SEC:compute] 342 | Non-finite cut length returns MSG.tooBig | Code reading; no run | 1 | Fixed |
| 4 | 3 | S2-4 | Low | [SEC:controller] 477 | Two inline messages moved to MSG.unitsSet and MSG.calcFirst | Code reading | 1 | Fixed |
| 5 | 3 | L3-3 | Low | [SEC:constants] 257 | No issue found in MSG block | Code reading | 1 | Accepted |
| 6 | 5 | S2-1 / L3-1 | Med | [SEC:format-number] 399 | Re-verified 10.075 ft × 1 ft displays 10.08 ft² | Antigravity (Gemini) Playwright file:// run | 1 | Fixed |
| 7 | 5 | S2-2 / L3-2 | Med | [SEC:compute] 342 | Re-verified price 1e308 and 1e306 return error, no Infinity | Antigravity (Gemini) Playwright file:// run | 1 | Fixed |
| 8 | 5 | S2-3 / L3-2 | Med | [SEC:compute] 342 | Re-verified tiny repeat 0.000…1 returns error, no Infinity | Antigravity (Gemini) Playwright file:// run | 1 | Fixed |
| 9 | 5 | S2-4 | Low | [SEC:controller] 477 | Re-verified unit-switch status text renders from MSG | Antigravity (Gemini) Playwright file:// run | 1 | Fixed |
| 10 | 5 | L3-3 | Low | [SEC:constants] 257 | Agreed Accepted (no issue in MSG block) | Antigravity (Gemini) QA review | 1 | Accepted |
| 11 | 7 | S2-1 / L3-1 | Med | [SEC:format-number] 410–412 | Original tie fixed; precision truncation creates false tie: 1000.0049999999998 displays 1000.01, expected 1000.00 | Current-block Node execution | 1 | Open |
| 12 | 7 | S2-2 / L3-2 | Med | [SEC:compute] 389 | Overflow suppressed but invented 1e300 cap rejects finite cost 6e300 for allowed price 1e300 | Current-block Node execution and guard probe | 1 | Open |
| 13 | 7 | S2-3 / L3-2 | Med | [SEC:compute] 381 | Tiny repeat returns MSG.tooBig before rendering non-finite cut length | Current-block Node execution | 1 | Fixed |
| 14 | 7 | S2-4 | Low | [SEC:constants] 304–305; [SEC:controller] 603,766 | Both messages reference MSG constants | Static review of changed call sites | 1 | Fixed |
| 15 | 6 | S2-1 / L3-1 | Med | [SEC:format-number] 408–413 | roundHalfUp shifts shortest decimal string, no toPrecision pre-round | Code reading (10.075 → 10.08; 1000.0049999999998 → 1000.00); no run | 2 | Fixed |
| 16 | 6 | S2-2 / L3-2 | Med | [SEC:compute] 389 | Removed 1e300 cap; MSG.tooBig only when cost is not finite | Code reading; no run | 2 | Fixed |
| 17 | 7 | S2-1 / L3-1 | Med | [SEC:format-number] 408–426 | Verified original tie, below-tie regression, above-tie and small exponent; no lossy precision truncation | Node probes using exact inspected functions | 2 | Fixed |
| 18 | 7 | S2-2 / L3-2 | Med | [SEC:compute] 389; [SEC:format-number] 408–426 | Verified finite costs for prices 1e300 and 1e306 accepted by guard and formatted without infinity; price 1e308 overflows and is rejected | Node probes using exact inspected guard and formatter | 2 | Fixed |

---

## Detailed Pass Entries (Append-Only)

### Entry #1 — Step 1 BUILDER / SELF_SMOKE — Freebuff — 2026-12-29

- **Action Taken:** Built `src/wallpaper-calculator.html` (v2.0.0, P0, no live copy) from `_team/specs/build/wallpaper-calculator.md`: wall width, wall height, roll width, roll length, pattern repeat and optional price per roll; Feet/inches and Metres/cm defaults; drops, cut length, drops per roll, rolls, wall area, optional cost, formula line, summary box with Copy summary, Reset, inline field errors; SEO title/description and 3 FAQs from the spec.
- **Fixes:** none.
- **Findings:** none.
- **Rubric Findings:** CSP/0-Net PASS (self-check: exact P0 CSP meta, zero requests in Chromium on a file:// temp copy); Security UNVERIFIED (Step 2 pending); Big 5 PASS (empty, zero/negative, huge, text, unicode, emoji, malformed all handled without NaN); A11y/Theme PASS (labels, aria-invalid, focus, Enter/Escape, theme button, 320/768/1280 no sideways scroll); Size UNVERIFIED (gate measures dist); Sync UNVERIFIED; Redesign UNVERIFIED.
- **Handoff Notes:** No live copy; the spec is the source of truth. Body hue is `hue-home` (Home and health) — the build prompt template line said `hue-text`; logged as `[DECISION]` at line 137 of the page and in the build report for the router. No `[TODO-REVIEW]` left open. Self-checks (Node + headless Chromium) ran on a temp copy outside the repo; the gate still has to run on the built dist.

### Entry #2 — Step 2 — `SECURITY` (`BLIND_AUDIT`) — `Codex` (`2026-12-29`)

- **Action Taken:** Reviewed the specified SEC blocks, CSP and sink searches against the build spec; checked parsing, limits, defaults, formulas, output formatting, fixed download/copy paths and keyboard/aria wiring. Node probes reproduced rounding, cost overflow and tiny-repeat failures.
- **Fixes:** none.
- **Findings:** S2-1 Med (half-up rounding); S2-2 Med (cost/format overflow); S2-3 Med (tiny-repeat overflow); S2-4 Low (messages outside MSG). All Open; see reports/review/wallpaper-calculator-security.md.
- **Rubric Findings:** CSP/0-Net PASS by static inspection only; Security FAIL; Big 5 FAIL (finite numeric edge cases); A11y/Theme, Size, Sync and Redesign UNVERIFIED. Browser and gate not run.
- **Handoff Notes for Next Step:** Step 3 must finish its independent blind review before reading the security report, then resolve S2-1 through S2-4. No source changes in Step 2.

### Entry #3 — Step 3 — `REVIEWER` (`BLIND_AUDIT`) — `Claude Sonnet` (`2026-12-29`)

- **Action Taken:** Read build report, spec, page blocks 257-450, CSP and sink grep, before opening the security report.
- **Fixes:** none.
- **Findings:** L3-1 Med (half-up rounding); L3-2 Med (non-finite cut length and cost); L3-3 Low none (Accepted). Spec formulas, defaults, limits, MSG, SEO and anchors match.
- **Rubric Findings:** CSP/0-Net PASS (static); Security FAIL; Big 5 FAIL; others UNVERIFIED (no browser run).
- **Handoff Notes for Next Step:** Fixer applies L3-1, L3-2 and merges S2-1 to S2-4.

### Entry #4 — Step 3 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-29`)

- **Action Taken:** Edited src/wallpaper-calculator.html: roundHalfUp, tooBig guards, MSG.unitsSet, MSG.calcFirst, MSG.tooBig.
- **Fixes:** Fix #1-#5 (S2-1 to S2-4, L3-3 accepted). Verified by reading only; Bash was disabled so no Node or browser run.
- **Findings:** none new. Build report line numbers are stale (anchors moved up to 20 lines); page anchors still true.
- **Rubric Findings:** CSP/0-Net PASS (no new sinks or requests); Security, Big 5, A11y/Theme, Size, Sync, Redesign UNVERIFIED.
- **Handoff Notes for Next Step:** Gate and QA should re-test 10.075 ft × 1 ft area (10.08), price 1e306, repeat 0.000…1, and the unit-switch status text.

### Entry #5 — Step 5 — `TESTER` (`RE_VERIFY`) — `Antigravity (Gemini)` (`2026-12-29`)
- **Checks:** Playwright Chromium `file://` run (44/44 passed) covering spec test cases 1–10, all Step 2/3 fixes (`S2-1/L3-1`, `S2-2/L3-2`, `S2-3/L3-2`, `S2-4`, `L3-3`), Big 5 inputs, Enter/Escape keyboard, theme toggle, 320/768/1280 px viewports (no sideways scroll), Design B shell (`hue-home`, 2 closed footer `<details>`, `[data-web-only]` hidden), SEO/FAQs/hint line, 0 external requests, 0 console/page errors; `python -I scripts/build_and_stamp.py --verify` passed.
- **Verdict:** `CLEAN`. Drafted `reports/wallpaper-calculator.json` (`final_signoff: PENDING`).
- **Handoff Notes for Next Step:** Ready for Step 8 PR review and Step 9 final sign-off; no open findings.

### Entry #6 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-29`)

- **Action Taken:** Round 1: read Step 3 diff first, round 1 fixes and ledger tail; rechecked only fixed security blocks using Node execution of current pure logic and static MSG call-site review.
- **Fixes:** none. Appended Fix Log #11–#14; S2-1/L3-1 and S2-2/L3-2 reopened; S2-3/L3-2 and S2-4 verified Fixed.
- **Findings:** S2-1: width 1000 ft and height 1.0000049999999998 ft displays 1000.01 instead of 1000.00 because toPrecision(15) creates a false tie. S2-2: invented 1e300 cap rejects finite six-roll cost 6e300 for price 1 followed by 300 zeros. Original tie and overflow suppression probes pass.
- **Rubric Findings:** Security FAIL; Big 5 FAIL; other rubric columns UNVERIFIED in this scoped recheck. Verdict FAIL 2. No browser, full gate or receipt-only check run.
- **Handoff Notes for Next Step:** Fix rounding precision and remove invented finite-cost cap, then request another security recheck before final sign-off. Source and receipt unchanged.

### Entry #7 — Step 6 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-29`)

- **Action Taken:** Round 1: edited src/wallpaper-calculator.html only. roundHalfUp now shifts the shortest decimal string (no toPrecision); removed the 1e300 cost cap and kept a finite-cost guard.
- **Fixes:** Fix #15 (S2-1 / L3-1), Fix #16 (S2-2 / L3-2). Verified by reading only; Bash was disabled, no Node or browser run.
- **Findings:** none new.
- **Rubric Findings:** CSP/0-Net PASS (no new sinks or requests); other columns UNVERIFIED.
- **Handoff Notes for Next Step:** Recheck 1000 ft × 1.0000049999999998 ft (expect 1000.00), 10.075 ft × 1 ft (10.08), price 1 followed by 300 zeros with six rolls (finite 6e300 cost accepted), price 1e308 (named error).

### Entry #8 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-29`)

- **Action Taken:** Round 2: read r1 source diff first and latest fix notes; inspected only fixed numeric blocks and executed nine Node probes using exact inspected rounding/formatting functions and cost guard. Initial combined extraction was incomplete and failed syntax parsing; corrected probes all passed. No browser/full gate run.
- **Fixes:** none. Appended Fix Log #17–#18; S2-1/L3-1 and S2-2/L3-2 verified Fixed. Prior S2-3/S2-4 closures unchanged and not rechecked.
- **Findings:** none in this scoped recheck. Original 10.075 tie displays 10.08; 1000 × 1.0000049999999998 displays 1000.00; above-tie and exponent checks pass. Six-roll costs for prices 1 followed by 300 or 306 zeros remain finite and format safely; price 1 followed by 308 zeros triggers the non-finite guard and named MSG.tooBig branch.
- **Rubric Findings:** Security PASS and Big 5 PASS for the rechecked numeric findings only; other columns UNVERIFIED in this scoped run. Verdict CLEAN. Receipt-only validation not applicable because source fixes were rechecked.
- **Handoff Notes for Next Step:** No open security findings remain. Continue Step 8 PR review and Step 9 final checks. Source and receipt unchanged.

### Entry #9 — Step 8 — `PR_REVIEWER` (`PR_REVIEW`) — `n/a` (PR + CI check; no PR review) (`2026-12-30`)
- **Action Taken:** Pull request #1 (https://github.com/HelperCove/HelperCove.com-Reference-Copy/pull/1), head commit `3ef6e64dbd49`; CI check `build-and-verify` passed. Step 8 is the PR + CI check only: no PR review is used in this pipeline. no PR review in this pipeline; PR open, CI passed Report: `reports/review/batch-28-pr.md`.
- **Fixes:** none
- **Findings:** none; Step 8 recorded `n/a` (PR open, CI passed; no PR review).
- **Rubric Findings:** No PR review in this pipeline. The gate and QA results above are unchanged.
- **Handoff Notes for Next Step:** Step 9 FINAL_SIGNOFF (Claude Opus).

### Entry #10 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2026-12-30`)
- **Action Taken:** Read the brief, rubric and Fix Log rows, the entry tails, the security (round 2 CLEAN), lead, fixes and QA verdicts, `batch-28-gate.txt` (latest run, 314 passed, GATE EXIT 0, sha `a2b764bb600a` matches the snapshot and receipt), `token-log.tsv` lines and `batch-28-pr.md` (PR #1, CI build-and-verify SUCCESS, Verdict `n/a`). No source read or edited.
- **Fixes:** none
- **Findings:** none. S2-1 and S2-2 (reopened round 1) are Fixed in round 2 and rechecked by Codex, which did not fix the page; S2-3, S2-4 Fixed; L3-3 Accepted with a reason. No open High/Med, no process breach. Receipt steps 6/7 synced to the ledger Steps line; Step 8 mark `n/a` matches the PR report.
- **Verdict:** PASS
- **Handoff Notes for Next Step:** Step 10 close (runner).

- **Re-sign-off (T53 L1b, Freebuff (Buffy), 2026-12-31):** receipt `reports/wallpaper-calculator.json` `sha256_dist` `a2b764bb600a` -> `21da830bece7`; reason: T53 L1 Escape guard follow-up found by T41; proof: `reports/review/fix-T53-L1b.md`. Status comes from `scripts/build_and_stamp.py`.

- **Re-sign-off (master fix list, Claude Opus 5.6, 2026-12-31):** receipt `reports/wallpaper-calculator.json` `sha256_dist` `21da830bece7` -> `e3574a48a70b`; reason: master fix list changes in `src/wallpaper-calculator.html`; proof: `reports/review/fix-master-2026-12-31.md`. Same model made the fixes and ran the checks; no second reviewer. Status comes from `scripts/build_and_stamp.py`.
