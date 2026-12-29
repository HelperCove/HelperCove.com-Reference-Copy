# thumbnail-maker — Step 1 build report (Freebuff, batch-13, 2026-12-26)

File: `src/thumbnail-maker.html` — 2,941 lines, 145,611 B raw / 37,322 B gzip. CSP: exact P0 (`connect-src 'none'`). Design B "Signs", `body.tool.hue-text`.
Zones: receipt L1–26; CSS L29–133; Markup L137–336; Zone 3 pure logic L339–1416; Zone 4 DOM controller L1418–2938. 116 named functions, each with a JSDoc header. `[SEC:]` anchors: 40, unique. One `MSG` object holds user text; `textContent` only; no storage, no network, no worker, no wasm, no `innerHTML`/`eval`/`Function`/`document.write`.

## Tag table (line numbers)
| Tag | Line | Note |
|---|---|---|
| LIMIT | 341 | Editor caps: 12 MP / 25 MB image, 80 layers, 60 undo steps, 400-char text, 8..600 px text |
| LIMIT | 344 | A project file is not read past 64 MB (embedded base64 images included) |
| LIMIT | 346 | One image data URL inside a project file may not exceed the project cap |
| DECISION | 428 | Preset sizes only (same 10 presets as the live tool); exports use the exact preset pixel size |
| DECISION | 443 | System font stacks only; no web fonts, no downloads |
| DECISION | 458 | Template violet `#7c3aed` became deep sky `#0369a1` in the 12 templates |
| ASSUME | 582 | Ids are unique per design; imported ids are re-made when they do not match the safe pattern |
| PERF | 701 | Auto-fit stops after 400 steps; each step wraps the text once (text is capped at MAX_TEXT_LEN) |
| LIMIT | 864 | Keeps canvas memory and export time bounded on small devices |
| LIMIT | 878 | Stops huge files before they are read into memory |
| SECURITY | 889 | Rejects non-image files before FileReader runs |
| SECURITY | 1225 | Ids only come from a small alphabet and never become markup or selectors |
| DECISION | 1340 | Only the 10 preset sizes are accepted, so the export file name and the canvas size always agree |
| SECURITY | 1363 | Imported images never point to a network location or an SVG script document |
| DECISION | 1420 | No autosave: v2 pages store nothing on the device; Save project replaces the live storage |
| PERF | 1708 | Preview pixel ratio capped at 2, so the canvas stays under 2x the design pixels on high-DPI screens |
| SECURITY | 2266 | Only base64 raster data URLs reach the image element (never a URL or SVG document) |
| SECURITY | 2304 | Type, size and pixel caps are checked before decoding and before the layer cap allows adding |
| SECURITY | 2424 | The file text is validated by parseProject before anything reaches the canvas |

No `[TODO-REVIEW]` left open. `[SEC:]` anchors: constants 340, messages 375, presets 427, fonts 442, palette 456, lookups 469, color-check 518, filenames 542, layer-factory 581, labels 669, text-layout 700, layer-geometry 772, bg-placement 834, image-limits 857, scale-design 896, meme-mode 931, templates 965, project-validate 1207, state 1419, canvas-shape 1519, canvas-text 1591, canvas-render 1631, canvas-selection 1681, preview 1707, render-layers 1737, render-inspector 1768, render-background 1819, render-templates 1845, render-info 1868, render-all 1931, history 1950, layer-actions 2015, image-load 2244, export 2347, project-files 2405, pointer 2446, events 2591, theme 2871, web-only 2907, init 2920.

## Features kept vs live (`v1-site\ThumbnailMaker`, assets/)
- Kept: 10 presets (YouTube 1280x720, Shorts/TikTok 1080x1920, Instagram 1080x1080, X 1200x675, Facebook 1200x630, LinkedIn 1200x627, Pinterest 1000x1500, OG 1200x630, custom 16:9); background solid / gradient / photo / transparent with fit, zoom, shift and drag-pan; 12 templates per group; text layers (wrap, 9 system fonts, weight, size, colour, outline, highlight box, align, uppercase, auto-fit); shapes (rect, ellipse, line, arrow, star, heart, burst); image layers; select / drag / corner resize; duplicate / delete / reorder / arrow nudge; undo/redo 60 steps; classic meme mode (top/bottom Impact-style text); PNG/JPG export at exact preset pixels with fixed name `helpercove-design-<slug>-<YYYYMMDD>`; project JSON save/import with embedded images; long-word warning; theme toggle.
- Added for v2: Design B shell (band, workspace card, .keep, prose, footer with ledger link + 2 closed details); Escape clears selection / closes menus; `[data-web-only]` hidden and own links unlinked on `file://`; all user text in `MSG`; named limits.
- Dropped vs live (declared `[DECISION]`): ads, tracking, service worker, shared header/footer, JSON-LD, related links; autosave (no storage — Save project replaces it); template violet became deep sky `#0369a1`; project import accepts the 10 preset sizes only.

## Self-check (temp copy in `v1-site\hc-scratch\sbx-thumbnail-maker`, check.js; repo copy byte-identical)
- `node --check`: pass. Static scan: P0 CSP exact, 40 unique anchors, 116 function headers, 0 `innerHTML`/`eval`/`Function`/storage/network text, one `MSG` object.
- Headless Chromium from `file://` with network off: **122/122 checks**. Covers: template load, undo/redo, meme mode, presets, PNG export 1280x720 (name and pixel signature), JPG + quality, all Add buttons, inspector clamps, long-word warning, layer actions, photo background upload/zoom/shift/reset, image layer, bad image type, 25 MB / 12 MP messages, project save/import round trip with embedded images, bad JSON / wrong marker / unknown preset errors, hostile project values clamped or rejected, canvas drag, arrow nudge, Escape/Delete/Ctrl+Z, layer cap 80, theme toggle, 0 storage writes, 0 requests, 0 console errors, 120 template builds finite, no sideways scroll at 320/768/1280 in both themes (also with photo controls and inspectors open), contrast >= 4.5:1 in both themes.
- Not run: repo gate (`scripts/build_and_stamp.py`), real OS file picker, real clipboard, screen reader.
