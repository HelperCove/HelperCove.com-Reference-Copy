# AUDIT REPORT — Calendar Maker (`calendar-maker`)

## Current Snapshot (Update After Each Pass)
- **Status:** `DRAFT`
- **Version:** `v2.0.0`
- **Batch:** `batch-38` (plan `todo/batch-38.md`, status `todo/batch-38-STATUS.md`)
- **Current Lineage:** Built by `Freebuff (Step 1 BUILDER / SELF_SMOKE; DRAFT)` → `Codex (Step 2 SECURITY / BLIND_AUDIT; FAIL 1)` → `Claude Sonnet (Step 3 REVIEWER / BLIND_AUDIT; FAIL 1)` → `Claude Sonnet (Step 3 FIXER / DEPENDENT_REVIEW; FIXED 1)` → `Antigravity (Gemini) (Step 5 TESTER / RE_VERIFY; CLEAN)` → PR + CI: `n/a - no PR review; PR #34 open, CI passed` → Final Sign-off by `Claude Opus (Step 9 FINAL_SIGNOFF / SIGN_OFF; PASS)`
- **Steps:** `1 Build OK · 2 Security FAIL 1 · 3 Lead+Fix FIXED 1 · 4 Gate OK · 5 QA CLEAN · 6 Fix n/a · 7 Recheck n/a · 8 PR n/a · 9 Final PASS · 10 Close OK`
- **Dist Size:** `74,711 B raw / 19,644 B gzip` *(Budget: <= 10 MB / <= 3 MB)*
- **CSP (`connect-src 'none'`, `P0`):** `PASS`
- **Redesign (Design B "Signs"):** `PASS`
- **SHA-256 (`dist/`):** `10772864b507b2856fc6ece4126aea49ac4e0b6dd48da6e7adff18d25cfc6f56`
- **Last Updated:** `2027-01-01`

---

## Grading Rubric Ledger (Append-Only — Never Delete Rows)

| Step | Pass # | Date | Role | Mode | Model | CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign | Verdict | Ref |
| :-: | :-: | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- |
| 1 | 1 | 2027-01-01 | BUILDER | SELF_SMOKE | Freebuff | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | DRAFT | audit/calendar-maker/AUDIT.md |
| 2 | 2 | 2027-01-01 | SECURITY | BLIND_AUDIT | Codex | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 1 | reports/review/calendar-maker-security.md |
| 3 | 3 | 2027-01-01 | REVIEWER | BLIND_AUDIT | Claude Sonnet | UNVERIFIED | UNVERIFIED | FAIL | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FAIL 1 | reports/review/calendar-maker-lead.md |
| 3 | 4 | 2027-01-01 | FIXER | DEPENDENT_REVIEW | Claude Sonnet | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | UNVERIFIED | FIXED 1 | reports/review/calendar-maker-fixes.md |
| 5 | 5 | 2027-01-01 | TESTER | RE_VERIFY | Antigravity (Gemini) | PASS | PASS | PASS | PASS | PASS | PASS | PASS | CLEAN | reports/review/calendar-maker-qa.md |
| 8 | 6 | 2027-01-01 | PR_REVIEWER | PR_REVIEW | none (PR + CI check; no PR review) | N/A | N/A | N/A | N/A | N/A | N/A | N/A | n/a | Entry #6 |
| 9 | 7 | 2027-01-01 | FINAL_SIGNOFF | SIGN_OFF | Claude Opus | PASS | PASS | PASS | PASS | PASS | PASS | PASS | PASS | Entry #7 |

Next row: Step 9 `FINAL_SIGNOFF` / `SIGN_OFF` (Claude Opus). Rows are appended in step order; Steps 6 and 7 rows exist only when there is something to fix or recheck. Only the Step 9 row may write the final `PASS`.

---

## Fix Log (Append-Only — Every Fix or Accepted Finding Gets One Row)

| Fix # | Step | Finding ID | Severity | Where ([SEC:name] + line) | Change made | Verified by | Round | Status |
| :-: | :-: | :--- | :-: | :--- | :--- | :--- | :-: | :--- |
| 1 | 3 | L3-1 | Med | [SEC:build-preview] 1110-1140 | Anchor-driven types (weekly, daily, meal, chore) filter events/custom by the anchor week's years and use the week-start year for the holiday note and warning | Node on extracted Zone 3: anchor 2027-03-01 with Year 2026 keeps 2027 events; week 2026-12-28..2027-01-03 shows both years; daily 2029 shows no-data warning; monthly and weekly defaults unchanged | 1 | Fixed |
| 2 | 3 | L3-2 | Low | [SEC:events-form] 1695-1704 | None: edit into a full year skips the 200 cap; memory-only, sheet still cuts at 200 | Read only | 1 | Accepted |
| 3 | 3 | L3-3 | Low | [SEC:build-monthly] 878 | None: Sunday-start week number is the ISO week of the Sunday; spec defines Monday start only | Read only | 1 | Accepted |
| 4 | 3 | L3-4 | Low | [SEC:build-yearly] 895 | None: JSDoc mentions an unused `custom` param, comment only | Read only | 1 | Accepted |
| 5 | 3 | S2-1 | Med | [SEC:constants]+375 | None: tag table is a risk table, not a read map; all 23 anchors listed by Grep and read; build report cannot be edited in this step | Grep of `[SEC:` (23 anchors) | 1 | Accepted |

