# diagram-maker — Step 1 build report (Freebuff, batch-14, 2026-12-27)

Built from the live HelperCove Diagram & Flowchart Maker (`v1-site\DiagramMaker\assets\engine.js` + `app.js`) as one self-contained P0 file. Step 1 only; the repo gate was not run (the router runs it).

Size: 107,833 B raw / 29,016 B gzip · 1,959 lines · 32 unique `[SEC:]` anchors · 81 named functions + 1 function expression, 90 JSDoc blocks · 41 `MSG` keys.
Zones: 4/4 — Zone 1 receipt (lines 1–18) · Zone 2 CSS (28–137) · Zone 2 markup (141–307) · Zone 3 logic (310–861) · Zone 4 DOM (862–1956).
CSP: exact P0 line from `src/template-master.html` (`connect-src 'none'`). P0 page: no AI, no storage, no network, no requests, works from `file://`.
Design B "Signs": `body class="tool hue-text"`; band category "File & Text"; workspace card; `.keep` (Download + Inspect Annotated Source); prose; footer ledger link + 2 closed `<details>`; light and dark themes; 320/768/1280 px.

## Tag table (line numbers in src/diagram-maker.html)

| Tag | Line | What it marks |
| --- | :-: | --- |
| `[LIMIT]` | 312 | All hard caps: 2,000 shapes, 4,000 connectors, 4,000-char text, 60-char label, 100 undo steps, 5 MB import, ±100,000 coords, sizes 20–20,000, font 8–72, zoom 0.2–4 |
| `[DECISION]` | 372 | Shape palette and default text match the live makeShape, so old JSON projects look the same |
| `[SECURITY]` | 597 | escapeXml: escapes `& < > " '` on every value that goes into the SVG string |
| `[ASSUME]` | 598 | Routing, shapes and SVG strings match the live engine (parity script); the text-shape rect is the one intended fix |
| `[SECURITY]` | 609 | textSvg: shape text lines escaped before they join the SVG string |
| `[SECURITY]` | 630 | shapeSvg: fill, stroke and data-shape-id escaped; text shapes get one clean transparent rect |
| `[DECISION]` | 646 | Live wrote fill/stroke twice on text rects, which strict XML parsing rejects; v2 writes them once |
| `[SECURITY]` | 672 | contentSvg: connector labels and data-conn-id escaped; marker defs are local ids only |
| `[SECURITY]` | 755 | validateProject: untrusted imported JSON clamped (coords, sizes, fonts, stroke, radius, text, label); ids in a null-prototype map; colours must be `#rrggbb` or `transparent` |
| `[LIMIT]` | 776 | Project cap: more than 2,000 shapes or 4,000 connectors is rejected whole |
| `[DECISION]` | 864 | No storage: the live browser-storage auto-save is gone; the board lives in this tab only, JSON export keeps a copy |
| `[SECURITY]` | 927 | render: SVG text parsed with DOMParser (never HTML string assignment), nodes imported, textContent messages only |
| `[SECURITY]` | 957 | History: snapshots re-validated through validateProject on restore |
| `[PERF]` | 977 | Undo keeps at most 100 snapshots in memory |
| `[SECURITY]` | 1108 | Inline editor: textarea value cleaned of control characters, cut to 4,000 chars |
| `[LIMIT]` | 1333 | Drops under 12 px use default sizes; the board stops at 2,000 shapes (also checked on Duplicate) |
| `[SECURITY]` | 1660 | Export: fixed `helpercove-diagram-YYYYMMDD.*` names, blob: URLs revoked after 1.5 s, PNG drawn on a local canvas |
| `[SECURITY]` | 1786 | Import: file checked against 5 MB, FileReader text parsed with JSON.parse then validateProject |
| `[LIMIT]` | 1796 | Import cap: files over 5 MB are refused before reading |

`[TODO-REVIEW]`: none. `[MODEL]`, `[FALLBACK]`: none (P0 page, no model).

## Features kept vs live (`v1-site\DiagramMaker`)

