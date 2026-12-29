# Mind Map Maker (`mind-map-maker`) — Step 1 BUILD / SELF_SMOKE report

- **Builder:** Freebuff Desktop (Step 1 BUILDER), 2026-12-27, batch-15
- **Source:** live HelperCove v1 copy `v1-site\MindMapMaker\` (index.html, assets/map-utils.js, assets/app.js, TODO.md)
- **File:** `src/mind-map-maker.html`
- **Size:** 120,912 B raw / 31,291 B gzip (budget <= 10 MB / <= 3 MB)
- **Zones:** 1 receipt Y · 2 CSS + markup Y · 3 pure logic Y · 4 DOM controller Y
- **Functions:** 95 (each with a JSDoc header) · **[SEC:] anchors:** 49 (one per block) · **[TODO-REVIEW]:** 0
- **CSP:** P0 exact meta line from the template (`connect-src 'none'`); no external resources, no storage, no worker, no network code.
- **Design B "Signs":** category band (File & Text), workspace card, `.keep` (Download + Inspect Annotated Source), prose with shortcut table, footer with ledger link and 2 closed `<details>`; body class `tool hue-text`; light/dark themes; 320/768/1280 px targets.

## Tag table (line numbers in `src/mind-map-maker.html`)

| Line | Tag | Note |
| :--- | :--- | :--- |
| 327 | `[SEC:constants]` | named limits |
| 328 | `[LIMIT]` | 500 nodes, 180 chars node, 1500 chars note, 60 levels, 5 MB JSON |
| 365 | `[SEC:messages]` | one MSG table for all text |
| 366 | `[DECISION]` | all user text in one table |
| 461 | `[SEC:clean-text]` | control-character strip + length cut |
| 1092 | `[SEC:import-parse]` | JSON project validation |
| 1093 | `[SECURITY]` | imported JSON is untrusted |
| 1176 | `[DECISION]` | memory only, no storage (P0) |
| 1267 | `[SEC:download]` | Blob download helper |
| 1268 | `[SECURITY]` | Blob URL revoked after click |
| 1453 | `[SEC:render-svg]` | DOM-built SVG renderer |
| 1454 | `[SECURITY]` | SVG text set with textContent only |
| 2113 | `[SEC:import-json]` | JSON file load |
| 2114 | `[SECURITY]` | size check before read; parseProject validates |
| 275 | `[SEC:viewport-input]` | pointer pan/pinch + wheel zoom |
| — | other `[SEC:]` anchors | ids, tree-model, tree-edit, tree-style, tree-nav, search, measure, text-wrap, layout-measure, layout-place, layout, templates, project-json, state, dom-helpers, canvas-measure, status, history, view, render-map, panels, inline-edit, node-actions, notes, new-map, export-svg, export-png, export-json, print, search-ui, zoom, swatches, editor-events, keyboard, events-toolbar, events-panel, events-search, events-export, theme, web-only, init |
| 1025 | `[DECISION]` | templates are generic prompts only |

## Features vs the live tool

- **Kept:** own SVG renderer with real `<text>`/`<tspan>`; Tab child / Enter sibling / F2 or double-click edit / Delete (children move up) / arrow keys / Space fold; toolbar buttons for every action; tree layout left-to-right or right-to-left with folded branches and hidden-count badges; 8-color branch palette; 3 font sizes, bold, rounded or underline shape; per-node note marker + note popover; search with match count and jump (opens folded branches); undo/redo (80 steps); inline New map confirm and 4 templates (Blank, Study notes, Project plan, Book summary); 500-node / 180-char / 1500-char / 60-level caps; SVG export, PNG 1× and 2× (8192 px side cap), JSON export, JSON import (5 MB cap, validation), one-page landscape print with disclaimer; pan, wheel zoom, pinch zoom, fit, zoom buttons; fixed export names `helpercove-mindmap-YYYYMMDD`.
- **Dropped:** browser auto-save/restore (live used `localStorage`; P0 forbids storage — the map stays in the tab and JSON export keeps it); ads, shared site header/settings, service worker, JSON-LD and FAQ schema (old site shell).
- **Changed:** dark mode comes from the v2 theme tokens; the map canvas stays white paper in both themes so exports match the screen; the purple preset was replaced with a brown so the Design B palette rule holds.

## Self-check

- `node --check` on the extracted script: PASS.
- Static scan: no `innerHTML`, `outerHTML`, `document.write`, `eval(`, `new Function(`; no fetch/XHR/WebSocket, no `localStorage`/`sessionStorage`, no external URL in any resource attribute.
- Headless browser check (Playwright, Chromium, temp copy from `file://`, 1280 px and 320 px): 20/20 PASS — initial map drawn, add child, Tab/Enter keyboard, HTML-like text stays text, note marker, fold badge, search jump, undo, direction toggle, theme toggle, SVG and PNG downloads with fixed names, SVG has real `<text>` and no site name, bad JSON error, 501-node import rejected, good import loads, no sideways scroll at 320 px, 0 page errors, 0 network requests.
- Big 5 inputs: empty node text becomes "Untitled"; zero/huge amounts n/a; long text wraps at 214 px and is cut at 180 chars; malformed JSON import shows a MSG error; 501-node import is rejected.

## Notes

- `[DECISION]` Memory-only map (P0). Prose and the side panel tell the user that nothing is saved between visits.
- Note (assumption for review): the PNG export draws an SVG image from a `blob:` URL on a canvas; P0 allows `img-src blob:` and the URL is revoked right after drawing. Nothing is fetched from the network.
- No shared file change needed.
