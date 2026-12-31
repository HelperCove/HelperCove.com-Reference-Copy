# passport-photo-maker — build report (Step 1, Freebuff, 2026-12-31)

- File: `src/passport-photo-maker.html`, 1,711 lines, 86,707 bytes raw / 23,905 bytes gzip.
- Zones: Zone 1 Y, Zone 2 Y, Zone 3 Y, Zone 4 Y. CSP: P0 exact (`connect-src 'none'`). PENDING_STAMP kept.
- Functions: 66 named `function` declarations with JSDoc headers. `[SEC:]` anchors: 24. No `eval`, `new Function`, `innerHTML`, storage, worker, wasm, fetch or external resource.
- Built from `_team/specs/build/passport-photo-maker.md` (doc-16 #5). No library. Body class `tool hue-text` (as the build prompt says); Design B "Signs" shell from `src/template-master.html`.

## Tag table

| Line | Tag | Note |
|---|---|---|
| 308 | `[LIMIT]` | caps: custom 50..4000 px, working copy 2000 px, brush 4..80 px, 60 undo strokes, JPG 0.92, sheet 1200x1800 |
| 342 | `[ASSUME]` | size rules from public guidance; sources and check date 2026-12-31 shown on page |
| 343 | `[DECISION]` | no AI model: background replaced by hand with brushes |
| 829 | `[DECISION]` | rotation or flip clears the brush mask (strokes live in oriented space) |
| 880 | `[SECURITY]` | pointer input paints the mask canvas; points clamped, radius from capped brush size |
| 1000 | `[SECURITY]` | type and empty checks before decode; blob URL revoked in `finally`; no network |
| 1184 | `[SECURITY]` | photo pixels go only to a local canvas/Blob; object URL revoked after click |
| 1485 | `[SECURITY]` | preview fractions clamped to 0..1 before painting |
| — | `[TODO-REVIEW]` | none |

## Anchor table (`// [SEC:name]` line)

constants 307, presets 341, typecheck 357, geometry-rotate 373, geometry-size 445, geometry-crop 487, sheet 610, names 647, state 720, messages 753, geometry-view 781, canvas-setup 828, mask 879, render 930, file-load 999, controls 1115, export 1183, events-file 1329, events-controls 1363, events-pointer 1484, events-keys 1605, theme 1624, web-only 1673, init 1686.

## Built vs spec

- Inputs: drop zone + Choose Photo (JPG/PNG/WebP), exact error messages, 6 size presets (us-passport default, eu-visa, uk-passport, india-visa, square-profile, custom) with source text and "Sizes checked 2026-12-31" line; custom 50..4000 px validation with Width/Height prefix.
- Editor: drag pan, zoom 1..3, rotate left/right, flip horizontal, guides toggle, Reset; background Keep/White/Light Gray/Custom colour/Transparent, format follows mode (Transparent → PNG, other → JPG; manual PNG switch allowed); Erase/Restore brushes 4..80 preview px with hint when Keep; undo/redo 60 strokes (Ctrl+Z, Ctrl+Y / Ctrl+Shift+Z).
- Outputs: photo at exact target pixels named `{base}_{W}x{H}.{jpg|png}`; 4x6 sheet 1200x1800 with 6 copies (588x588 at 6 px padding) and cut lines `{base}_4x6_print_sheet.jpg`; low-resolution warning exact text; size table in prose.
- Geometry, sheet layout, names, colours use the spec's pure functions in Zone 3.

## Self-check (temp copy outside repo)

- Node pure-function tests: all 11 spec cases pass (dimension validation, base crop 544.44x700, oriented sizes, crop rect 400x514.29 at y 42.86, clamp pan 200/-200, low-res true, sheet 6 x 588x588 with cut lines 600 and 600/1200, filenames, background colours); sourceToOriented/orientedToSource inverse check passes for all 4 rotations x flip.
- Playwright Chromium `file://` (39 checks, all pass): drop JPG 900x700, editor shown, preview sizes 360x360 and 280x360, custom errors exact, bg white + erase brush turns corner white while centre keeps photo, undo/redo, JPG 600x600 (name + dims), transparent PNG 600x600 (corner alpha 0, centre alpha 255), sheet 1200x1800, rotate note, no sideways scroll at 320/768/1280, theme toggle, Reset clears editor and preview to 0x0, 0 network requests, 0 console/page errors.
- Not run: repo gate (`scripts/build_and_stamp.py`), full Big 5, contrast measurement, Firefox/WebKit, live camera-free constraints. Left for router and review steps.

## Decisions / notes

- Manual background only (no MediaPipe/WASM) per spec; mask is stored as vector strokes in oriented working pixels, so undo/redo replays strokes instead of storing ImageData.
- Rotate or flip clears the brush mask and says so in the status line (observed by the user, not silent).
- Size table sources were not re-checked online in this run (checked date 2026-12-31 is the spec's date); confirm travel.state.gov, GOV.UK and EU/India pages before publish.
- Preview guide lines are drawn over the photo for centring (preview only, never exported).
