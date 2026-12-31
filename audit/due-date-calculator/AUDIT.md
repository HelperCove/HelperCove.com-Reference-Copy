# AUDIT REPORT — Due Date / Pregnancy Calculator (`due-date-calculator`)

## Current Snapshot (Update After Each Pass)
- **Status:** `PASS`
- **Version:** `v2.0.0`
- **Batch:** `batch-08` (plan `todo/batch-08.md`, status `todo/batch-08-STATUS.md`)
- **Current Lineage:** Built by `Freebuff (Step 1 BUILDER / SELF_SMOKE; DRAFT)` → `Codex (Step 2 SECURITY / BLIND_AUDIT; FAIL 1)` → `Claude Sonnet (Step 3 REVIEWER + FIXER; FIXED 1)` → `Antigravity (Gemini) (Step 5 TESTER / RE_VERIFY; CLEAN)` → `Codex (Step 7 SECURITY / RE_VERIFY; CLEAN)` → PR Review by `n/a - owner skipped the Copilot review (PR #3; CI passed; Copilot not available for this account)` → Final Sign-off by `Claude Opus (Step 9 FINAL_SIGNOFF / SIGN_OFF; PASS)`
- **Steps:** `1 Build OK · 2 Security FAIL 1 · 3 Lead+Fix FIXED 1 · 4 Gate OK · 5 QA CLEAN · 6 Fix n/a · 7 Recheck CLEAN · 8 PR n/a · 9 Final PASS (pass 9) · 10 Close OK`
- **Dist Size:** `32,742 B raw / 10,730 B gzip` *(Budget: <= 10 MB / <= 3 MB)*
- **CSP (`connect-src 'none'`, `P0`):** `PASS`
- **Redesign (Design B "Signs"):** `PASS`
- **SHA-256 (`dist/`):** `5c5a9821ad6505b8f547d8d74afe55332044a579c9992641c6855234e7eedabd`
- **Last Updated:** `2026-12-26` (Step 9)

---

## Grading Rubric Ledger (Append-Only — Never Delete Rows)

| Step | Pass # | Date | Role | Mode | Model | CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign | Verdict | Ref |
| :-: | :-: | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | 1 | 2026-12-26 | BUILDER | SELF_SMOKE | Freebuff | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | Entry #1 |
| 2 | 2 | 2026-12-26 | SECURITY | BLIND_AUDIT | Codex | PASS | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 1 | Entry #2 |
| 3 | 3 | 2026-12-26 | REVIEWER | BLIND_AUDIT | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 0 | Entry #3 |
| 3 | 4 | 2026-12-26 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FIXED 1 | Entry #4 |
| 5 | 5 | 2026-12-26 | TESTER | RE_VERIFY | Antigravity (Gemini) | PASS | PASS | PASS | PASS | PASS | PASS | PASS | CLEAN | Entry #5 |
| 7 | 6 | 2026-12-26 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | CLEAN | Entry #6 |
| 8 | 8 | 2026-12-26 | PR_REVIEWER | PR_REVIEW | GitHub Copilot (skipped by owner; n/a) | N/A | N/A | N/A | N/A | N/A | N/A | N/A | n/a | Entry #8 |
| 9 | 9 | 2026-12-26 | FINAL_SIGNOFF | SIGN_OFF | Claude Opus | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | Entry #9 |

Next row: Step 9 `FINAL_SIGNOFF` / `SIGN_OFF` (Claude Opus). Rows are appended in step order; Steps 6 and 7 rows exist only when there is something to fix or recheck. Only the Step 9 row may write the final `PASS`.

---

## Fix Log (Append-Only — Every Fix or Accepted Finding Gets One Row)

| Fix # | Step | Finding ID | Severity | Where ([SEC:name] + line) | Change made | Verified by | Round | Status |
| :-: | :-: | :--- | :-: | :--- | :--- | :--- | :-: | :--- |
| 1 | 3 | S2-1 | Low | [SEC:copy]+871-886 | `legacyCopy` now declares `ta` outside `try` and removes it in `finally` (success and failure). | Static re-read of the edited block; ids, JSDoc and anchors unchanged. Not run in a browser. | 1 | Fixed |
| 2 | 3 | L3-1 | Low | [SEC:events-input]+791 | None: the status line only confirms a Copy or Download; the next action replaces it and Reset clears it. | Code read. | 1 | Accepted |
| 3 | 5 | S2-1 | Low | [SEC:copy]+871-886 | Re-verified `ta.remove()` in `finally` via code read and `file://` Copy test (0 textareas left). | Antigravity (Gemini) | 1 | Fixed |
| 4 | 5 | L3-1 | Low | [SEC:events-input]+791 | Agreed with Accepted reason: status line only confirms Copy/Download and resets cleanly. | Antigravity (Gemini) | 1 | Accepted |
| 5 | 7 | S2-1 | Low | [SEC:copy]+871-887 | Rechecked Step 3 cleanup fix; no source changes. Textarea removal runs in finally. | Codex: current block review plus 7/7 isolated Node stub cases using a transcription; no retained nodes, expected boolean returns. No browser run. | 1 | Fixed |

