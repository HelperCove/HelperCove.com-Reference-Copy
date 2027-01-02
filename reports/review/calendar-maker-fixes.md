# Calendar Maker — Step 3 fixes (FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2027-01-01)

- L3-1 (Med) Fixed. [SEC:build-preview] `buildPreview`: for weekly, daily, meal and chore the events/custom filter now uses the years of the anchor week (daily: the day) instead of the Year field, and the holiday note and no-data warning use the week-start year. Node on the changed code (Zone 3 extracted in %TEMP%, deleted after):
  - A weekly, Year 2026, anchor 2027-03-01, US, events 2027-03-01 / 2027-01-01 / 2026-12-29: eventCount 2, legend `X`, note `United States federal holidays…`, 0 warnings (before: 2027 events dropped).
  - B weekly anchor 2026-12-30 (Mon 2026-12-28 to Sun 2027-01-03): eventCount 3, legend `Y,NY` (both years shown).
  - C daily anchor 2029-05-05, US: warning `No holiday data for this year. Holiday tables cover 2026–2028.`
  - D monthly default Dec 2026: lead day 30, 31 days, 5 weeks, file `helpercove-calendar-2026-12` (unchanged).
  - E weekly default anchor: `December 14 – December 20, 2026`, file `helpercove-calendar-2026-12-14` (unchanged).
- L3-2 (Low) Accepted: edit path can move an event into a year already at 200; memory-only, the sheet still cuts at 200, no safety effect.
- L3-3 (Low) Accepted: Sunday-start week numbers use the ISO week of the Sunday; spec defines only the Monday-start case (test 2 passes).
- L3-4 (Low) Accepted: JSDoc of `buildYearlyData` mentions an unused `custom` param; comment only.
- S2-1 (Med, Codex) Accepted, not a source defect: the build report's tag table is a risk-tag table, not a read map. I listed all 23 `[SEC:]` anchors by Grep and read every block (Zone 3 in full; Zone 4 state, forms, list, print, theme, web-only, controller; render-sheet only by name). The report cannot be edited in this step; a range map should go into the Step 4 handoff if the next reviewer needs one. No shared-file change needed.
