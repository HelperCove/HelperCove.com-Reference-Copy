# floor-plan-maker — build report (batch-42, Step 1 BUILDER / SELF_SMOKE, Freebuff)

- **Page:** `src/floor-plan-maker.html` — 1 file, 3,282 lines, 689,322 B raw / 249,130 B gzip (exact). Dist size and SHA are set by the gate (`build_and_stamp.py`); SHA line says `PENDING_STAMP`.
- **Zones:** Y — Zone 1 receipt (L1-21), Zone 2 CSS (L29-156) + markup (L160-322), Zone 3 logic (L371-1410), Zone 4 controller (L1412-3270). Own app script runs L369-3277; licence notices sit at L323-349 and the inline pdf-lib script at L350-368 (minified line 366).
- **Functions:** 119 named `function` declarations, each with a JSDoc header, plus inline callbacks.
- **`[SEC:]` anchors:** 88, all unique, every block under 62 lines. Risk tags: 1 `[LIMIT]`, 5 `[DECISION]`, 3 `[SECURITY]`, 1 `[ASSUME]`, 0 `[TODO-REVIEW]`.
- **CSP:** P0 exact (L32): `default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none';`. No `hc-models` meta, no external assets, no storage, no network.
- **Vendored block:** `pdf-lib` 1.17.1 (MIT) inlined from `C:\WEBSITES\FloorPlanMaker\assets\vendor\pdf-lib.min.js` (525,099 B) before the app script, `sourceMappingURL` line removed; MIT licence text plus a tslib (Apache-2.0) note in `<script type="text/plain" id="license-notices">`. Own code GNU AGPL-3.0.

## Risk tags (line numbers)

| Tag | Lines |
|---|---|
| `[SECURITY]` | 451 (strict regex length parsing), 1247 (untrusted project JSON checked and clamped), 1664 (room/item names via textContent/SVG text nodes) |
| `[LIMIT]` | 373 (`LIMITS`: name 40, sides 300-50000 mm, item 300-10000 mm, wall 50-1000 mm, history 50, project 2 MB, 200 rooms, 500 items, 20 openings/wall, PDF table 9 rows) |
| `[DECISION]` | 393 (all UI text in MSG), 433 (fixed 12-shape furniture table), 1055 (square items use rotation 0/90 so two turns return to 0), 1429 (memory-only state; no browser storage), 3043 (PDF uses Helvetica, safe characters, 9 table rows) |
| `[ASSUME]` | 2727 (print at scale auto-picks 1:20, 1:50, 1:100 or 1:200 to fit one A4 landscape page) |
| `[TODO-REVIEW]` | none |

## `[SEC:]` anchor index

constants 372 · messages 392 · furniture 432 · units-parse 450 · units-format 492 · project-model 542 · project-ids 560 · room-validate 591 · room-measure 613 · room-ops 649 · room-add 675 · room-update 697 · room-remove 727 · wall-geometry 743 · wall-clamp 789 · wall-segments 829 · wall-hit 884 · opening-ops 924 · opening-update 945 · furniture-ops 988 · item-add 1000 · item-move 1030 · item-update 1062 · item-bounds 1103 · item-hit 1118 · history 1170 · project-file 1215 · project-parse 1246 · project-parse-ids 1272 · project-parse-rooms 1290 · bounds-layout 1337 · export-bar 1363 · dom-refs 1416 · state 1428 · view-state 1478 · view-coords 1531 · view-tools 1570 · render-queue 1622 · render-canvas 1663 · render-openings 1695 · render-furniture 1729 · render-furniture-draw 1783 · render-overlay 1805 · render-panels 1835 · render-totals 1896 · render-props 1923 · render-toolbar 1958 · selection 2013 · selection-delete 2057 · history-actions 2091 · room-form 2125 · properties 2177 · options 2217 · pointer 2263 · pointer-opening 2280 · pointer-down 2327 · pointer-move 2379 · pointer-up 2427 · keyboard 2478 · export-png 2509 · export-svg 2520 · export-plan-walls 2536 · export-plan-openings 2547 · export-plan-furniture 2576 · export-plan-labels 2595 · export-svg-build 2614 · download 2662 · export-png-draw 2681 · print 2726 · print-view 2728 · print-table 2778 · print-run 2815 · export-json 2828 · export-pdf 2876 · pdf-coords 2895 · pdf-rotate 2914 · pdf-plan 2931 · pdf-plan-openings 2965 · pdf-plan-furniture 2993 · pdf-plan-labels 3019 · export-pdf-run 3037 · pdf-table 3072 · messages-ui 3106 · bind-events 3107 · furniture-buttons 3148 · init 3167 · theme 3209 · web-only 3258

## What was built vs the spec

