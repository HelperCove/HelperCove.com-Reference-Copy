# Build report — layered-image-editor (batch-23, Step 1 BUILDER / SELF_SMOKE)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE), 2026-12-28. File: `src/layered-image-editor.html`, 3,782 lines, 230,666 B raw / 60,352 B gzip.
Tool: Photo Editor (layered, browser), P0 page, no AI, no storage, no network, works from `file://`.
Zones: 4/4 present. `[SEC:]` anchors: 33 (all unique). Named function declarations: 215, every one has a JSDoc header. CSP: exact P0 line from `src/template-master.html` (`connect-src 'none'`).
Design B "Signs": `body class="tool hue-text"`; band "File & Text"; workspace card; `.keep` (Download + Inspect Annotated Source); prose; footer ledger link + 2 closed `<details>`; light and dark themes; 320/768/1280 px.

## Tag table (line numbers in src/layered-image-editor.html)

| Tag | Line | What it marks |
| --- | :-: | --- |
| `[SEC:constants]` + `[LIMIT]` | 467-468 | 60 MP hard cap, 30 MP normal, preview reduced above 12 MP (1400 px side), history 20 steps / 256 MB, new document 1-8000 px, export quality 70-100 |
| `[SEC:engine-image]` + `[DECISION]` | 469-470 | Live drawing engine (own code, AGPL-3.0) inlined from `assets/image-engine.js`; block anchors added |
| `[SEC:engine-layer]` + `[DECISION]` | 1092-1093 | Live layer/blend/mask/selection/history/project engine (own code) inlined from `assets/layer-engine.js` |
| `[SEC:engine-adjust]` + `[DECISION]` | 1489-1490 | Live pixel adjustment/filter engine (own code) inlined from `assets/adjust-engine.js` |
| `[SEC:fflate-vendor]` + `[DECISION]` | 1910-1911 | fflate 0.8.2 (MIT) inlined unmodified from `assets/vendor/fflate.min.js` |
| `[SEC:controller-state]` | 1916 | Live controller inlined from `assets/app.js`; IndexedDB autosave/restore removed; ids, handlers, shortcuts and messages kept |
| `[SECURITY]` | 2376 | Image files: browser decode only, 80 MB cap, `isSupportedImage` type check, no upload or storage |
| `[SECURITY]` | 2450 | Layer names and history labels are user text, rendered with `textContent` only |
| `[SECURITY]` | 3407 | Export from in-memory canvases; short-lived `blob:` URL revoked after 4 s |
| `[SECURITY]` | 3466 | Untrusted `.hcimage` ZIP unzipped in memory, JSON parsed and checked by `validateProject`, PNG bytes decoded to canvases only |
| `[SECURITY]` | 3561 | Drop handlers call `preventDefault`; only the first file is read through `loadFile` / `openProjectFile` |
| `[SEC:fflate-vendor]` | 1910 | Same as above (vendor block anchor) |
| `[SEC:controller-state]` | 1916 | Same as above (controller header anchor) |
| `[TODO-REVIEW]` | none | — |
| `[ASSUME]` | none | — |

All 33 anchors: engine-image 469, engine-mosaic 535, engine-draw 570, engine-redact 768, engine-objects 820, engine-layer 1092, engine-layer-list 1205, engine-history 1240, engine-selections 1271, engine-project 1437, engine-adjust 1489, engine-pixels 1515, engine-spatial 1708, engine-dispatch 1866, fflate-vendor 1910, controller-state 1916, history 2025, render-preview 2143, doc-lifecycle 2313, file-load 2375, layer-ops 2449, selection-helpers 2635, pointer-tools 2670, image-ops 3077, selection-actions 3165, adjust-filter 3289, export 3406, project-files 3465, wiring 3560, messages 3710, theme 3717, web-only 3766 (plus constants 467 = 33).

## Features kept vs the live tool (v1-site\LayeredImageEditor)
- Kept: open PNG/JPG/WebP/AVIF/GIF (first frame), drop zone, new document with 4 size presets, all 15 tools (move, rect/ellipse/lasso select, magic wand, crop, brush, eraser, bucket, gradient, eyedropper, text, shape, clone stamp, hand), brush options and mask painting, colors/palette/recent swatches, zoom, layers (add, duplicate, delete, up/down, hide, rename, opacity, 7 blend modes, mask add/enable, fill, clear), adjustments and filters (brightness, contrast, saturation, hue, grayscale, invert, threshold, auto contrast, levels, color balance; box/Gaussian blur, sharpen, unsharp mask, pixelate, noise, vignette), selections (all/deselect/invert/feather/grow-shrink/copy/cut/paste/clear/fill/crop to selection), image resize/rotate/flip/crop, export PNG/JPG/WebP/AVIF (when the browser encodes it), `.hcimage` project save and open, 20-step memory history with undo/redo, all live ids, shortcuts and limits.
- Dropped: IndexedDB autosave and restore on load; "offline copy" settings button; ads and ad slots; the old shared site header/footer and JSON-LD. Prose says plainly that the page stores nothing and does not autosave.
- Changed: toolbar button class `tool` -> `tool-btn` (the body uses design B class `tool`, so the live `.tool` selector was scoped to `.toolbar .tool-btn`); canvas stage class `stage` -> `preview-stage` (design B `.stage` is the workspace grid); history/save messages kept verbatim; theme button and file:// helper added.

## Self-check done
- Static: CSP meta line equals template P0; no `wasm-unsafe-eval`, `innerHTML`, `outerHTML`, `document.write`, `eval(`, `new Function`, `localStorage`, `sessionStorage`, `indexedDB`, `fetch(`, XHR; 1 H1; 2 closed footer details; 33 unique anchors; all 81 live element ids plus theme ids present; `PENDING_STAMP` once.
- `node --check` on the one inline script: OK.
- Playwright Chromium on a temp copy via `file://` (v1-site/hc-scratch/lie_smoke.cjs): 33 checks, 0 fail — 0 outside requests, 0 console/page errors, theme toggle and label, new 200x150 document, brush stroke, add layer (2 rows), multiply blend, filter, adjustment, resize 120, rotate, undo/redo, PNG export (magic + name), JPG export (magic), project save (ZIP magic + name), reload + open project (2 layers restored), open PNG, reject a `.txt` file with the unsupported-file message, no sideways scroll at 1280/768/320, dark background #121212.
- Not run: gate (`build_and_stamp.py`, `--verify`, `verify_offline.spec.js`); other browsers; contrast measurement; print dialog; touch input.

## [DECISION] / [IMPROVE] notes
- [DECISION] Live engines and controller are inlined as plain script code (UMD kept) so one file is complete offline; 178 JSDoc headers were added from the live names and behaviour, and the 11 live JSDoc blocks were kept.
- [DECISION] The live controller keeps its own status strings; the new wrapper text (theme labels) is in `MSG`. Moving every live string into one MSG object is a later cleanup, not done here to avoid changing live messages.
- [DECISION] `beforeunload` warning stays (warns about unsaved changes in memory); it stores nothing.
- [IMPROVE] The 320 px toolbar is a long scroll list of 15 buttons; a select-based tool picker would be shorter but changes live ids/hooks.
