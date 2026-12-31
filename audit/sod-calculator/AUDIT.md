# AUDIT REPORT — Sod Calculator (`sod-calculator`)

## Current Snapshot (Update After Each Pass)
- **Status:** `DRAFT`
- **Version:** `v2.0.0`
- **Batch:** `batch-28` (plan `todo/batch-28.md`, status `todo/batch-28-STATUS.md`)
- **Current Lineage:** Built by `Freebuff (Step 1 BUILDER / SELF_SMOKE; DRAFT)` → `Codex (Step 2 SECURITY / BLIND_AUDIT; FAIL 2)` → `Claude Sonnet (Step 3 REVIEWER+FIXER; FIXED 2)` → `Antigravity (Gemini) (Step 5 TESTER / RE_VERIFY; CLEAN)` → `Codex (Step 7 SECURITY / RE_VERIFY; CLEAN)` → PR + CI: `n/a - no PR review; PR #1 open, CI passed` → Final Sign-off by `Claude Opus (Step 9 FINAL_SIGNOFF / SIGN_OFF; PASS)`
- **Steps:** `1 Build OK · 2 Security FAIL 2 · 3 Lead+Fix FIXED 2 · 4 Gate OK · 5 QA CLEAN · 6 Fix n/a · 7 Recheck CLEAN · 8 PR n/a · 9 Final PASS · 10 Close OK`
- **Dist Size:** `32,760 B raw / 10,161 B gzip` *(Budget: <= 10 MB / <= 3 MB)*
- **CSP (`connect-src 'none'`, `P0`):** `PASS`
- **Redesign (Design B "Signs"):** `PASS`
- **SHA-256 (`dist/`):** `5fddb66dba7cf9708f1c8c4b053c43ec3a9f321740aa88479c685fd94c8004af`
- **Last Updated:** `2026-12-30`

---

## Grading Rubric Ledger (Append-Only — Never Delete Rows)

| Step | Pass # | Date | Role | Mode | Model | CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign | Verdict | Ref |
| :-: | :-: | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | 1 | 2026-12-29 | BUILDER | SELF_SMOKE | Freebuff | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | audit/sod-calculator/AUDIT.md#entry-1 |
| 2 | 2 | 2026-12-29 | SECURITY | BLIND_AUDIT | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 2 | audit/sod-calculator/AUDIT.md#entry-2 |
| 3 | 3 | 2026-12-29 | REVIEWER | BLIND_AUDIT | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | CLEAN | audit/sod-calculator/AUDIT.md#entry-3 |
| 3 | 4 | 2026-12-29 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FIXED 2 | audit/sod-calculator/AUDIT.md#entry-4 |
| 5 | 5 | 2026-12-29 | TESTER | RE_VERIFY | Antigravity (Gemini) | PASS | PASS | PASS | PASS | PASS | PASS | PASS | CLEAN | audit/sod-calculator/AUDIT.md#entry-5 |
| 7 | 6 | 2026-12-29 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | CLEAN | audit/sod-calculator/AUDIT.md#entry-6 |
| 8 | 8 | 2026-12-30 | PR_REVIEWER | PR_REVIEW | none (PR + CI check; no PR review) | N/A | N/A | N/A | N/A | N/A | N/A | N/A | n/a | Entry #8 |
| 9 | 9 | 2026-12-30 | FINAL_SIGNOFF | SIGN_OFF | Claude Opus | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | Entry #9 |

Next row: Step 9 `FINAL_SIGNOFF` / `SIGN_OFF` (Claude Opus). Rows are appended in step order; Steps 6 and 7 rows exist only when there is something to fix or recheck. Only the Step 9 row may write the final `PASS`.

---

## Fix Log (Append-Only — Every Fix or Accepted Finding Gets One Row)

