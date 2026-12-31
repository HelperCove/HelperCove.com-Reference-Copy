# AUDIT REPORT — Calorie / TDEE Calculator (`calorie-tdee-calculator`)

## Current Snapshot (Update After Each Pass)
- **Status:** `PASS`
- **Version:** `v2.0.0`
- **Batch:** `batch-06` (plan `todo/batch-06.md`, status `todo/batch-06-STATUS.md`)
- **Current Lineage:** Built by `Freebuff (Step 1 BUILDER / SELF_SMOKE; DRAFT)` → `Codex (Step 2 SECURITY / BLIND_AUDIT; FAIL 1)` → `Claude Sonnet (Step 3 REVIEWER / BLIND_AUDIT; FAIL 4) → (Step 3 FIXER / DEPENDENT_REVIEW; FIXED 5)` → `Antigravity (Gemini) (Step 5 TESTER / RE_VERIFY; CLEAN)` → `Codex (Step 7 SECURITY / RE_VERIFY; CLEAN; round 1)` → PR Review by `n/a - owner skipped the Copilot review (PR #3; CI passed; Copilot not available for this account)` → Final Sign-off by `Claude Opus (Step 9 FINAL_SIGNOFF / SIGN_OFF; PASS)`
- **Steps:** `1 Build OK · 2 Security FAIL 1 · 3 Lead+Fix FIXED 5 · 4 Gate OK · 5 QA CLEAN · 6 Fix n/a · 7 Recheck CLEAN · 8 PR n/a · 9 Final PASS (pass 10) · 10 Close OK`
- **Dist Size:** `39,614 B raw / 12,102 B gzip` *(Budget: <= 10 MB / <= 3 MB)*
- **CSP (`connect-src 'none'`, `P0`):** `PASS`
- **Redesign (Design B "Signs"):** `PASS`
- **SHA-256 (`dist/`):** `b0396a198da417053a059af4bbbcb7737b4e22b1026864ad9ad0ce480eda63d0`
- **Last Updated:** `2026-12-26` (Step 9)

---

## Grading Rubric Ledger (Append-Only — Never Delete Rows)

| Step | Pass # | Date | Role | Mode | Model | CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign | Verdict | Ref |
| :-: | :-: | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | 1 | 2026-12-26 | BUILDER | SELF_SMOKE | Freebuff | PASS | UNVERIFIED | PASS | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | DRAFT | Entry #1 |

| 2 | 2 | 2026-12-26 | SECURITY | BLIND_AUDIT | Codex | PASS | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 1 | Entry #2 |
| 3 | 3 | 2026-12-26 | REVIEWER | BLIND_AUDIT | Claude Sonnet | PASS | UNVERIFIED | PASS | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | FAIL 4 | Entry #3 |
| 3 | 4 | 2026-12-26 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | PASS | UNVERIFIED | PASS | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | FIXED 5 | Entry #4 |
| 5 | 5 | 2026-12-26 | TESTER | RE_VERIFY | Antigravity (Gemini) | PASS | PASS | PASS | PASS | PASS | N/A | PASS | CLEAN | Entry #5 |

| 7 | 6 | 2026-12-26 | SECURITY | RE_VERIFY | Codex | UNVERIFIED | PASS | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | CLEAN | Entry #6 |
| 8 | 8 | 2026-12-26 | PR_REVIEWER | PR_REVIEW | GitHub Copilot (skipped by owner; n/a) | N/A | N/A | N/A | N/A | N/A | N/A | N/A | n/a | Entry #8 |
| 9 | 9 | 2026-12-26 | FINAL_SIGNOFF | SIGN_OFF | Claude Opus | PASS | PASS | PASS | PASS | PASS | N/A | PASS | PASS | Entry #9 |
| 9 | 10 | 2026-12-26 | FINAL_SIGNOFF | SIGN_OFF | Claude Opus | PASS | PASS | PASS | PASS | PASS | N/A | PASS | PASS | Entry #10 |

Next row: Step 10 close (runner). Rows are appended in step order; Steps 6 and 7 rows exist only when there is something to fix or recheck. Only the Step 9 row may write the final `PASS`.

---

## Fix Log (Append-Only — Every Fix or Accepted Finding Gets One Row)