- Kept: 10 tools (Select, Rectangle, Rounded, Decision, Ellipse, Database, Input, Text, Sticky note, Connector); click or drag to draw with snap-to-grid (10 px); drag to move (attached connectors follow); connector picking with elbow/straight routing and labels; Style panel (fill, border, text colour, text, font size, border width, radius, dashed) and bring-to-front/send-to-back; 5 templates (blank, simple flowchart, org chart, process steps, decision tree); pan, wheel zoom, pinch zoom, zoom buttons, Fit; undo/redo (100 steps), duplicate, delete; keyboard shortcuts (Delete/Backspace, arrows 10 px or 1 px with Shift, Ctrl/Cmd+Z, Ctrl/Cmd+Y or Shift+Z, Ctrl/Cmd+D, Escape); export PNG at 1×/2× on white, SVG (no selection box, no watermark), JSON; import JSON; print stylesheet; inline text editing.
- Added for v2: pre-decode-free project validator hardening (colour check, null-prototype id map, finite checks), caps shown in the status line at 2,000 shapes / 4,000 connectors, Escape cancels the inline editor, all messages in one `MSG` object, theme toggle, skip link, downloaded copy hides site-only links.
- Dropped: ad slots and Google ad script, JSON-LD and FAQ schema, shared site header/settings panel, service worker/offline manifest, related links, `window.DiagramCore` / `window.DiagramMakerApp` globals (modules merged into one file), localStorage auto-save of the board, view/pan restore.
- `[DECISION]` Auto-save is dropped with storage (P0, no storage). On load the page always opens the simple flowchart starter; the panel says the board stays in this tab and JSON export keeps a copy.
- `[DECISION]` Connector label cap is 60 chars everywhere (live UI 60, live validator 120); colour fields on import must be `#rrggbb` or `transparent` (live kept any string, escaped on output).
- `[DECISION]` Text-shape rectangles now carry one transparent fill/stroke (strict XML parse); text editing opens on the second press of the same shape within 450 ms and 8 px, because the browser `dblclick` event does not fire after the first click re-renders the node (same behaviour as the live dblclick path, now reliable).

## Self-check (temp copy in `hc-scratch/sbx-diagram-maker`, outside the repo; repo file byte-identical)

- `node --check`: pass. Static: 0 `innerHTML`/`outerHTML`/`document.write`/`eval`/`new Function`/storage/`fetch`/XHR/Worker/wasm; the only `http` strings are the SVG namespace and the two GitHub links.
- Engine parity vs live `assets/engine.js` (`parity.js`): 211/211 equal — makeShape for all 8 types, fromTemplate for all 5 names, bounds, contentSvg (with selection), toSvgString (1× and 2× with background) over templates and over hostile text (`<b>`, quotes, newlines, emoji), connectorPoints for all 72 shape pairs (elbow + straight), board add/remove/find/move, validateProject outcomes. Documented differences: connector to an inherited key like `constructor` is rejected (live accepted it), ids like `__proto__` stay plain string ids, bad colours reset to defaults, text-shape SVG fixed.
- Headless Chromium from `file://`, network off (`check.js`): 103/103 pass, 0 requests, 0 page/console errors, 0 CSP violations. Covers boot (5 shapes, 5 connectors, starter template, undo/redo disabled, 2 closed footer details, `.keep` hidden, brand href removed), draw by drag, panel styling, undo/redo, connector tool + routing + label, inline edit (Enter saves, Escape cancels, hostile `<img onerror>` stays text), text tool + editor, arrow nudge + Ctrl+Z, duplicate, Delete, templates (blank/flow/org/process/tree), empty-export errors (SVG/PNG/JSON/print), zoom/Fit/snap/theme, SVG/JSON/PNG downloads (names `helpercove-diagram-YYYYMMDD.*`, PNG signature, 2× width = 2 × 1× width), imports (good project with text + bad fill cleaned, bad JSON, connector to missing shape, 2,001 shapes, 5 MB+ file, `__proto__` ids with no pollution), no sideways scroll at 320/768/1280 in light and dark.
- Contrast (computed, light and dark): minimum 7.28:1 light, 9.18:1 dark across headings, band, prose, hints, status ok/error, panels, buttons, pressed tool, footer, keep block — all ≥ 4.5:1.
- Not run: repo gate (the router runs it), real OS print dialog, real screen reader, real clipboard.
