# AUDIT REPORT — Calculator (scientific / graphing) (`graphing-calculator`)

## Current Snapshot (Update After Each Pass)
- **Status:** `PASS`
- **Version:** `v2.0.0`
- **Batch:** `batch-23` (plan `todo/batch-23.md`, status `todo/batch-23-STATUS.md`)
- **Current Lineage:** Built by `Freebuff (Step 1 BUILDER / SELF_SMOKE; DRAFT)` → `Codex (Step 2 SECURITY / BLIND_AUDIT; FAIL 2)` → `Claude Sonnet (Step 3 REVIEWER + FIXER; FIXED 3)` → `Antigravity (Gemini) (Step 5 TESTER / RE_VERIFY; CLEAN)` → `Codex (Step 7 SECURITY / RE_VERIFY; CLEAN)` → PR + CI: `n/a - no PR review; PR #19 open, CI passed` → Final Sign-off by `Claude Opus (Step 9 FINAL_SIGNOFF / SIGN_OFF; PASS)`
- **Steps:** `1 Build OK · 2 Security FAIL 2 · 3 Lead+Fix FIXED 3 · 4 Gate OK · 5 QA CLEAN · 6 Fix n/a · 7 Recheck CLEAN · 8 PR n/a · 9 Final PASS · 10 Close OK`
- **Dist Size:** `82,645 B raw / 23,590 B gzip` *(Budget: <= 10 MB / <= 3 MB)*
- **CSP (`connect-src 'none'`, `P0`):** `PASS`
- **Redesign (Design B "Signs"):** `PASS`
- **SHA-256 (`dist/`):** `6fec3fa1de6cf612f72d0f2fc906fd3dd451d6e8b16b3066b1b57bdfb8118bfc`
- **Last Updated:** `2026-12-27` (Step 9 FINAL_SIGNOFF / SIGN_OFF; PASS)

---

## Grading Rubric Ledger (Append-Only — Never Delete Rows)

| Step | Pass # | Date | Role | Mode | Model | CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign | Verdict | Ref |
| :-: | :-: | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | 1 | 2026-12-27 | BUILDER | SELF_SMOKE | Freebuff | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | reports/review/graphing-calculator-build.md |
| 2 | 2 | 2026-12-27 | SECURITY | BLIND_AUDIT | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 2 | reports/review/graphing-calculator-security.md |
| 3 | 3 | 2026-12-27 | REVIEWER | BLIND_AUDIT | Claude Sonnet | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 2 | reports/review/graphing-calculator-lead.md |
| 3 | 4 | 2026-12-27 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FIXED 3 | reports/review/graphing-calculator-fixes.md |
| 5 | 5 | 2026-12-27 | TESTER | RE_VERIFY | Antigravity (Gemini) | PASS | PASS | PASS | PASS | PASS | N/A | PASS | CLEAN | reports/review/graphing-calculator-qa.md |
| 7 | 6 | 2026-12-27 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | CLEAN | reports/review/graphing-calculator-security.md |
| 8 | 8 | 2026-12-27 | PR_REVIEWER | PR_REVIEW | none (PR + CI check; no PR review) | N/A | N/A | N/A | N/A | N/A | N/A | N/A | n/a | Entry #8 |
| 9 | 9 | 2026-12-27 | FINAL_SIGNOFF | SIGN_OFF | Claude Opus | PASS | PASS | PASS | PASS | PASS | N/A | PASS | PASS | Entry #9 |

Next row: Step 9 `FINAL_SIGNOFF` / `SIGN_OFF` (Claude Opus). Rows are appended in step order; Steps 6 and 7 rows exist only when there is something to fix or recheck. Only the Step 9 row may write the final `PASS`.

---

## Fix Log (Append-Only — Every Fix or Accepted Finding Gets One Row)