| Fix # | Step | Finding ID | Severity | Where ([SEC:name] + line) | Change made | Verified by | Round | Status |
| :-: | :-: | :--- | :-: | :--- | :--- | :--- | :-: | :--- |
| 1 | 3 | S2-1 | Low | [SEC:messages]+297 | Full 27-anchor map written in reports/review/calorie-tdee-calculator-fixes.md; no source change | Grep of `[SEC:` against the map | 1 | Fixed |
| 2 | 3 | L3-2 | Low | [SEC:events-inputs]+1163 | None; errors on first chip click match live tool | Source read | 1 | Accepted |
| 3 | 3 | L3-3 | Low | markup+218 | None; aria-labelledby on a role-less div is harmless, h2 names the area | Source read | 1 | Accepted |
| 4 | 3 | L3-4 | Low | [SEC:events-actions]+1187 | None; Escape reset is a kept shortcut | Source read, brief rule | 1 | Accepted |
| 5 | 3 | L3-1 | Low | build report tag table | None; merged with S2-1, builder report not edited | Grep of `[SEC:` | 1 | Accepted |
| 6 | 5 | S2-1 | Low | [SEC:messages]+297 | Confirmed all 27 [SEC:] anchors and line numbers match src/calorie-tdee-calculator.html | Antigravity (Gemini) Step 5 QA | 1 | Fixed |
| 7 | 5 | L3-2 | Low | [SEC:events-inputs]+1163 | Confirmed Accepted; matches live tool, no data risk | Antigravity (Gemini) Step 5 QA | 1 | Accepted |
| 8 | 5 | L3-3 | Low | markup+218 | Confirmed Accepted; harmless, h2 names section | Antigravity (Gemini) Step 5 QA | 1 | Accepted |
| 9 | 5 | L3-4 | Low | [SEC:events-actions]+1187 | Confirmed Accepted; Escape reset verified in Playwright, brief keeps shortcuts | Antigravity (Gemini) Step 5 QA | 1 | Accepted |
| 10 | 5 | L3-1 | Low | build report tag table | Confirmed Accepted; covered by S2-1 anchor map | Antigravity (Gemini) Step 5 QA | 1 | Accepted |

| 11 | 7 | S2-1 | Low | [SEC:messages]+297; [SEC:controller]+820 | Rechecked documentation fix: all 27 anchor names and exact source line numbers match; no omissions or duplicates | Codex automated anchor-map comparison | 1 | Fixed |

---

## Detailed Pass Entries (Append-Only)

### Entry #1 — Step 1 — `BUILDER` (`SELF_SMOKE`) — `Freebuff` (`2026-12-26`)
- **Action Taken:** Built `src/calorie-tdee-calculator.html` (1,198 lines, 64,293 bytes raw / 18,274 bytes gzip) from the live copy in `v1-site\CalorieTdeeCalculator` and `src/template-master.html` only; wrote `reports/review/calorie-tdee-calculator-build.md`. Kept the Mifflin-St Jeor equation, the +5 / -161 sex constants, the five activity factors, exact unit conversions, ranges, half-up rounding, breakdown, warnings, copy and reset; added Download .txt with a fixed name and a clipboard fallback. [SECURITY] parseNumber caps input length and uses an anchored plain-decimal regex; all output uses textContent.
- **Fixes:** none
- **Findings:** none
- **Rubric Findings:** CSP/0-Net PASS (static check: exact P0 meta line, no network, storage or HTML-injection API text in the file); Big 5 PASS (empty, huge, negative, letters and exponent inputs run in Node on the extracted Zone 3 logic, 0 failures); Size PASS (measured 64,293 bytes raw / 18,274 bytes gzip, under budget); Security, A11y/Theme, Sync and Redesign UNVERIFIED (no browser and no gate run in this session).
- **Handoff Notes:** Step 2 SECURITY (Codex) should check parseNumber bounds and the Blob download block. Gate/QA should verify the live examples in a browser: man 30 y, 80 kg, 180 cm, moderate, -500 -> BMR 1,780, TDEE 2,759, target 2,259; woman 30 y, 60 kg, 165 cm, sedentary -> BMR 1,320, TDEE 1,584, target 1,584. Extreme valid inputs can give BMR <= 0: the page shows an error message (MSG.bmrNonPositive) instead of a negative number.