---

## Detailed Pass Entries (Append-Only)

### Entry #1 — Step 1 — `BUILDER` (`SELF_SMOKE`) — `Freebuff` (`2026-12-26`)
- **Action Taken:** Built `src/due-date-calculator.html` (v2, P0, single file, 1,014 lines, 50,854 B raw / 15,256 B gzip) from the live `DueDateCalculator` copy: LMP and conception methods, cycle length 21-45, as-of date with Use today, estimated due date with weekday and long date, gestational age, countdown and trimester, estimated conception date, cycle-adjust note, 42-week overdue warning, Copy results, Download summary, Reset and Escape, theme toggle; added the prose how-to, formula table, limits and FAQ panels.
- **Fixes:** none.
- **Findings:** none.
- **Rubric Findings:** Engine parity against the live `assets/calc.js`: all 14 live test cases match (dates and numbers), plus edge cases (empty, huge and wrong-type input; cycle 20/46/29.5/abc/100; impossible dates and leap day; future date; as-of before start; overdue boundary 294 vs 295; due today; singular wording). Node stub-DOM run passed: idle hint, render, error states, method switch, copy, download, Reset/Escape, theme toggle. CSP/0-Net, Big 5, a11y/theme, size, sync and redesign stay UNVERIFIED until the gate and reviews run. Details: `reports/review/due-date-calculator-build.md`.
- **Handoff Notes for Next Step:** Step 2 `SECURITY` / `BLIND_AUDIT` (Codex) on `src/due-date-calculator.html`; read scope is the tag table in `reports/review/due-date-calculator-build.md`.

### Entry #2 — Step 2 — `SECURITY` (`BLIND_AUDIT`) — `Codex` (`2026-12-26`)
- **Action Taken:** Static audit of the 17 security anchor blocks, CSP, input labels and API/sink matches; no network requests or source edits. Report: `reports/review/due-date-calculator-security.md`.
- **Fixes:** none.
- **Findings:** S2-1 (Low, Open): `[SEC:copy]+871-884` leaves an appended textarea containing the pregnancy summary when select/execCommand throws; move removal into finally.
- **Rubric Findings:** P0 CSP and absence of automatic network/storage sinks verified statically. Bounded numeric parsing, UTC formulas, textContent rendering, fixed plain-text export, labels/live regions and keyboard listeners reviewed. Browser clipboard behavior, visual accessibility, size and sync were not run.
- **Handoff Notes for Next Step:** Step 3 must write its independent lead findings before reading the security report, then resolve or accept S2-1 and record the disposition in the Fix Log. Verdict: FAIL 1.

### Entry #3 — Step 3 — `REVIEWER` (`BLIND_AUDIT`) — `Claude Sonnet` (`2026-12-26`)
- **Action Taken:** Read the Zone 3 and Zone 4 script (lines 286-1000) before opening the security report. Report: `reports/review/due-date-calculator-lead.md`.
- **Fixes:** none.
- **Findings:** L3-1 (Low): the status line can outlive a changed input. No High or Medium findings.
- **Rubric Findings:** All 17 `[SEC:]` anchors match the tag table. Formulas, strict parsing, textContent output, no storage or network and the fixed download name were read in code. Markup, CSS, contrast, layout and saved-copy behavior were not read or run, so they stay UNVERIFIED.
- **Handoff Notes for Next Step:** Fixer pass follows in the same session.

