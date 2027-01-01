# Screenshot Annotator — build report (Step 1 BUILDER / SELF_SMOKE, Freebuff)

- File: `src/screenshot-annotator.html` — 2,228 lines, 107,895 bytes raw / 28,480 bytes gzip.
- Zones: all 4 present (Zone 1 receipt with `PENDING_STAMP`, Zone 2 CSS + markup, Zone 3 pure logic, Zone 4 DOM controller).
- Functions: 76 named functions (74 declarations + 2 named init IIFEs `initTheme`, `hideWebOnlyOnFile`), JSDoc on every named function; small anonymous callbacks for events and array helpers.
- Anchors: 25 unique `[SEC:]` anchors: constants 323, messages 370, math-helpers 392, object-model 422, geometry 569, redaction 800, rendering 873, draw 904, contrast 1102, export-pure 1145, controller 1205, state 1208, ui-refresh 1260, render 1346, render-selection 1393, file-load 1422, pointer-coords 1489, create 1505, text-editor 1570, undo-redo 1688, pointer 1773, export 1917, events 1985, theme 2141, web-only 2191.
- CSP: P0 line copied from `src/template-master.html` (`connect-src 'none'`). P0 only, no library, no storage, no network, no AI, no Worker, no WASM.
- Design B "Signs": `body class="tool hue-img"`, category band (link to `image-tools.html`, "Images and design"), workspace `.controls` cards, `.keep` (Download + Inspect Annotated Source), prose with limits table and 3 FAQ `<details>`, footer with ledger link and 2 closed `<details>`. Light/dark themes from template tokens only.
## Tag table (line numbers)
| Tag | Line | Note |
| --- | --- | --- |
| `[SEC:constants]` | 323 | all named limits and defaults |
| `[LIMIT]` | 324–329, 331–332, 334–335, 337–338, 340–341, 343–344, 346–347, 350–352, 364 | 40 MP, 40 MB, 40 undo steps, control ranges, accepted types |
| `[DECISION]` | 330, 333, 336, 339, 342, 345, 348, 349, 353–363, 365–368 | defaults, palette, fonts, arrow head size, export prefix and MIME map |
| `[SEC:messages]` | 370 | one `MSG` object holds all user text |
| `[SEC:object-model]` | 422 | `createObject`, `cloneObjects`, `objectBounds`, `moveObject` |
| `[SEC:geometry]` | 569 | `getHandles`, `resizeObject`, `hitTest`, `pointHitsObject`, z-order, `nextBadgeNumber`, `clampZoom` |
| `[SEC:redaction]` / `[PERF]` | 800 / 813 | `mosaicRegion` and `applyRedaction`; loops bounded by the 40 MP limit |
| `[SEC:rendering]` | 873 | `renderComposite` (same function for preview and export) |
| `[SEC:draw]` | 904 | `drawArrow`, `drawLine`, `drawRect`, `drawEllipse`, `drawPen`, `drawText`, `drawBadge` |
| `[SEC:contrast]` | 1102 | WCAG relative luminance and `contrastInk` |
| `[SEC:export-pure]` | 1145 | `formatExportName`, `formatMessage`, `encodeCanvas` |
| `[SEC:file-load]` / `[SECURITY]` / `[ASSUME]` | 1422 / 1468 / 1469 | type, byte and pixel checks before decode; GIF uses first frame via HTMLImageElement |
| `[SEC:pointer]` | 1773 | pointer down/move/up and double-click text edit |
| `[SEC:undo-redo]` | 1688 | 40-step snapshot stacks |
| `[SEC:export]` | 1917 | PNG/JPG/WebP export and PNG clipboard copy |
| `[SEC:events]` | 1985 | shortcuts, paste, beforeunload, wiring |
| `[SEC:theme]`, `[SEC:web-only]` | 2141, 2191 | template theme toggle and saved-copy hiding |
| `[TODO-REVIEW]` | — | none |
## Built vs the spec
- Inputs: file picker, drag-drop and paste; PNG, JPG, WebP, GIF; 40 MP and 40 MB limits; replacement confirm when annotations exist; messages for type, size, pixels, corrupt file and paste with no image; mobile warning above 12 MP on small screens.
- Tools: Select, Arrow, Line, Rectangle, Ellipse, Pen, Highlighter, Text, Badge, Redact. Default tool Arrow, default colour black.
- Style controls: thickness 2–30 (4), highlighter opacity 30–50% (40), block size 8–40 px (14), corner radius 0–40 px (0), font Sans/Serif/Mono, font size 10–120 px (24), rectangle 25% fill, 7-colour palette. Export bar: PNG/JPG/WebP, quality 70–100 (90).
- Engine functions exactly as named in the spec: `createObject`, `objectBounds`, `hitTest`, `moveObject`, `getHandles`, `resizeObject`, `bringForward`, `sendBackward`, `nextBadgeNumber`, `clampZoom`, `cloneObjects`, `mosaicRegion`, `applyRedaction`, `drawArrow`, `drawLine`, `drawRect`, `drawEllipse`, `drawPen`, `drawText`, `drawBadge`, `renderComposite`, `formatExportName`, `encodeCanvas`.
- Redaction: `applyRedaction` reads the rendered composite pixels under the box, runs `mosaicRegion` (block size × display scale), writes them back. Preview and export call `renderComposite`.
- Export: offscreen canvas at natural size; JPG fills white first; PNG/WebP keep transparency; file name `helpercove-annotated-<YYYYMMDD>-<HHMM>.<ext>`; `encodeCanvas` checks the returned blob type. Copy always renders PNG without white fill.
- Editing: select, move, resize handles, Delete, undo/redo (40 steps), zoom in / Fit, pan by dragging the empty area of the viewport, badge reset numbering, inline text editor (Enter applies, Shift+Enter new line, Escape cancels), `beforeunload` warning while annotations exist.
- SEO title, meta description and the 3 FAQs are copied from the spec.
## Self-check done
- Extracted Zone 3 and ran a Node 26 temp script in `%TEMP%` (outside the repo): 31 checks passed, 0 failed.
  - Test 1: 2 × 2 pixels (0, 100, 200, 255), block 2 → all 139.
  - Test 2: 3 × 2 region, block 2 → left block 50, right edge block 200 (covers only x = 2).
  - Test 3: block size 0 → unchanged per pixel; block size 100 on 4 × 4 → clamped to region, all 75.
  - Test 4: 8 × 8 varied pixels, block 4 → every block uniform and original pixels replaced.
  - Test 5: redaction over a drawn filled shape → top-left 4 × 4 block uniform (mosaicked); filled shape above the box stays pixel-exact.
  - Test 6: badges 1, 2, 5 → 6; reset → 1; empty → 1.
  - Test 7: text 100 × 40 px at 24 px resized to 150 × 60 px → font 36, bounds 150 × 60; small resize stops at font 10.
  - Test 8: export names for png, jpg, webp on 2027-01-01 09:05 → `helpercove-annotated-20270101-0905.png/.jpg/.webp`.
  - Test 10: `MAX_PIXELS` 40000000, `MAX_FILE_BYTES` 41943040. Test 11: `UNDO_LIMIT` 40, deep clone independent.
  - Extra: topmost hit test, handle priority, z-order swaps, zoom clamp, move/bounds, contrast ink, `encodeCanvas` type mismatch rejection.