| Fix # | Step | Finding ID | Severity | Where ([SEC:name] + line) | Change made | Verified by | Round | Status |
| :-: | :-: | :--- | :-: | :--- | :--- | :--- | :-: | :--- |
| 1 | 3 | S2-1 | Med | [SEC:parse-number]+348-357 | Added MAX_INPUT_CHARS = 40 bound before normalising; regex changed to linear `^[+-]?(\d+(\.\d*)?\|\.\d+)$`; over-long text uses the existing "enter a number" messages | Static read of the edit; not re-run in Node | 1 | Fixed |
| 2 | 3 | S2-2 | Med | [SEC:compute]+426-428 | Non-finite cost returns price field error MSG.priceHuge and no result; no price cap invented | Static read of the edit; not re-run in Node | 1 | Fixed |
| 3 | 3 | L3-1 | Low | [SEC:events-reset]+823 | Escape resets from anywhere; matches JSDoc and spec behaviour | Read | 1 | Accepted |
| 4 | 3 | L3-2 | Low | [SEC:compute]+382-386 | Field-name text in messages is fine as is | Read | 1 | Accepted |
| 5 | 5 | S2-1 | Med | [SEC:parse-number]+348-357 | Confirmed MAX_INPUT_CHARS = 40 bound and linear regex reject 40k+x cleanly | Antigravity (Gemini) Chromium QA | 1 | Fixed |
| 6 | 5 | S2-2 | Med | [SEC:compute]+426-428 | Confirmed huge price (10^308) rejected with price error and hidden result | Antigravity (Gemini) Chromium QA | 1 | Fixed |
| 7 | 5 | L3-1 | Low | [SEC:events-reset]+823 | Confirmed Escape reset behaviour matches spec and JSDoc | Antigravity (Gemini) Chromium QA | 1 | Accepted |
| 8 | 5 | L3-2 | Low | [SEC:compute]+382-386 | Confirmed field-name error wording is clear | Antigravity (Gemini) QA review | 1 | Accepted |
| 9 | 7 | S2-1 | Med | [SEC:constants]+305; [SEC:parse-number]+350-359 | Rechecked 40-character bound before normalization and linear numeric regex | Node: boundary/grammar checks; malformed 10k through 1M digits rejected under 1 ms | 1 | Fixed |
| 10 | 7 | S2-2 | Med | [SEC:messages]+332; [SEC:compute]+430-431 | Rechecked huge-price rejection and finite derived-cost guard | Node: original payload rejected without result; isolated parser-stub overflow probe returns MSG.priceHuge without result | 1 | Fixed |

---

## Detailed Pass Entries (Append-Only)

### Entry #1 — Step 1 BUILDER / SELF_SMOKE (2026-12-29)