| Fix # | Step | Finding ID | Severity | Where ([SEC:name] + line) | Change made | Verified by | Round | Status |
| :-: | :-: | :--- | :-: | :--- | :--- | :--- | :-: | :--- |
| 1 | 3 | L3-1 | High | [SEC:eval-call]+821 | `fromRad` made a function of the result so asin/acos/atan work | Code read; not run | 1 | Fixed |
| 2 | 3 | S2-1 | Med | [SEC:parse-expression]+799 | Added MAX_EXPR_LEN gate before tokenizing, new MSG.errTooLong | Code read; not run | 1 | Fixed |
| 3 | 3 | S2-2 | Med | [SEC:share]+1503 | Added SHARE_HASH_MAX 4000 gate before regex/decode/JSON.parse | Code read; not run | 1 | Fixed |
| 4 | 3 | L3-2 | Low | [SEC:parse-token]+580 | Covered by S2-1 length gate | Code read | 1 | Accepted |
| 5 | 5 | L3-1 | High | [SEC:eval-call]+821 | Confirmed asin/acos/atan in DEG and RAD and asin(x) plot | Antigravity (Gemini) Playwright | 1 | Fixed |
| 6 | 5 | S2-1 | Med | [SEC:parse-expression]+799 | Confirmed 201-char expression rejected in calculator and graph input | Antigravity (Gemini) Playwright | 1 | Fixed |
| 7 | 5 | S2-2 | Med | [SEC:share]+1503 | Confirmed 4001-char share hash rejected cleanly on load | Antigravity (Gemini) Playwright | 1 | Fixed |
| 8 | 5 | L3-2 | Low | [SEC:parse-token]+580 | Agreed: covered by S2-1 MAX_EXPR_LEN gate before tokenizing | Antigravity (Gemini) QA | 1 | Accepted |
| 9 | 7 | S2-1 | Med | [SEC:parse-expression]+801–804 | Rechecked MAX_EXPR_LEN rejection before tokenization; shared parser bounds calculator and graph expressions | Codex static source recheck | 1 | Fixed |
| 10 | 7 | S2-2 | Med | [SEC:share]+1506–1511 | Rechecked SHARE_HASH_MAX rejection before capture, decoding and JSON.parse | Codex static source recheck | 1 | Fixed |

---

## Detailed Pass Entries (Append-Only)

### Entry #1 — Step 1 — `BUILDER` (`SELF_SMOKE`) — `Freebuff` (`2026-12-27`)

- **Action Taken:** Built `src/graphing-calculator.html` (v2 single-file page, P0 CSP, Design B "Signs", hue-text) from the live `v1-site\GraphingCalculator` copy (index.html, assets/calc-engine.js, assets/app.js). Inlined the own recursive-descent expression parser and numeric evaluator (no code generation), history, memory keys, DEG/RAD, keypad, 4-function canvas grapher with zoom/pan/wheel/trace, table of values, CSV copy, root scan, PNG export, print view, `#graph=` share link and help tab. Browser storage was dropped (state lives in memory only). Wrote `reports/review/graphing-calculator-build.md`.
- **Fixes:** none.
- **Findings:** none.
- **Rubric Findings:** CSP/0-Net UNVERIFIED; Security UNVERIFIED; Big 5 UNVERIFIED; A11y/Theme UNVERIFIED; Size UNVERIFIED (130,495 B raw, 34,596 B gzip); Sync UNVERIFIED; Redesign UNVERIFIED. Step 1 is the builder draft; reviews start at Step 2.
- **Handoff Notes for Next Step:** Read the tag table in `reports/review/graphing-calculator-build.md` first. Main logic: `[SEC:constants]` line 386, `[SEC:parse-token]` line 572, `[SEC:parse-expression]` line 790, `[SEC:eval-node]` line 859, `[SEC:roots]` line 1351, `[SEC:table]` line 1413, `[SEC:share]` line 1476. DOM: `[SEC:calculator]` line 1640, `[SEC:render-graph]` line 1924, `[SEC:copy]` line 2422, `[SEC:print]` line 2550, `[SEC:theme]` line 2663, `[SEC:web-only]` line 2712. Self-checks on the file: static checks PASS (CSP equal to template P0; no storage/network/forbidden DOM APIs), `node --check` OK, Playwright Chromium on `file://` 58 checks 0 fail (0 outside requests, 0 console errors). The router runs the gate after Step 1.

