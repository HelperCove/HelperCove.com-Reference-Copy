# Calendar Maker — Step 3 lead findings (blind, written before the security report)

Reviewer: Claude Sonnet, 2027-01-01. Read: brief, build report, spec, Zone 3 (lines 375-1136), Zone 4 state/forms/list/print/theme/controller (1139-1300, 1625-1939), head SEO/CSP/FAQ.

Checked OK: CSP equals P0; title, meta description, 3 FAQs match spec; 23 `[SEC:]` anchors match the tag table (lines 376/378/438/1140/1181/1279/1789 are true); JSDoc present; no innerHTML/eval/storage/network; inputs read with Number() + isFinite; MSG and LIMITS match spec numbers; holiday tables re-derived by weekday rules for US/UK/CA/AU 2026-2028 and match the spec examples; clamps (test 10), ISO weeks 49-53, Feb 28/29, print titles are correct by reading.

| ID | Sev | Anchor + line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:build-preview] 1110-1124 | Weekly, daily, meal and chore sheets are driven by the anchor date, but events, custom dates, the holiday note and the no-data warning are filtered by the Year field. Anchor 2027-03-01 with Year 2026: 2027 events vanish from the sheet and legend; a week that crosses 31 Dec loses the other year's events; the holiday note reports the wrong year. | Derive the year span from the anchor week (daily: the day) for these four types: filter events/custom to those years, and use the week-start year for the holiday note and warning. | Open |
| L3-2 | Low | [SEC:events-form] 1695-1704 | Editing an event to a date in another year skips the 200-per-year cap. | Accept: memory-only, no safety impact; normalizeEvents still cuts the sheet list at 200. | Open |
| L3-3 | Low | [SEC:build-monthly] 878 | With Sunday start the week number is the ISO week of the Sunday (previous ISO week for Mon-Sat). Spec only defines Monday-based numbers. | Accept: spec tests use Monday start; wording is "ISO (Monday-based)". | Open |
| L3-4 | Low | [SEC:build-yearly] 895 | JSDoc lists a `custom` param the function does not take. | Accept: note only, no behaviour effect. | Open |

Design B, 320/768/1280 px, dark contrast: taken from the build report (Playwright at 320 px, 0 errors). Not re-run here: UNVERIFIED by me.
