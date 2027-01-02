# study-timetable — Step 3 fixes (FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2027-01-01)

Edited only `src/study-timetable.html`. Examples ran in Node (engine block loaded in a vm from the page, no temp file).

- S2-1 Fixed: `importJson` maps (`usedNames`, `seenIds`, `counts`, `mins`) are `Object.create(null)`; imported subject and session ids must match `/^[a-z]+\d{1,9}$/`. Example: subject id `__proto__` became `sub48`, name `toString` kept (id `sub2`), session id `constructor` replaced; round trip of a clean export: ok, 45 sessions, 0 warnings.
- S2-2 Fixed: settings applied field by field. Example: `restDay 3` kept, `bufferDays 99` fell back to 1 (warning shown); `sessionMinutes 5` fell back to 50.
- S2-3 Fixed: `LIMITS.MAX_IMPORT_BYTES` 5,000,000 checked in `loadJsonFile` before `file.text()` (message `importTooBig`); `LIMITS.MAX_SESSIONS` 20,000 in `importJson`. Example: 20,005 sessions imported as 20,000 with "5 invalid sessions were skipped." The file-size branch was not run (needs a browser file).
- L3-1 Fixed: title now `Study Timetable Maker — Exam Revision Planner with PDF Timetable, Offline`.
- L3-2 Accepted: `todayCount` reset per slot is needed for spec test 4 (Node: 45 sessions, Math 23 / 1,150 min, History 22 / 1,100 min, first two sessions Math).
- Note: anchors after `[SEC:json-backup]` moved by about 9 lines; the build report tag table is stale (not edited, builder's report).