### Entry #4 — Step 3 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-26`)
- **Action Taken:** Read the security report and merged S2-1 with the lead findings. Edited only `legacyCopy` in `src/due-date-calculator.html`. Log: `reports/review/due-date-calculator-fixes.md`.
- **Fixes:** S2-1 Fixed (Fix #1); L3-1 Accepted (Fix #2).
- **Findings:** none new.
- **Rubric Findings:** The textarea is now removed in `finally`, so the guarantee in the JSDoc holds on a throw. Not run in a browser.
- **Handoff Notes for Next Step:** Step 4 gate, then Step 5 QA. Re-check Copy on `file://` and that `legacyCopy` still returns a boolean. Design B visuals, contrast and layout remain UNVERIFIED.

### Entry #5 — Step 5 — `TESTER` (`RE_VERIFY`) — `Antigravity (Gemini)` (`2026-12-26`)
- **Action Taken:** Verified `reports/review/batch-08-gate.txt` (74/74 passed, `GATE EXIT 0`), re-read `[SEC:copy]+871-886`, and ran Playwright Chromium checks on `src/due-date-calculator.html` via `file://` (Big 5 inputs, worked numbers, Copy/Escape, theme toggle, 320/768/1280 px layout, Design B shell, 0-net request log). Wrote `reports/review/due-date-calculator-qa.md` and drafted `reports/due-date-calculator.json`.
- **Fixes:** none (confirmed S2-1 Fixed, L3-1 Accepted).
- **Findings:** none.
- **Rubric Findings:** All 7 rubric categories PASS: exact P0 CSP with 0 external requests and 0 console/page errors; S2-1 closed with 0 stray textareas after `file://` Copy; worked numbers (LMP, cycle 32, overdue >42w, conception) and Big 5 error cases verified; Escape resets and focuses `#dateInput`; theme toggle works; 0 horizontal overflow at 320/768/1280 px; Design B shell and `[data-web-only]` hiding on `file://` verified; dist size `32,733 B raw / 10,720 B gzip`.
- **Handoff Notes for Next Step:** QA CLEAN; ready for Step 8 PR review and Step 9 final sign-off.

### Entry #6 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-26`)
- **Action Taken:** Round 1 recheck limited to the Step 3 diff, S2-1 fix note and current `[SEC:copy]+871-887`. Appended recheck to `reports/review/due-date-calculator-security.md`.
- **Fixes:** none; confirmed S2-1 Fixed (Fix #5, round 1).
- **Findings:** none new. S2-1 cleanup now runs in finally on success and exception paths.
- **Rubric Findings:** Focused security recheck CLEAN. Seven isolated Node stub cases using a transcription of the reviewed function passed: success, false, missing command, selection exception, copy exception, append exception and creation exception; expected booleans and zero retained nodes verified. No browser run or broader rubric recheck.
- **Handoff Notes for Next Step:** Step 8 PR review; S2-1 is closed. Verdict: CLEAN.

### Entry #8 — Step 8 — `PR_REVIEWER` (`PR_REVIEW`) — `n/a` (owner skip; GitHub Copilot) (`2026-12-26`)
- **Action Taken:** Pull request #3 (https://github.com/HelperCove/HelperCove.com-Reference-Copy/pull/3), head commit `610538db8606`; CI check `build-and-verify` passed. GitHub Copilot review was not run: GitHub Copilot code review is not available for this account; owner skipped the review; PR open, CI passed. Report: `reports/review/batch-08-pr.md`.
- **Fixes:** none
- **Findings:** none; Step 8 recorded `n/a` (owner skipped the Copilot review).
- **Rubric Findings:** No PR review by GitHub Copilot. The gate and QA results above are unchanged.
- **Handoff Notes for Next Step:** Step 9 FINAL_SIGNOFF (Claude Opus).

### Entry #9 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2026-12-26`)
- **Action Taken:** Read the brief, this ledger's tables and entries, report verdict lines, `reports/review/batch-08-gate.txt`, `reports/token-log.tsv`, `reports/review/batch-08-pr.md` and the receipt. No source read or edited.
- **Fixes:** none. Receipt: `7_recheck` set to `CLEAN` to match the Steps line (Entry #6); Fix Log row 5 copied into `fix_log`; `final_signoff`, `signers.pr_reviewer`, `signers.final` and `9_final` set.
- **Findings:** none new. S2-1 (Low) Fixed (row 3 QA `file://` Copy, 0 textareas left; row 5 Codex recheck, 7/7 Node stub cases). L3-1 (Low) Accepted with reason; QA agreed. No open High/Med. Note: pass/entry #7 unused (Step 8 took #8); numbering gap only, no breach.
- **Rubric Findings:** Rows 1-7 verdicts come from Antigravity QA (Entry #5) and Codex (Entries #2, #6); neither fixed the page (fixer: Claude Sonnet). Gate log is the latest run: `[OK] due-date-calculator` sha `dd8af715651a` (32,733 B), 74/74, GATE EXIT 0; sha matches snapshot and receipt. Step 8 `n/a` matches `batch-08-pr.md` (owner skip; PR #3 open, CI passed). Token log lines present for Steps 1, 2, 3, 5, 7 r1.
- **Handoff Notes for Next Step:** Step 10 close (runner). **PASS.**

- **Re-sign-off (T53 L1, Freebuff (Buffy), 2026-12-31):** receipt `reports/due-date-calculator.json` `sha256_dist` `d124e611a080` -> `8529e98da918`; reason: T53 L1 Escape guard in `src/due-date-calculator.html`; proof: `reports/review/fix-T53-L1.md`. Status comes from `scripts/build_and_stamp.py`.

- **Re-sign-off (master fix list, Claude Opus 5.6, 2026-12-31):** receipt `reports/due-date-calculator.json` `sha256_dist` `8529e98da918` -> `5c5a9821ad65`; reason: master fix list changes in `src/due-date-calculator.html`; proof: `reports/review/fix-master-2026-12-31.md`. Same model made the fixes and ran the checks; no second reviewer. Status comes from `scripts/build_and_stamp.py`.
