# Build report — image-redactor (batch-31, Step 1, Freebuff subagent builder, 2026-12-31)

- File: `src/image-redactor.html` — 1,523 lines, 78,217 B raw / 21,395 B gzip.
- CSP: P0 exact meta line from `src/template-master.html` (`connect-src 'none'`). No library; plain browser JavaScript (canvas 2D).
- Zones: 4 present (Y/Y/Y/Y). Body class `tool hue-text` (as the build prompt says); Design B "Signs" shell from the template with .keep, prose, ledger link and 2 closed footer details.
- Functions: 47 named functions, each with a JSDoc header; 10 `[SEC:]` anchors (unique); one `MSG` object; named constants in `HCRedact.LIMITS`.
- Built from `_team/specs/build/image-redactor.md` (no live copy read).

## Anchor table

| Anchor | Line | Block |
|---|---:|---|
| `[SEC:umd]` | 272 | Engine wrapper (`window.HCRedact` / `module.exports`) |
| `[SEC:constants]` | 278 | `LIMITS` (size caps, preview, undo, strength ranges, zoom, JPG quality) |
| `[SEC:messages]` | 285 | `MSG` (all user-facing text) |
| `[SEC:controller]` | 722 | Editor state, undo/redo, render, selection overlay, fit/zoom |
| `[SEC:events-style]` | 1157 | Style, strength, brush-size handlers |
| `[SEC:events-pointer]` | 1214 | Pointer down/move/up (draw, select, move, resize, pan) |
| `[SEC:wire]` | 1399 | Element wiring and button handlers |
| `[SEC:drop]` | 1437 | Window drag-and-drop handlers |
| `[SEC:theme]` | 1460 | Memory-only theme toggle |
| `[SEC:web-only]` | 1508 | Saved-copy (`file://`) hiding |

## Risk tags

| Tag | Line | Note |
|---|---:|---|
| `[SECURITY]` | 1047 | `loadFile`: object URL created and revoked on load/error; type and size checked before decode |
| `[SECURITY]` | 1089 | `download`: export canvas toBlob, object URL revoked, `<a download>` click |
| `[LIMIT]` | 279 | 6000 px longest side, 36 MP, preview 1400 px, undo 60, 3 px minimum box |
| `[DECISION]` | 657 | Pixelate/blur brush stamps a square the brush size at each sample point |

No `[TODO-REVIEW]` or `[ASSUME]` tags.

## Built vs the spec

- Inputs: drop zone + Choose Image (PNG/JPG/WebP), exact spec messages (`badType`, `badImage`, `emptyFile`, `tooLarge`); size caps 6000 px / 36 MP; preview capped at 1400 px; export at full resolution.
- Tools: Box and Brush, styles Solid black / Pixelate (4–48, default 16) / Blur (4–64 shown, applied × 0.75, default 12 → 9), brush size 2–60 (default 8); zoom 25–400% (range slider), Fit, 100%, Pan tool and Space-drag; select, move, 4 corner handles, Delete key / Delete selected, Clear all, Undo/Redo (60 steps, Ctrl+Z / Ctrl+Y / Ctrl+Shift+Z), Escape deselects.
- Export: PNG (default) / JPG with quality 60–100 (default 90), white fill behind transparency for JPG, file name `helpercove-redacted-YYYYMMDD.png|jpg`, warning text shown beside the export controls, done message and verification hint.
- Engine (`HCRedact`): `validateImageSize`, `clampBox`, `makeFilename`, `blurRadius`, `toImagePoint`, `toScreenPoint`, `hitTest`, `cornerHandle`, `sampleBrushPoints`, `pixelateArea`, `blurArea`, `applyMark`, `applyRedactions`, `buildExportCanvas`.
- Design B check: shell order from template; hue class on body; tokens only; system fonts; no gradients, shadows, tints or web fonts; textContent only (0 innerHTML/eval); saved copy hides `[data-web-only]`.
- No storage (no localStorage/sessionStorage/cookies/IndexedDB), no network APIs, no account, no AI.

## Self-check (run on a temp copy / file://, Chromium via Playwright)

- Node `--check` on the extracted script: OK.
- Browser checks: 0 network requests, 0 console/page errors, 0 CSP violations.
- Spec test cases 1, 2, 3, 4, 5, 6, 7, 8, 9, 11 pass (pixel checks on `buildExportCanvas`, pixelate average, blur edge, brush stroke, JPG white background, `hitTest` topmost, zoom-125% drag stores image coordinates, `makeFilename`); case 10: Undo removes the box, Redo restores it, 60-step cap enforced in code.
- UI smoke: loaded a generated 400×300 PNG through the file input; clipped a box after setting zoom to 125%; downloaded `helpercove-redacted-20261231.png`; decoded the saved PNG: 400×300, 0 non-black pixels inside the box, pixels outside unchanged; Undo → 0 marks, Redo → 1 mark; theme button flips to dark; no sideways scroll at 320, 768 and 1280 px.
- Not run: repo gate (`build_and_stamp.py` + Playwright suite), contrast measurement, other browsers, live drag-and-drop event delivery.

## Notes

- The mark list is stored in memory only; a reload clears it (P0 no-storage rule).
- Blur and pixelate run on the main thread; the 1400 px preview cap and 36 MP export cap bound the work.