- **Action Taken:** Built `src/sod-calculator.html` from the spec `_team/specs/build/sod-calculator.md` (batch-28, climb-200 #132 / next-tools #32): rectangle or circle bed, Imperial/Metric units, waste allowance, coverage per piece, optional price, inline errors, formula line, Copy summary, Reset, theme toggle. Wrote `reports/review/sod-calculator-build.md`.
- **Fixes:** none.
- **Findings:** none.
- **Rubric Findings:** CSP/0-Net UNVERIFIED (static only: exact P0 meta, no network calls); Security UNVERIFIED; Big 5 UNVERIFIED in the gate browser run (pure-logic spec cases 1-10 pass in Node; 42-check Chromium smoke on file:// passed with 0 requests); A11y/Theme UNVERIFIED (template header, skip link and theme toggle; 320 px checked in the smoke run); Size UNVERIFIED (gate stamp pending); Sync UNVERIFIED; Redesign UNVERIFIED (Design B shell from `src/template-master.html`).
- **Handoff Notes:** Step 2 security review next (Codex). No live copy; the spec is the source of truth. Body class `tool hue-home` (Home and Project hub). No [TODO-REVIEW] left open.

### Entry #2 — Step 2 — `SECURITY` (`BLIND_AUDIT`) — `Codex` (`2026-12-29`)

- **Action Taken:** Independently reviewed tagged logic/controller blocks, CSP, sink searches, field hooks and spec formulas/defaults/limits; no network requests made.
- **Fixes:** none.
- **Findings:** S2-1 (Med): unbounded quadratic numeric regex; S2-2 (Med): finite price can overflow computed cost. See `reports/review/sod-calculator-security.md`.
- **Verification:** Node executed the page's pure logic: malformed 10k/20k/40k-digit inputs took 60/235/931 ms; price 10^308 was accepted with infinite cost; default priced case returned 158 pieces and $513.50. Static CSP has connect-src 'none'; no active network/storage or unsafe markup/evaluation sinks found. Runtime browser and clipboard checks not run.
- **Scope Note:** Build report risk-tag table omits the page's 18 literal [SEC:] anchors and explicit ranges; anchor search supplied the review boundaries.
- **Rubric Findings:** Security FAIL; CSP/0-Net UNVERIFIED (static inspection only); remaining rubric columns UNVERIFIED.
- **Handoff Notes for Next Step:** Step 3 review and fix S2-1/S2-2; retain spec formulas and avoid an invented business price cap. Verdict: FAIL 2.

### Entry #3 — Step 3 — `REVIEWER` (`BLIND_AUDIT`) — `Claude Sonnet` (`2026-12-29`)

- **Action Taken:** Read spec, build report and page blocks (lines 296-825); wrote `reports/review/sod-calculator-lead.md` before opening the security report. Traced spec test cases 2, 8, 9, 10 by hand.
- **Findings:** L3-1 (Low), L3-2 (Low); no High or Medium. Spec match, SEO and FAQs agree.
- **Rubric Findings:** all columns UNVERIFIED (no browser run in this step).
- **Handoff Notes for Next Step:** merge with S2-1/S2-2 in the fixer pass.

### Entry #4 — Step 3 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-29`)

- **Action Taken:** Fixed S2-1 (input length bound plus linear regex) and S2-2 (non-finite cost check with MSG.priceHuge); accepted L3-1, L3-2. Edited only `src/sod-calculator.html`.
- **Verification:** static read only; Node and browser re-runs not done in this step.
- **Rubric Findings:** all columns UNVERIFIED.
- **Handoff Notes for Next Step:** Step 4 gate; recheck that a 10^308 price shows the price error and that 40+ character input shows the number error.

### Entry #5 — Step 5 — `TESTER` (`RE_VERIFY`) — `Antigravity (Gemini)` (`2026-12-29`)

- **Action Taken:** Verified all 10 spec test cases, Big 5 inputs, S2-1/S2-2 fixes, L3-1/L3-2 acceptances, Design B shell, 320/768/1280 px responsive layout, theme toggle, Escape reset, SEO/FAQs, 0 non-file requests in Chromium (`file://`), and `build_and_stamp.py --verify`. Wrote `reports/review/sod-calculator-qa.md` and drafted `reports/sod-calculator.json`.
- **Fixes:** none (re-verified S2-1, S2-2 as Fixed; L3-1, L3-2 as Accepted).
- **Findings:** none.
- **Rubric Findings:** CSP/0-Net PASS; Security PASS; Big 5 PASS; A11y/Theme PASS; Size PASS (32,760 B raw / 10,161 B gzip); Sync PASS (`build_and_stamp.py --verify` OK, `sha256_dist` matches `manifests/tools.json`); Redesign PASS.
- **Handoff Notes for Next Step:** Ready for Step 8 PR + CI and Step 9 Final Sign-off. Verdict: CLEAN.

### Entry #6 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-29`)

- **Action Taken:** Round 1 recheck limited to S2-1/S2-2 blocks identified by the Step 3 diff and fixes tail; source unchanged.
- **Fixes:** none; S2-1 and S2-2 re-verified Fixed.
- **Verification:** 19 targeted Node assertions passed against source lines 299-437. Parser accepts 40 characters, rejects 41, preserves supported decimal forms and rejects malformed forms; 10k/20k/40k/1M digits plus x rejected in 0.384/0.273/0.343/0.841 ms. Original 10^308 price returns MSG.priceBad with no result; maximum-length price at maximum area stays finite. An isolated VM parser stub exercised the otherwise unreachable overflow branch: MSG.priceHuge and no result. Default priced result remains $513.50.
- **Rubric Findings:** Security PASS for the rechecked findings; other columns UNVERIFIED in this scoped recheck. No browser or receipt validation run; this was a source-fix recheck.
- **Handoff Notes for Next Step:** S2-1/S2-2 closed as Fixed; proceed to Step 8 PR + CI, then Step 9 Final Sign-off. Verdict: CLEAN.

### Entry #8 — Step 8 — `PR_REVIEWER` (`PR_REVIEW`) — `n/a` (PR + CI check; no PR review) (`2026-12-30`)
- **Action Taken:** Pull request #1 (https://github.com/HelperCove/HelperCove.com-Reference-Copy/pull/1), head commit `3ef6e64dbd49`; CI check `build-and-verify` passed. Step 8 is the PR + CI check only: no PR review is used in this pipeline. no PR review in this pipeline; PR open, CI passed Report: `reports/review/batch-28-pr.md`.
- **Fixes:** none
- **Findings:** none; Step 8 recorded `n/a` (PR open, CI passed; no PR review).
- **Rubric Findings:** No PR review in this pipeline. The gate and QA results above are unchanged.
- **Handoff Notes for Next Step:** Step 9 FINAL_SIGNOFF (Claude Opus).

### Entry #9 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2026-12-30`)
- **Action Taken:** Read the brief, rubric and Fix Log rows, the entry tails, the security (round 1 recheck CLEAN), lead, fixes and QA verdicts, `batch-28-gate.txt` (latest run, 314 passed, GATE EXIT 0, sha `4ac65b0639b2` matches the snapshot and receipt), `token-log.tsv` lines and `batch-28-pr.md` (PR #1, CI build-and-verify SUCCESS, Verdict `n/a`). No source read or edited.
- **Fixes:** none
- **Findings:** none. S2-1 and S2-2 Fixed and rechecked by Codex and Antigravity (Gemini), which did not fix the page; L3-1 and L3-2 Accepted with reasons. No open High/Med, no process breach. Receipt step 7 synced to the ledger Steps line; Step 8 mark `n/a` matches the PR report.
- **Verdict:** PASS
- **Handoff Notes for Next Step:** Step 10 close (runner).

- **Re-sign-off (T53 L1, Freebuff (Buffy), 2026-12-31):** receipt `reports/sod-calculator.json` `sha256_dist` `4ac65b0639b2` -> `c4a9172a8099`; reason: T53 L1 Escape guard in `src/sod-calculator.html`; proof: `reports/review/fix-T53-L1.md`. Status comes from `scripts/build_and_stamp.py`.

- **Re-sign-off (master fix list, Claude Opus 5.6, 2026-12-31):** receipt `reports/sod-calculator.json` `sha256_dist` `c4a9172a8099` -> `5fddb66dba7c`; reason: master fix list changes in `src/sod-calculator.html`; proof: `reports/review/fix-master-2026-12-31.md`. Same model made the fixes and ran the checks; no second reviewer. Status comes from `scripts/build_and_stamp.py`.