### Entry #2 — Step 2 — `SECURITY` (`BLIND_AUDIT`) — `Codex` (`2026-12-27`)

- **Action Taken:** Static security audit of parser/evaluator, named limits, graph sampling, roots/table, share parsing, memory, clipboard, PNG and print blocks; targeted CSP, anchor and sink searches. No runtime checks or network requests.
- **Fixes:** none.
- **Findings:** S2-1 (Med): raw calculator/graph expressions lack a parser length gate. S2-2 (Med): share hash lacks a total size gate before decode/JSON parse. Both Open; see reports/review/graphing-calculator-security.md for line references and fixes.
- **Rubric Findings:** CSP/0-Net UNVERIFIED (static P0 directives observed; runtime not run); Security FAIL; Big 5 UNVERIFIED; A11y/Theme UNVERIFIED; Size UNVERIFIED; Sync UNVERIFIED; Redesign UNVERIFIED. Verdict: FAIL 2.
- **Handoff Notes for Next Step:** Step 3 must write its blind lead report before reading the security report, then resolve S2-1 and S2-2. Build tag table omits the actual [SEC:] anchor list; flag that scope defect in the lead review. No source or build report edits in Step 2.

### Entry #3 — Step 3 — `REVIEWER` (`BLIND_AUDIT`) — `Claude Sonnet` (`2026-12-27`)

- **Action Taken:** Blind read of parser, evaluator and share blocks; wrote lead report before opening the security report.
- **Fixes:** none.
- **Findings:** L3-1 (High): asin/acos/atan call a number as a function, so they always fail. L3-2 (Low): no tokenizer length cap. Build tag table omits the 55 [SEC:] anchors (grep used instead). Not reviewed: DOM controller, canvas, CSS/Design B.
- **Rubric Findings:** Security FAIL; all others UNVERIFIED. Verdict: FAIL 2.
- **Handoff Notes for Next Step:** See Entry #4.

### Entry #4 — Step 3 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-27`)

- **Action Taken:** Fixed L3-1, S2-1, S2-2 in `src/graphing-calculator.html`; accepted L3-2. Details in reports/review/graphing-calculator-fixes.md.
- **Fixes:** Fix #1 to #4.
- **Findings:** none new.
- **Rubric Findings:** all UNVERIFIED (no run). Verdict: FIXED 3.
- **Handoff Notes for Next Step:** Gate and QA should test asin/acos/atan in DEG and RAD, a 201-character expression, and a share hash over 4000 characters. Design B, DOM and canvas blocks were not reviewed in Step 3.

### Entry #5 — Step 5 — `TESTER` (`RE_VERIFY`) — `Antigravity (Gemini)` (`2026-12-27`)

- **Action Taken:** Ran Playwright Chromium QA on `src/graphing-calculator.html` (`file://`), verified `reports/review/batch-23-gate.txt` (`250 passed`, `GATE EXIT 0`), re-verified L3-1, S2-1, S2-2, and L3-2, tested worked numbers, Big 5 inputs, request/storage logs, theme/keyboard/responsive at 320/768/1280 px, and Design B checks. Wrote `reports/review/graphing-calculator-qa.md` and drafted `reports/graphing-calculator.json`.
- **Fixes:** Confirmed Fix #5 to #8 (L3-1, S2-1, S2-2 Fixed; L3-2 Accepted).
- **Findings:** none.
- **Rubric Findings:** CSP/0-Net PASS; Security PASS; Big 5 PASS; A11y/Theme PASS; Size PASS (82,645 B raw / 23,590 B gzip); Sync N/A; Redesign PASS. Verdict: CLEAN.
- **Handoff Notes for Next Step:** Ready for Step 8 PR review and Step 9 final sign-off; Steps 6 and 7 are n/a.

### Entry #6 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-27`)

