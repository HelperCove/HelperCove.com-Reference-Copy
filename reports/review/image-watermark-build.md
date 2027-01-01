# Image Watermark — build report (Step 1 BUILDER / SELF_SMOKE, Freebuff)

- File: `src/image-watermark.html` — 1,452 lines, 76,713 bytes raw / 22,062 bytes gzip.
- Zones: all 4 present (Zone 1 receipt with `PENDING_STAMP`, Zone 2 CSS + markup, Zone 3 pure logic, Zone 4 DOM controller).
- Functions: 45 named functions (22 in Zone 3, 23 in Zone 4, including the `$` helper) + 2 init IIFEs (`initTheme`, `hideWebOnlyOnFile`); JSDoc on every function.
- Anchors: 27 unique `[SEC:]` anchors (list below).
- CSP: P0 line copied from `src/template-master.html` (`connect-src 'none'`). P0 only, no library, no storage, no network, no AI.
- Design B "Signs": `body class="tool hue-text"`, category band (link to `image-tools.html`, "Images and design"), workspace card, `.keep` (Download + Inspect Annotated Source), prose with 3 FAQ `<details>`, footer with ledger link and 2 closed `<details>`. Light/dark themes from the template tokens only.

## Tag table (line numbers)
| Tag | Line | Note |
| --- | --- | --- |
| `[SEC:constants]` | 256 | named limits, defaults and sizes |
| `[SEC:messages]` | 320 | one `MSG` object holds all user text |
| `[SEC:format]` | 351 | `fill`, `formatBytes`, `formatPx` |
| `[SEC:normalize]` | 389 | text, placement, opacity, font size, colour, options |
| `[SEC:validate-file]` | 490 | `splitName`, `validateImageMeta`, `outputFormatFor`, `safeBaseName`, `outputName`, `uniqueNames` |
| `[SEC:stamp-plan]` | 591 | `cornerPadding`, `fitsCorner`, `computeStampPlan` (corner and tiled geometry) |
| `[SEC:zip-crc]` | 697 | CRC-32 table and `crc32` |
| `[SEC:zip-writer]` | 721 | `buildZipBytes` (stored ZIP, UTF-8 names) |
| `[SEC:state]` | 809 | memory-only state (files, selection, options, busy) |
| `[SEC:dom-refs]` | 813 | `$` helper and element table |
| `[SEC:sample-scene]` | 846 | generated sample scene before any image |
| `[SEC:draw-watermark]` | 883 | shared corner/tiled drawing |
| `[SEC:render-preview]` / `[PERF]` | 918 / 953 | `noteDimensions`, `renderPreview`, `schedulePreview` (one queued frame, preview <= 720 px) |
| `[SEC:render-options]` | 970 | live option read, note and preview refresh |
| `[SEC:render-errors]` / `[SECURITY]` | 995 / 1011 | `showErrors`, `showStatus`; textContent only |
| `[SEC:file-load]` / `[SECURITY]` | 1025 / 1026 | `decodeImageFile`, `addFiles`; local blob URL only |
| `[SEC:render-batch]` / `[SECURITY]` | 1089 / 1090 | `renderBatchList`, `selectImage`, `removeImage`; textContent only |
| `[SEC:export]` / `[SECURITY]` | 1158 / 1159, 1204 | `canvasToBlob`, `renderItemBlob`, `downloadBlob`, `exportImage`, `exportZip` |
| `[SEC:busy-ui]` | 1286 | `setBusy`, `refreshButtons` |
| `[SEC:events-options]`, `[SEC:events-files]` | 1315, 1326 | live control listeners; picker and drop listeners |
| `[SEC:events-download]`, `[SEC:events-reset]`, `[SEC:events-resize]` | 1342, 1347, 1371 | download clicks; `resetAll`; resize queue |
| `[SEC:init]`, `[SEC:theme]`, `[SEC:web-only]` | 1375, 1388, 1437 | first render; template theme toggle; saved-copy hiding |
| `[LIMIT]` | 257, 259, 263, 274, 289, 292 | 120 chars; 2-18% font; 5-100% opacity; 8 px corner floor; 2000 tiles / 64 grid steps; 50 files per batch |
| `[DECISION]` | 266, 269, 281, 294, 303 | placement opacity defaults; defaults DRAFT/bottom-right/white; 0.68 width estimate; 0.92 JPG/WebP quality; fixed ZIP timestamp |
| `[ASSUME]` | 276, 288 | 8 px floor wins over a wider label; vertical tiled step uses the same formula as the horizontal step |
| `[TODO-REVIEW]` | — | none |