---

## Detailed Pass Entries (Append-Only)

### Entry #1 — Step 1 — `BUILDER` (`SELF_SMOKE`) — `Freebuff` (`2027-01-01`)

- **Action Taken:** Built `src/calendar-maker.html` from `C:/WEBSITES/_team/specs/build/calendar-maker.md` (Calendar Maker, class A / effort M, P0). One self-contained page: 8 planner types (monthly, yearly, weekly, daily, habit, meal, chore, to-do), options for year 2020–2040, month, anchor date, week start, paper A4/Letter, orientation, 4 themes, font size, layout toggles, 4 holiday sets (US, UK, CA, AU; static tables 2026–2028 only), in-memory events (max 200/year) and custom dates (max 100/year), preview sheet, and Print / Save as PDF through an injected `@page` rule. Wrote `reports/review/calendar-maker-build.md` and this ledger.
- **Fixes:** none
- **Findings:** none
- **Rubric Findings:** CSP/0-Net UNVERIFIED · Security UNVERIFIED · Big 5 UNVERIFIED · A11y/Theme UNVERIFIED · Size UNVERIFIED · Sync UNVERIFIED · Redesign UNVERIFIED (Step 1 self-smoke only; reviewers verify)
- **Handoff Notes for Next Step:** Pure functions in Zone 3: `parseDate`, `isLeapYear`, `daysInMonth`, `toISO`, `addDays`, `dayOfWeek`, `isoWeekNumber`, `formatLongDate`, `weekdayShort`, `weekColumn`, `clampInt`, `normalizeItems`, `normalizeSettings`, `normalizeEvents`, `normalizeCustom`, `holidayName`, `holidayNote`, `groupByDate`, `sortedEvents`, `buildMiniMonth`, `buildMonthlyData`, `buildYearlyData`, `weekStartOf`, `buildWeekDays`, `buildWeeklyData`, `buildDailyData`, `buildHabitData`, `buildMealData`, `buildChoreData`, `buildTodoData`, `buildLegend`, `buildPreview`. Holiday tables are in `HOLIDAYS` ([SEC:holiday-tables], line 437); sources named in `HOLIDAY_SOURCES`. Check that tables cover 2026–2028 only and that observed/substitute labels match the spec. No `[TODO-REVIEW]` left.

### Entry #2 — Step 2 — `SECURITY` (`BLIND_AUDIT`) — `Codex` (`2027-01-01`)

- **Action Taken:** Compared supplied spec and scoped source blocks; searched source anchors and forbidden sink/API spellings. CSP line 25 matches stated P0. Complete review blocked by incomplete source-range table.
- **Fixes:** none
- **Findings:** S2-1 (Med, Open): build report risk table does not map all 23 anchors to read ranges; see reports/review/calendar-maker-security.md.
- **Rubric Findings:** CSP/0-Net UNVERIFIED (static CSP checked only) · Security FAIL · Big 5 UNVERIFIED · A11y/Theme UNVERIFIED · Size UNVERIFIED · Sync UNVERIFIED · Redesign UNVERIFIED.
- **Handoff Notes for Next Step:** Step 3 must address S2-1 through an authorized report handoff and complete the remaining scoped security/spec review. No source edits, runtime tests or network requests performed. Verdict: FAIL 1.

### Entry #3 — Step 3 — `REVIEWER` (`BLIND_AUDIT`) — `Claude Sonnet` (`2027-01-01`)

- **Action Taken:** Blind read of the spec, Zone 3 in full and the Zone 4 state, forms, lists, print, theme, web-only and controller blocks. The render-sheet drawing block (lines 1288-1624) was not read line by line. Wrote reports/review/calendar-maker-lead.md before opening the security report. Re-derived the holiday tables by weekday rules; checked SEO, CSP line, FAQs, MSG and LIMITS against the spec.
- **Fixes:** none in this entry
- **Findings:** L3-1 (Med): anchor-driven sheets filtered by the Year field. L3-2, L3-3, L3-4 (Low). Security S2-1 merged.
- **Rubric Findings:** CSP/0-Net UNVERIFIED (line 25 equals P0 by reading, no runtime) · Security UNVERIFIED · Big 5 FAIL (L3-1) · A11y/Theme UNVERIFIED · Size UNVERIFIED · Sync UNVERIFIED · Redesign UNVERIFIED.
- **Handoff Notes for Next Step:** Fixer applies L3-1 only; Lows are accepted.

### Entry #4 — Step 3 — `FIXER` (`DEPENDENT_REVIEW`) — `Claude Sonnet` (`2027-01-01`)

