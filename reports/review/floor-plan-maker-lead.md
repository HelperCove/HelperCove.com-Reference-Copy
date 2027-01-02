# floor-plan-maker — Step 3 lead review (REVIEWER / BLIND_AUDIT, Claude Sonnet, 2027-01-02)

Scope: spec vs page blocks constants, messages, furniture, units-parse, units-format, history, project-file, project-parse (+ids, rooms). Written before opening the security report. Static read only; no browser run.

Checks that hold: CSP at L25 is P0 exact; title and meta description match the spec word for word; parseLength/formatLength/formatArea/snapMm match spec tests 1, 2, 5 by reading (units 1 m = 1000 mm, 25.4 mm/in, 304.8 mm/ft); furniture table matches the spec sizes; createHistory keeps 50 and stops undo at the oldest (test 10); the 88 `[SEC:` anchors match the build tag table count.

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:project-parse] L1322, L1306-1310 | `FURNITURE[it.kind]` and `byRoom[String(o.roomId)]` read inherited keys. A file item with kind `constructor`, `toString` or `hasOwnProperty` passes the "unknown kind dropped" rule (spec test 11), and an opening with roomId `constructor` picks a function as its room. Item size then becomes undefined/NaN. | Own-property check (`Object.prototype.hasOwnProperty.call`) for furniture kind and room lookup; add a shared `isFurnitureKind` helper. | Open |
| L3-2 | Med | [SEC:project-parse] L1307-1319 | `LIMITS.openingsPerWall` (20) is enforced only by the UI click path (L2296). `parseProject` accepts any number of openings per wall and total, so a 2 MB file can load tens of thousands of openings. | Count openings per room+wall in parseProject and drop those past the limit. | Open |
| L3-3 | Low | [SEC:units-parse] L465-476 | Feet/inch branches return `valueMm` without an `isFinite` check (metric branches have it). A 400-digit number gives Infinity. validateRoom range checks then reject it, so no bad state results. | Add `isFinite` to the two branches. | Open |
| L3-4 | Low | [SEC:project-parse-rooms] L1301, L1328 | Room/item x,y and opening offset are not clamped to a coordinate range. | Accept or clamp to +/-1,000,000 mm. | Open |

Tag table: correct (anchor count 88, risk-tag lines not re-checked one by one).
