# Calendar Maker — Step 1 Build Report (batch-38)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE), 2027-01-01.
File: `src/calendar-maker.html` — 1,940 lines, 103,188 B raw, 27,194 B gzip.
Zones: Zone 1 metadata, Zone 2 CSS + markup, Zone 3 pure logic, Zone 4 DOM controller — all 4 present.
Functions: 71 JSDoc-headed functions and IIFEs. `[SEC:]` anchors: 23 (unique). CSP: exact P0 line (`connect-src 'none'`). No network, no storage, no markup sinks.
Spec: `C:/WEBSITES/_team/specs/build/calendar-maker.md` (class A / effort M). No live copy.

## Risk and decision tags

| Line | Tag | Note |
|---:|---|---|
| 376 | [LIMIT] | Caps: years 2020–2040, event text 60, label 40, items 36/30, events 200/year, custom 100/year, legend 24 |
| 378 | [DECISION] | All user-facing JS text lives in MSG so reviewers find every message in one place |
| 438 | [DECISION] | Static verified holiday tables 2026–2028 only (US OPM, GOV.UK, Canada.ca/CRA, Fair Work Ombudsman); actual and observed/substitute days listed |
| 1140 | [DECISION] | Session memory only: events and custom dates live in JS state and clear on refresh or close |
| 1181 | [SECURITY] | Event text, labels and option values are trimmed and validated before use; output reaches the page only through textContent |
| 1279 | [SECURITY] | All sheet content is created with el() and textContent; user text is never parsed as markup |
| 1789 | [SECURITY] | Printing only moves the existing sheet node and sets an @page rule from fixed paper constants |

No `[TODO-REVIEW]` or `[ASSUME]` left.

## What was built (vs spec)

- Inputs: 8 planner types (monthly default, yearly, weekly, daily, habit, meal, chore, to-do), year 2020–2040 (default 2026), month 1–12 (default December), anchor date (default 2026-12-18), week start Monday/Sunday, paper A4/Letter, orientation, 4 themes (minimal, bold, pastel, ink-saver), font size (compact, normal, large), toggles (week numbers off, mini months on, notes sidebar on, event legend on), holiday set off/US/UK/CA/AU.
- Events: date, text max 60, colour Blue/Green/Amber/Red/Purple/Teal; Add, Edit, Cancel edit, Delete; max 200 per year in memory. Custom dates: date + label max 40, max 100 per year. Habit title + up to 12 habits (36 chars); chore title + up to 8 chores (30 chars); notes title.
- Outputs: exact on-screen sheet preview, holiday source/coverage note, warnings list (year/month clamps, no holiday data, event/custom caps), event legend (max 24 + "+N more events"). Print / Save as PDF sets `@page { size: <paper>; margin: 0 }`, moves the sheet into a print-only root and sets title `helpercove-calendar-<YYYY-MM>` / `<YYYY>` / week-start date / day date, restored after printing. Reset options keeps events and custom dates. No PNG/PDF download button (spec).
- Pure Zone 3 functions: `parseDate`, `isLeapYear`, `daysInMonth`, `pad2`, `toISO`, `addDays`, `dayOfWeek`, `isoWeekNumber`, `formatLongDate`, `weekdayShort`, `weekColumn`, `clampInt`, `normalizeItems`, `normalizeSettings`, `normalizeEvents`, `normalizeCustom`, `holidayName`, `holidayNote`, `groupByDate`, `sortedEvents`, `buildMiniMonth`, `buildMonthlyData`, `buildYearlyData`, `weekStartOf`, `buildWeekDays`, `buildWeeklyData`, `buildDailyData`, `buildHabitData`, `buildMealData`, `buildChoreData`, `buildTodoData`, `buildLegend`, `buildPreview` (DOM-free in Zone 3).
- Holiday tables: US 2026–2028 (OPM, observed days); UK England and Wales 2026–2028 (GOV.UK, substitute days); Canada federal 2026–2028 (Victoria Day, Truth and Reconciliation, observed days); Australia national/common 2026–2028 (Australia Day, Anzac Day, King's Birthday, additional days). Page and note state 2026–2028 limit and that state/province dates vary. No lunar, religious or regional dates added.

## Test cases (Node, Zone 3 extracted to a temp file outside the repo)

All 44 assertions passed, covering spec tests 1–11:
1. Default monthly Dec 2026 Monday start: lead cell Nov 30, 31 days, 5 weeks, Nov/Jan mini months, no holiday marks.
2. Week numbers Dec 2026: 49, 50, 51, 52, 53.
3. Yearly 2028 vs 2027: 12 months; Feb 2028 has 29 in-month days, Feb 2027 has 28.
4. Habit Feb 2028: 29 day columns; Feb 2027: 28.
5. US 2026: 2026-07-03 `Independence Day (observed)` and 2026-07-04 `Independence Day`; note names U.S. OPM and 2026–2028.
6. UK 2026: 2026-12-28 `Boxing Day (substitute day)`.
7. Year 2029 with US: warning `No holiday data for this year. Holiday tables cover 2026–2028.`; no marks.
8. Event 2026-12-25 `Dinner` red on Dec 25 with red marker and legend row; 61-char text cut to 60; 41-char label cut to 40.
9. Sunday start Dec 2026: Sun first; Dec 1 under Tue; first cell Nov 29.
10. Year 2019→2020, 2041→2040, month 13→12, type bogus→monthly.
11. Weekly anchor 2026-12-18 Monday start → Mon Dec 14 – Sun Dec 20; daily 2026-12-25 → `Friday, December 25, 2026`; print titles `helpercove-calendar-2026-12-14` and `helpercove-calendar-2026-12-25`. Also checked 2027 US observed days (Jun 18, Jul 5, Dec 24, Dec 31), 2028 Nov 10, UK 2027 Dec 27/28 and 2028 Jan 3, 200-event and 100-custom caps.

## Self-check

- Node test file in temp outside the repo: all assertions above passed.
- Playwright (Chromium, `file://`): 0 page errors, 0 console errors, 0 non-file requests; all 8 types render; add/edit/cancel/delete event and add custom label work; 2029 warning shows; theme toggle works; print stub sets title and `@page { size: 210mm 297mm; margin: 0; }`; every type prints as exactly 1 PDF page at A4; 320 px viewport has no sideways page scroll; 0 buttons or links under 24 px high.
- CSP meta present and equal to P0; no storage or network calls; no markup sinks (`innerHTML`, `outerHTML`, `document.write`, `eval`, `new Function` absent).

## Notes

- [DECISION] The sheet always uses fixed white paper colours (`.sheet`) so it stays white in dark mode; page chrome follows the theme.
- [DECISION] Print moves the live `#sheet` node into a temporary `body > #printHost` and back on `afterprint` (or after 1.5 s); this keeps one DOM renderer and lets print CSS hide every other body child, giving exactly one page.
- [DECISION] Holiday tables list both the actual date and the observed/substitute day where they differ, matching the spec examples (e.g. 2026-07-03 observed and 2026-07-04 actual).
- [IMPROVE] Habit tracker blank rows use 6 rows when no habits are typed; rows grow with the habits list (max 12).