- **Action Taken:** Edited `buildPreview` in [SEC:build-preview]: weekly, daily, meal and chore use the anchor week's years for the event/custom filter, and the week-start year for the holiday note and warning. Ran 5 Node cases on the extracted Zone 3 (results in reports/review/calendar-maker-fixes.md).
- **Fixes:** Fix #1 (L3-1). Accepted: Fix #2 to #5 (L3-2, L3-3, L3-4, S2-1).
- **Findings:** none open.
- **Rubric Findings:** all columns UNVERIFIED; no browser run in this step.
- **Handoff Notes for Next Step:** Gate should re-check the page after the `buildPreview` edit. The render-sheet block 1288-1624 only had the builder's Playwright check. Step 5 QA should try a weekly sheet whose anchor year differs from the Year field, and Sunday-start week numbers (L3-3).

### Entry #5 — Step 5 — `TESTER` (`RE_VERIFY`) — `Antigravity (Gemini)` (`2027-01-01`)

- **Action Taken:** Verified all 11 spec worked-number test cases and L3-1 fix (anchor year differing from Year field and cross-year week) in Node on extracted Zone 3; ran Playwright (`file://`) for Big 5 XSS/trim inputs, 0 non-file requests, 0 console/page errors, empty storage, Design B shell, theme toggle (white sheet in dark mode), keyboard Tab focus, and 320/768/1280 px overflow; verified SEO/FAQs/CSP and `python -I scripts/build_and_stamp.py --verify`. Wrote `reports/review/calendar-maker-qa.md` and draft `reports/calendar-maker.json`.
- **Fixes:** Re-verified Fix #1 (L3-1) closed; agreed with Accepted reasons on Fix #2–#5 (L3-2, L3-3, L3-4, S2-1).
- **Findings:** none.
- **Rubric Findings:** CSP/0-Net PASS · Security PASS · Big 5 PASS · A11y/Theme PASS · Size PASS · Sync PASS · Redesign PASS.
- **Handoff Notes for Next Step:** Ready for Step 8 PR review and Step 9 final sign-off; no open findings. Verdict: CLEAN.

- **Re-sign-off (batch-38 CI fix, Freebuff (Buffy), 2027-01-01):** receipt `reports/calendar-maker.json` `sha256_dist` `8badbfa97fe0` -> `c2ad45c94091`; reason: audit receipt header refresh in src/calendar-maker.html after README count fix (batch-38 CI failure); proof: `reports/review/fix-batch38-ci.md`. Status comes from `scripts/build_and_stamp.py`.

### Entry #6 — Step 8 — `PR_REVIEWER` (`PR_REVIEW`) — `n/a` (PR + CI check; no PR review) (`2027-01-01`)
- **Action Taken:** Pull request #34 (https://github.com/HelperCove/HelperCove.com-Reference-Copy/pull/34), head commit `eb92be191ded`; CI check `build-and-verify` passed. Step 8 is the PR + CI check only: no PR review is used in this pipeline. no PR review in this pipeline; PR open, CI passed Report: `reports/review/batch-38-pr.md`.
- **Fixes:** none
- **Findings:** none; Step 8 recorded `n/a` (PR open, CI passed; no PR review).
- **Rubric Findings:** No PR review in this pipeline. The gate and QA results above are unchanged.
- **Handoff Notes for Next Step:** Step 9 FINAL_SIGNOFF (Claude Opus).

### Entry #7 — Step 9 — `FINAL_SIGNOFF` (`SIGN_OFF`) — `Claude Opus` (`2027-01-01`)
- **Action Taken:** Read the brief, ledger rows and entries, the last lines of the lead, security, QA and fixes reports, batch-38-gate.txt, token-log.tsv, batch-38-pr.md, fix-batch38-ci.md and todo/batch-38-STATUS.md. No source edits.
- **Fixes:** none. Snapshot CSP and Redesign set to PASS from the Step 5 QA row. Snapshot SHA set to the receipt's final hash.
- **Findings:** none open. L3-1 (Med) Fixed and re-verified by Step 5 QA. S2-1 (Med) and L3-2/L3-3/L3-4 (Low) Accepted with reasons. No source fix touched a security finding, so Step 7 n/a is correct. Rubric verdicts come from Antigravity (Gemini) QA, not the fixer (Claude Sonnet). Note: the CI fix after QA (fix-batch38-ci.md) also changed the category link to `writing-tools.html` (confirmed at line 213). The receipt's final `sha256_dist` `10772864b507` supersedes the intermediate `c2ad45c94091` in the re-sign-off line. The gate log build still shows `8badbfa97fe0`; CI run 53218020237 passed on head `eb92be1`, so that run is the latest full gate.
- **Rubric Findings:** CSP/0-Net, Security, Big 5, A11y/Theme, Size, Sync, Redesign PASS. 8 PR n/a (PR #34 open, CI SUCCESS). PASS
- **Handoff Notes for Next Step:** Step 10 close.