- Own SVG editor with 1 m grid pattern, room fills, thick wall segments with gaps, door leaf + swing arc, window symbol, room name/size/area labels, 12 furniture shapes with details, selection highlight and room drag preview. Pan/zoom wheel and buttons, fit view.
- Tools: Select (click/drag item or room), Room (drag rectangle snapped to 100 mm grid), Door (900 mm), Window (1200 mm), Pan, 12 furniture buttons (fixed mm size table). Keyboard: Delete/Backspace, R rotate, Escape deselect, Ctrl+Z / Ctrl+Y / Ctrl+Shift+Z. Undo/redo disabled at the ends, 50 snapshot limit.
- Units: integer mm; `parseLength` accepts `3.8`, `3.8 m`, `380 cm`, `3800 mm`, `12' 6"`, `12.5 ft`, `6 in`, `12 ft 6 in`, bare feet for imperial; rejects zero/negative/garbage. `formatLength` (`3.80 m`, `12' 6"`), `formatArea` (`m²`, `sq ft`), `snapMm`.
- Pure engine (Zone 3): `parseLength`, `formatLength`, `formatArea`, `snapMm`, `createProject`, `validateRoom`, `roomAreaMm2`, `roomPerimeterMm`, `totalAreaMm2`, `addRoom`, `updateRoom` (re-clamps openings), `removeRoom`, `wallLength`, `wallEnds`, `wallPoint`, `clampOpening`, `openingGap`, `wallSegments`, `roomWallGaps`, `findWallAt`, `addOpening`, `updateOpening`, `removeOpening`, `addItem`, `moveItem`, `rotateItem`, `updateItem`, `removeItem`, `itemBounds`, `hitTestItem`, `hitTestOpening`, `hitTestRoom`, `createHistory`, `serializeProject`, `parseProject`, `projectBounds`, `scaleBar`, `pdfLayout`.
- Side panel: room form (Add/Update room, New room, Delete room), selection properties (opening width, item size, rotate, delete), options (units, default wall, project name, sketch note, show grid, show room names), room table (name/width/length/area/select/delete) and total floor area line.
- Exports: PNG (export SVG with title, plan, scale bar, sketch note), PDF via inlined pdf-lib (`helpercove-floor-plan.pdf`: vector rooms, walls, openings, furniture outlines, labels, scale bar, room table, totals, sketch note, warning), JSON Save/Open (`helpercove-floor-plan.json`, app id `helpercove.floorplan`, version 1; bad file shows `Not a HelperCove floor plan file.` and keeps the plan), Print at scale (A4 landscape, SVG sized in mm, room table, total area, scale bar, sketch note; auto scale 1:20/1:50/1:100/1:200).
- No storage, no network, no ads; all visible text uses textContent / SVG text nodes. "Sketch plan only — not for construction or permits." appears in the tool, print view, PDF and footer.

## Self-check

- `node --check` on the extracted app script: PASS. Static scan of own app: 0 `innerHTML`/`outerHTML`/`document.write`/`eval(`/`new Function`/storage/network/`Math.random` calls.
- Node tests of Zone 3 (temp script outside repo): 79/79 checks pass — spec cases 1-12 exact (units, format, area/perimeter, room validation, snap, wallSegments, opening clamp/full wall, touching gaps, bed rotated bounds, chair twice = 0°, 51 pushes keep 50 and undo stops at oldest, parseProject bad app id / duplicate ids / clamped sizes / unknown furniture drop, A4 landscape layout 841.89 x 595.28 pt with fitting scale and round bar), plus defaults (door 900, window 1200), updateRoom clamp, findWallAt/hit tests, removeRoom removes openings and keeps furniture.
- Headless Chromium (`file://`, temp copy): 49/49 checks at 1280 px and at 320 px; 0 console/page errors. Covers saved-copy hiding web-only blocks, 12 furniture buttons, add room form (12.00 m² total, 4 wall lines), place bed by pointer, rotate to 90°, door on top wall (5 wall segments + door symbols), opening width clamp, room name/length validation messages, undo/redo, imperial switch (`sq ft`, `'` fields), grid toggle, PNG download status, PDF download status (pdf-lib built the PDF), print view (h1 scale 1, table rows, SVG width in mm; print stub), bad JSON error with plan kept, good project load (total 10.00 m², name with `<b>` stays plain text), theme toggle, click select + R key rotate, Escape deselect, no sideways scroll.
- Not run: repo gate (`build_and_stamp.py` / Playwright suites) is left to the router; separate 768 px screenshot, contrast measurement tool, screen reader, real print dialog, Firefox/Safari visual check.

## Notes and decisions

- `[DECISION]` Default wall thickness 100 mm; wall range 50-1000 mm (spec is silent on the range).
- `[DECISION]` Square furniture (chair 450 x 450 and any item with width = depth) keeps rotation in {0, 90} so rotating twice returns to 0° per spec test 9; other items wrap 270° -> 0°.
- `[DECISION]` History keeps the starting plan as the first snapshot; each completed action pushes one snapshot, so 51 pushes keep 50 and undo is disabled at the oldest.
- `[DECISION]` A room added from the form goes to the right of the plan with a 1 m gap; a room drawn with the Room tool sits where dragged.
- `[DECISION]` Sketch note caps at 120 characters, project name at 60; room name 1-40 (spec).
- `[DECISION]` PDF uses standard Helvetica (WinAnsi-safe) only; unsupported characters become `?`; table shows up to 9 rooms and "… and N more rooms" when there are more.
- `[IMPROVE]` PDF door symbols show the leaf line only (no swing arc); the SVG editor, PNG and print show the arc.