### Entry #2 — Step 2 — `SECURITY` (`BLIND_AUDIT`) — `Codex` (`2026-12-26`)
- **Action Taken:** Independently reviewed the complete source, brief facts/rules and builder tag table. Wrote `reports/review/calorie-tdee-calculator-security.md`; no source changes or network requests.
- **Fixes:** none
- **Findings:** S2-1 (Low, Open): builder tag table omits all 27 actual [SEC:] anchors; Step 3 should document their complete mapping in its permitted outputs.
- **Rubric Findings:** CSP/0-Net PASS by static inspection (exact P0 and no automatic network/storage sinks); Security FAIL for incomplete audit scope documentation. 24 focused Node assertions passed for formulas, conversion, rounding, formatting, invalid input and prototype-name rejection. Remaining rubric categories UNVERIFIED; browser and gate not run.
- **Handoff Notes:** Step 3 Lead+Fix resolves or accepts S2-1; preserve the builder report and source unless independent findings require source edits. Browser QA still needs clipboard, Blob download and keyboard/accessibility verification.

### Entry #3 — Step 3 — `REVIEWER` (`BLIND_AUDIT`) — `Claude Sonnet` (`2026-12-26`)
- **Action Taken:** Read the whole page and the build report; wrote `reports/review/calorie-tdee-calculator-lead.md` before opening the security report.
- **Fixes:** none
- **Findings:** L3-1 to L3-4, all Low (anchor map missing from tag table, errors on first chip click, aria-labelledby on a role-less div, Escape resets form). No High or Medium.
- **Rubric Findings:** CSP/0-Net PASS and Big 5 PASS by static read; Size PASS (builder measure). Security, A11y/Theme, Sync, Redesign UNVERIFIED (no browser run).
- **Handoff Notes:** Fixer merges S2-1.

### Entry #4 — Step 3 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2026-12-26`)
- **Action Taken:** Merged S2-1 from the security report; wrote `reports/review/calorie-tdee-calculator-fixes.md` with the full [SEC:] anchor map. No source edits.
- **Fixes:** S2-1 Fixed (documentation); L3-1 to L3-4 Accepted (see Fix Log 1-5).
- **Findings:** none new.
- **Rubric Findings:** unchanged from Entry #3; browser checks left to Steps 4 and 5.
- **Handoff Notes:** Step 4 gate and Step 5 QA should check theme, 320/768/1280 px, file:// copy, clipboard and download.

### Entry #5 — Step 5 — `TESTER` (`RE_VERIFY`) — `Antigravity (Gemini)` (`2026-12-26`)
- **Action Taken:** Reviewed build/lead/fixes/security reports and `reports/review/batch-06-gate.txt` (`GATE EXIT 0`, 64 passed). Ran Playwright browser checks on `file://` for worked numbers (metric man, metric woman, imperial equivalence), Big 5 inputs (empty, huge, negative, letters, exponent), Copy/Download `.txt`/Escape reset, request log (0 external requests, 0 console/page errors), and Design B shell/theme/overflow at 320/768/1280 px. Verified all 27 `[SEC:]` anchors in `fixes.md` against source. Wrote `reports/review/calorie-tdee-calculator-qa.md` and drafted `reports/calorie-tdee-calculator.json`.
- **Fixes:** Confirmed S2-1 Fixed and L3-1 to L3-4 Accepted (Fix Log 6-10).
- **Findings:** none new.
- **Rubric Findings:** CSP/0-Net PASS, Security PASS, Big 5 PASS, A11y/Theme PASS, Size PASS (39,605 B raw / 12,094 B gzip), Sync N/A (P0), Redesign PASS.
- **Handoff Notes:** Ready for Step 8 PR Review and Step 9 Final Sign-off.

### Entry #6 — Step 7 — `SECURITY` (`RE_VERIFY`) — `Codex` (`2026-12-26`)
- **Action Taken:** Round 1 recheck limited to S2-1, the documentation fix in `reports/review/calorie-tdee-calculator-fixes.md`. Compared its anchor map with source anchor declarations only; no source blocks were changed by the fix.
- **Fixes:** none (verification only).
- **Findings:** S2-1 Fixed: all 27 anchor names, order and exact line numbers match the source; no missing or duplicate anchors. Fix Log #11 records current status.
- **Rubric Findings:** Security PASS for the rechecked finding; verdict CLEAN. Other rubric categories UNVERIFIED in this scoped recheck; no browser, gate or broader security rerun.
- **Handoff Notes:** Continue to Step 8 PR Review. No blocker from this security recheck.