## Built vs the spec
- Inputs and defaults: image picker (multiple) or drag-drop; supported JPG, PNG, WebP, GIF, BMP, AVIF by extension or MIME. Text `DRAFT` (max 120, trailing spaces trimmed), placement `Bottom right` (+ bottom left, top right, top left, `Tiled diagonal` at -30°), opacity 5-100% (80% corners, 30% tiled, reset on placement change), font size 2-18% (default 6), colour `#ffffff` (valid `#rgb`/`#rrggbb`, else fallback).
- Pure module (Zone 3, Node-testable, no DOM): `normalizeText`, `normalizePlacement`, `defaultOpacityForPlacement`, `normalizeOpacity`, `normalizeFontSize`, `isHexColor`, `normalizeColor`, `normalizeOptions`, `splitName`, `validateImageMeta`, `outputFormatFor`, `safeBaseName`, `outputName`, `uniqueNames`, `cornerPadding`, `fitsCorner`, `computeStampPlan`, `crc32`, `buildZipBytes`, `formatBytes`, `formatPx`, `fill`.
- Outputs: live canvas preview (sample scene, then selected image; redraws on resize), batch list with select and Remove, plan note (corner position or tile grid), inline file errors, Download Image (original pixel size), Download ZIP (`watermarked-images.zip`, own stored ZIP with CRC-32 and UTF-8 names), Reset.
- Format rules: JPG -> JPEG q0.92 flattened on white; WebP -> WebP q0.92 with alpha; PNG/GIF/BMP/AVIF -> lossless PNG; names `{source}-watermarked.{ext}` with `-2`, `-3` for duplicates.
- Test cases run (Node on Zone 3 + Playwright Chromium on `file://` + Python PIL/zipfile on the saved files):
  T1 defaults 640x480: font 28.8 px, opacity 80%, `#ffffff`, label at (630, 470) bottom-right (Node note + browser). T2 tiled: opacity resets to 30%; 17 tiles at -30° (Node), exported PNG has tiles in all four quadrants. T3 top-left `#ff0000` at 100%: 926 red pixels only in the top-left quadrant, 0 in the other three. T4 120x80: font raised to 8 px, label at (117, 77), export PNG exactly 120x80 with 107 label pixels in the bottom-right. T5 1x1, 4x4, 2x100, 100x2: plans without error; 1x1 and 4x4 exported at the same size. T6 120 characters kept, 121+ cut to 120, trailing spaces trimmed. T7 empty text: plan note shows the empty-text note, download stays enabled and exports the unchanged image (4x4 pixels equal input). T8 opacity 0 -> 5, 200 -> 100; font 1 -> 2, 30 -> 18. T9 transparent 640x480 PNG: (0,0) alpha 0, top-left quadrant has 0 alpha pixels, label has 1,196 alpha pixels; PNG keeps alpha. T10 JPEG 1600x1000: `big-photo-watermarked.jpg`, JPEG RGB 1600x1000, no alpha. T11 two `photo.png` in one batch: `watermarked-images.zip` holds `photo-watermarked.png` and `photo-watermarked-2.png` (Python zipfile `testzip` returns None); the 3-file batch ZIP also holds `small-120x80-watermarked.png`. T12 `.txt` + damaged `.jpg` + good PNG: 2 inline errors (exact unsupported text; damaged error names `broken.jpg`), the PNG loads, batch count 1, both downloads enabled. All 12 match.
- Extra checks: remove all returns to the landing state and disables downloads; Reset restores defaults; selecting another image updates the note; repeat downloads re-render from the original; saved copy from `file://` hides `[data-web-only]` and still runs; theme toggle light/dark; scrollWidth 320/768/1280 at those widths (no sideways scroll); 0 remote requests; 0 page or console errors.

## Self-check done
- Extracted Zone 3 run in Node: all pure functions and spec numbers above; `buildZipBytes` output read back with Python `zipfile` (CRCs OK, UTF-8 name `café-watermarked.png` OK). Full inline `<script>` passes a syntax check.
- Playwright Chromium on the page from `file://` (viewport 1280 and 320/768/1280 checks): full flow above; saved PNG/JPG/ZIP files checked with Python PIL 13.0.0.
- `python -I scripts/test_T42_accessibility.py`: 174 pages checked, 0 failing. `python -I scripts/test_T53_escape_guard.py`: 174 pages checked, 0 failing.
- No `innerHTML` / `outerHTML` / `document.write` / `eval` / `new Function` / storage / `fetch` / `XMLHttpRequest` / `WebSocket` anywhere in the page.

## Decisions and notes
- [DECISION] Tiled step spacing: horizontal and vertical step both use `textWidth + 2.4 × fontPx` ("similarly vertically" in the spec).
- [DECISION] ZIP entries use a fixed DOS timestamp (2026-01-01 00:00) for repeatable bytes; `MAX_BATCH_FILES = 50`, `MAX_TILES = 2000`, `MAX_GRID_STEPS = 64` are safety caps (the spec is silent).
- [ASSUME] Corner 8 px minimum wins when a 120-character label is wider than a small image; the canvas clips the edge text. Tiled mode caps long labels to 78% width and 80% height projection.
- [ASSUME] GIF, BMP and AVIF inputs export as PNG ("PNG and everything else"); AVIF decoding depends on the browser, and a decode failure shows the damaged-file error that names the file.
- [IMPROVE] The preview draws at up to 720 px wide for speed; the plan note and every download use the original pixel size.