- **Action Taken:** Round 1 focused recheck of S2-1 and S2-2: read Step 3 source diff first, round 1 fixes tail, and only the current parser/share guards and limit declarations. Appended recheck results to reports/review/graphing-calculator-security.md.
- **Fixes:** none; confirmed S2-1 and S2-2 Fixed in Fix Log #9–#10.
- **Findings:** none open in the rechecked security scope. S2-1: MAX_EXPR_LEN 200 checked before tokenize at lines 801–804. S2-2: SHARE_HASH_MAX 4000 checked before regex/decode/JSON.parse at lines 1506–1511.
- **Rubric Findings:** Security PASS (focused static recheck); CSP/0-Net UNVERIFIED; Big 5 UNVERIFIED; A11y/Theme UNVERIFIED; Size UNVERIFIED; Sync UNVERIFIED; Redesign UNVERIFIED. No runtime tests run in this step. Verdict: CLEAN.
- **Handoff Notes for Next Step:** Proceed to Step 8 PR review. This recheck closes the two security findings only; source unchanged by Step 7. No receipt-only finding was listed, so receipt validation was not applicable.

### Entry #8 — Step 8 — `PR_REVIEWER` (`PR_REVIEW`) — `n/a` (PR + CI check; no PR review) (`2026-12-27`)
- **Action Taken:** Pull request #19 (https://github.com/HelperCove/HelperCove.com-Reference-Copy/pull/19), head commit `49a315ef615a`; CI check `build-and-verify` passed. Step 8 is the PR + CI check only: no PR review is used in this pipeline. no PR review in this pipeline; PR open, CI passed Report: `reports/review/batch-23-pr.md`.
- **Fixes:** none
- **Findings:** none; Step 8 recorded `n/a` (PR open, CI passed; no PR review).
- **Rubric Findings:** No PR review in this pipeline. The gate and QA results above are unchanged.
- **Handoff Notes for Next Step:** Step 9 FINAL_SIGNOFF (Claude Opus).

### Entry #9 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2026-12-27`)
- **Action Taken:** Read the ledger rows and entries, report tails, `reports/review/batch-23-gate.txt` (GATE EXIT 0, 250/250; sha `a43e6d03e0f6` matches the snapshot and receipt), `reports/token-log.tsv` (Steps 1, 2, 3, 5, 7 lines present) and `reports/review/batch-23-pr.md` (PR #19, CI build-and-verify SUCCESS, Verdict `n/a`, matching the `8 PR n/a` mark). No source read or edited.
- **Fixes:** none. Receipt `steps.7_recheck` synced to `CLEAN` to match the ledger.
- **Findings:** none. L3-1 (High), S2-1, S2-2 (Med) Fixed and confirmed by QA and Codex recheck; L3-2 (Low) Accepted with reason. No open High/Med; rubric verdicts come from Antigravity (Gemini) and Codex, not the fixer.
- **Rubric Findings:** CSP/0-Net PASS; Security PASS; Big 5 PASS; A11y/Theme PASS; Size PASS; Sync N/A (no AI twin); Redesign PASS.
- **Handoff Notes for Next Step:** PASS. Step 10 close.

- **Re-sign-off (T53 L1b, Freebuff (Buffy), 2026-12-31):** receipt `reports/graphing-calculator.json` `sha256_dist` `78137e00ad01` -> `98d95cf3498d`; reason: T53 L1 Escape guard follow-up found by T41; proof: `reports/review/fix-T53-L1b.md`. Status comes from `scripts/build_and_stamp.py`.

- **Re-sign-off (master fix list, Claude Opus 5.6, 2026-12-31):** receipt `reports/graphing-calculator.json` `sha256_dist` `98d95cf3498d` -> `6fec3fa1de6c`; reason: master fix list changes in `src/graphing-calculator.html`; proof: `reports/review/fix-master-2026-12-31.md`. Same model made the fixes and ran the checks; no second reviewer. Status comes from `scripts/build_and_stamp.py`.
