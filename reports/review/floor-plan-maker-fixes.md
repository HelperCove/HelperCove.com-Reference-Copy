# floor-plan-maker — Step 3 fixes (FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2027-01-02)

Edited only `src/floor-plan-maker.html`. Node checks ran on Zone 3 (extracted) from a temp script outside the repo; whole app script passes a `vm.Script` syntax check.

| ID | Change | Check (Node) | Status |
|---|---|---|---|
| L3-1 / S2-1 | New `isFurnitureKind` (own keys only) used by `addItem` and `parseProject`; `byRoom` lookup uses `hasOwnProperty` | items `constructor`, `toString` dropped; only the two `bed` items load; `addItem('constructor')` => false, `addItem('bed')` => true | Fixed |
| L3-2 / S2-2 | `addOpening` refuses a 21st opening per wall (`MSG.wallFull`); `parseProject` caps openings per room+wall at `LIMITS.openingsPerWall` and slices the input list | 25 addOpening calls => 20 ok; file with 40 left-wall openings + 1 top => 21 loaded, 20 on left | Fixed |
| S2-3 | `openProjectFile` checks `file.size` against `LIMITS.fileBytes` (2,000,000) before `readAsText`; shows `MSG.projectTooBig` | static (FileReader not run in Node); parser length check stays | Fixed |
| L3-3 / S2-4 | `isFinite` on feet and inch branches of `parseLength`; `normalize90` returns 0 for non-finite | 400-digit `ft` and `in` => ok false; `normalize90(Infinity)` => 0; spec tests 1, 2, 5 unchanged (3800, 3800, 3810, false, false; `3.80 m`, `12' 6"`; 1200, 1300) | Fixed |
| L3-4 / S2-5 | New `clampCoord` (+/- `LIMITS.coordMax` 1,000,000 mm) for room and item x,y in `parseProject`; PNG export caps height at `LIMITS.pngMaxSide` (8000 px) and narrows width to keep the ratio (max 1600 x 8000 = 12.8 MP) | room x 9e15 => 1000000; item x 1e99 => 1000000; PNG cap is static (canvas not run in Node) | Fixed |
| S2-6 | Added `MSG.pngFail` and `MSG.openingWidth` (the latter was also missing, used at `updateOpening`) | static: all `MSG.` uses now defined | Fixed |
| S2-7 | Ctrl/Cmd+Z/Y handled only when not typing in INPUT/TEXTAREA/SELECT | static | Fixed |

Notes: the Node harness file `fpm_t.js` is left in the system temp folder (`%TEMP%`); deleting it was blocked by the sandbox. It is outside the repo. The build tag table line numbers shift by about +13 lines after L373; no report edited (builder report is read-only).

## Step 6 FIXER / DEPENDENT_REVIEW round 1 (Claude Sonnet, 2027-01-02)

Open finding: receipt invalid. Gate log: `floor-plan-maker.json.steps.3_lead_fix: 'FIXED 9' does not match ^(pending|OK|n/a|CLEAN|FAIL [0-9]+)( .*)?$`.

- RECEIPT-1: `steps.3_lead_fix` changed from `FIXED 9` to `OK (FIXED 9)`, the same form as the other receipts. Fixed. Node check: all 10 `steps.*` values now match the pattern (true for each). No source edit.
- The finding names no numeric input/output examples, so there was nothing else to run.
