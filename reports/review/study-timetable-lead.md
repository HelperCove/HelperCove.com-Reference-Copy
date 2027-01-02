# study-timetable — Step 3 lead findings (REVIEWER / BLIND_AUDIT, Claude Sonnet, 2027-01-01)

Written before opening the security report. Read: brief, spec, build report, `[SEC:scheduler]` and `[SEC:session-edit]` blocks, constants and messages, head meta. Ran the engine in Node (lines 437-1633 loaded in a vm, no temp file).

## Checks
- `[SEC:]` anchors: 26 in the page, the build report's tag table lists the same 26 at the same lines. Table true.
- CSP is P0 exact (L27). No innerHTML, outerHTML, insertAdjacent, document.write, eval, new Function, storage, fetch or XHR hits.
- Spec cases run in Node: 1 (true/false/false), 2 (960/null/null/""), 4 (45 sessions, Math 23 / 1150 min, History 22 / 1100 min, first sessions Math 16:00, Math 17:00, History next day 16:00), 5 (39 sessions, no Monday), 6 (first session 2026-12-22), 7 (last Math date 2026-12-31), 8 (History skipped, 29 sessions), 9 (0 sessions, overall warning), 10 (overlap rejected, 4 and 241 rejected), 12 (round trip 46 = 46, `{kind:'other'}`, missing subjects and bad JSON rejected), 13 (both file names right). All match the spec.
- Defaults, limits (`LIMITS`) and MSG object match the spec. Meta description matches the spec word for word.
- Not run here: visual Design B check, contrast, 320/768/1280 px, file:// saved copy (UNVERIFIED; the build report claims a Chromium run).

## Findings
| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | head `<title>` L28 | Title reads `...with PDF, Offline`; the spec title is `...with PDF Timetable, Offline`. | Use the spec title. | Open |
| L3-2 | Low | `[SEC:scheduler]` L1069 | `todayCount` is reset for every slot, so `sessionsToday` is always 0; the spec wording counts sessions placed that date. Spec test 4 (two Math sessions in a row on day 1) needs the reset, and the builder documents it as `[DECISION]`. | None: keep, the numbers match the spec. | Accepted |

No High or Med lead findings.

## Merge with security report (read after the lead findings above)
S2-1 (Med), S2-2 (Low), S2-3 (Low) from `study-timetable-security.md` are confirmed in the code (`importJson`, `loadJsonFile`). All five IDs were fixed or accepted; see `study-timetable-fixes.md`.