- `node --check` on the full script: OK. No `innerHTML`, `outerHTML`, `document.write`, `eval`, `new Function`, storage or `http://` strings in the file.
- Browser run (Chromium): NOT done in this build session. Not run: file picker, clipboard copy, PNG/JPG/WebP downloads (test 8/9), the 41-edit undo cap in the DOM, and layout at 320/768/1280 px. These are for the router gate and Step 2+ review.
## [DECISION] and [IMPROVE] notes
- `[DECISION]` Hue is `hue-img` with category link `image-tools.html` ("Images and design"), because the spec groups this tool under Images and design and other image tools use that page. The build prompt text listed `hue-text` as a generic placeholder.
- `[DECISION]` Badge numbering: `nextBadgeNumber(objects)` returns max + 1; `nextBadgeNumber(objects, true)` (Reset numbering) returns 1.
- `[DECISION]` Text resize scales font size by the corner diagonal ratio and clamps to `FONT_MIN`/`FONT_MAX`; box width and height scale by the same applied ratio.
- `[DECISION]` `encodeCanvas` passes quality 70–100 even for PNG (ignored by the browser) and rejects when the returned blob type differs from the requested MIME.
- `[IMPROVE]` Copy uses `navigator.clipboard.write` with `ClipboardItem`; a browser that blocks it shows the `copyFailed` message and the user can export instead.
- `[IMPROVE]` Very large images fit the viewport at a clamped minimum scale of 0.05 and pan by scrolling inside the viewport; the page itself does not scroll sideways.