### Entry #8 — Step 8 — `PR_REVIEWER` (`PR_REVIEW`) — `n/a` (owner skip; GitHub Copilot) (`2026-12-26`)
- **Action Taken:** Pull request #3 (https://github.com/HelperCove/HelperCove.com-Reference-Copy/pull/3), head commit `3c3fc9ef1433`; CI check `build-and-verify` passed. GitHub Copilot review was not run: GitHub Copilot code review is not available for this account; owner skipped the review; PR open, CI passed. Report: `reports/review/batch-06-pr.md`.
- **Fixes:** none
- **Findings:** none; Step 8 recorded `n/a` (owner skipped the Copilot review).
- **Rubric Findings:** No PR review by GitHub Copilot. The gate and QA results above are unchanged.
- **Handoff Notes for Next Step:** Step 9 FINAL_SIGNOFF (Claude Opus).

### Entry #9 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2026-12-26`)
- **Action Taken:** Read the brief, this ledger, the lead/security/qa/fixes reports, `reports/review/batch-06-gate.txt`, `reports/token-log.tsv`, `reports/review/batch-06-pr.md` and `todo/batch-06-STATUS.md`. No source read or edited.
- **Fixes:** none. Receipt `7_recheck` corrected from `n/a` to `CLEAN` to match Entry #6 and the Steps line; Fix Log #11 copied into the receipt `fix_log`.
- **Findings:** none new. S2-1 (Low) Fixed (documentation), confirmed by QA (Fix #6) and Codex recheck (Fix #11); L3-1..L3-4 (Low) Accepted with reasons, agreed by QA. No open High/Med.
- **Rubric Findings:** Rows 1-7 verdicts come from Codex (Entries #2, #6) and Antigravity QA (Entry #5); neither fixed the page. Gate log is the latest run: `[OK] calorie-tdee-calculator` sha `dff7cf10d119` matches snapshot and receipt; 64/64, GATE EXIT 0. Step 8 `n/a` matches `batch-06-pr.md` (owner skip; PR #3 open, CI passed). Token log lines present for Steps 1, 2, 3, 5, 7. No integrity breach recorded.
- **Handoff Notes for Next Step:** Step 10 close (runner). **PASS.**

### Entry #10 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2026-12-26`)
- **Action Taken:** Batch re-run of Step 9 (paint-calculator had FAILed). Re-read the brief, this ledger, `batch-06-gate.txt`, `batch-06-pr.md`, `token-log.tsv` and `todo/batch-06-STATUS.md`. No source read or edited.
- **Fixes:** none. Receipt `9_final` set to this pass number.
- **Findings:** none new; nothing has changed since Entry #9. S2-1 Fixed; L3-1..L3-4 Accepted. No open High/Med.
- **Rubric Findings:** Gate sha `dff7cf10d119` still matches the snapshot and receipt; 64/64, GATE EXIT 0. Step 8 `n/a` matches `batch-06-pr.md`. Entry #9 verdicts confirmed.
- **Handoff Notes for Next Step:** Step 10 close (runner). **PASS.**

- **Re-sign-off (T53 L1, Freebuff (Buffy), 2026-12-31):** receipt `reports/calorie-tdee-calculator.json` `sha256_dist` `86f6fdaccb2f` -> `76410b88b42d`; reason: T53 L1 Escape guard in `src/calorie-tdee-calculator.html`; proof: `reports/review/fix-T53-L1.md`. Status comes from `scripts/build_and_stamp.py`.

- **Re-sign-off (master fix list, Claude Opus 5.6, 2026-12-31):** receipt `reports/calorie-tdee-calculator.json` `sha256_dist` `76410b88b42d` -> `b0396a198da4`; reason: master fix list changes in `src/calorie-tdee-calculator.html`; proof: `reports/review/fix-master-2026-12-31.md`. Same model made the fixes and ran the checks; no second reviewer. Status comes from `scripts/build_and_stamp.py`.
