# logo-maker — Step 1 build report (Freebuff, 2026-12-27)

Page: `src/logo-maker.html` — one self-contained file, no external resources.
Size: 102,719 B raw / 28,768 B gzip · 1,476 lines · 33 unique `[SEC:]` anchors · 41 named functions (JSDoc on each), 47 JSDoc blocks.
Zones: 4/4 — Zone 1 receipt (1–18) · Zone 2 CSS (28–153) · Zone 2 markup (158–294) · Zone 3 logic (297–834) · Zone 4 DOM (835–1473).
CSP: exact P0 line from `src/template-master.html` (`connect-src 'none'`). P0 page: no AI, no storage, no network, no requests, works from `file://`.
Design B "Signs": `body class="tool hue-text"`; band category "File & Text"; workspace card; `.keep` (Download + Inspect Annotated Source); prose; footer ledger link + 2 closed `<details>`; light and dark themes; 320/768/1280 px.

## Tag table (line numbers in src/logo-maker.html)

| Tag | Line | What it marks |
| --- | :-: | --- |
| `[LIMIT]` | 299 | Names ≤ 40 chars, tagline ≤ 60; icon scale 50–140, text size 60–160, tracking 0–12; 40 undo steps; project JSON ≤ 1 MB; PNG widths 64/512/1024/2048; preview favicon 32 px, tiles 56 px |
| `[LIMIT]` | 311 | 1 MB cap on a loaded project JSON file (new in v2) |
| `[DECISION]` | 366 | 129-icon set kept verbatim from the live engine, so the logo set does not change |
| `[SECURITY]` | 367 | Icon markup enters the page only through the SVG XML parser (DOMParser) |
| `[DECISION]` | 558 | Numbers checked with `Number.isFinite` (live used global `isFinite`) |
| `[ASSUME]` | 669 | Canvas sizes and text placement match live `layoutLogo` (reviewer can diff the block) |
| `[SECURITY]` | 784 | SVG string built from escaped text, validated hex colors and fixed icons; inserted only via DOMParser |
| `[DECISION]` | 837 | No storage: the old browser auto-save is dropped; Save project JSON keeps a copy |
| `[SECURITY]` | 901 | Logo and icon SVG parsed as XML with DOMParser and appended as nodes; no raw HTML string |
| `[SECURITY]` | 1137 | Exports use a Blob and a `blob:` URL only; link removed after click |
| `[DECISION]` | 1172 | PNG width from the select; any other value falls back to 512 px; height follows the layout ratio |
| `[SECURITY]` | 1225 | Project JSON is untrusted: 1 MB file cap, `JSON.parse` in try/catch, shape check, then `normalizeState` |
| `[DECISION]` | 1299 | Reset is undoable (live behaviour); Escape also calls Reset |
| `[DECISION]` | 1391 | Escape = Reset; live had no Escape key |

`[TODO-REVIEW]`: none. `[PERF]`, `[MODEL]`, `[FALLBACK]`: none (P0 page, no model).

## Features kept vs live (`v1-site\LogoMaker\assets\logo-engine.js` + `app.js`)

- Kept: 129 original geometric icons in 8 categories with category filter; business name (40) + tagline (60); 4 layouts (icon left/top, icon only, wordmark); 4 local font stacks; 6 palettes + custom primary / icon detail / text colors; container none/circle/rounded square; background transparent/white/solid color; light/dark/photo previews → light/dark/**grey**; favicon 32 px, dark tile and round avatar 56 px previews; icon scale, text size, letter spacing sliders; SVG download (text stays text); PNG at 512/1024/2048/64 px with transparency kept; project JSON save/load (validated, clamped); 40-step undo (reset included); long-name shrink/wrap/chunk with warning; honest trademark/no-AI notes; file names `helpercove-logo-<name>.svg|.png|.json`.
- Added for v2: 1 MB project JSON cap (`[DECISION]`); Escape = Reset; PNG button locked while a PNG is being made; all text in one `MSG` object; `Object.freeze` data tables; palette id validated on load.
- Dropped: ads and ad slots, tracking, service worker, shared site header/settings panel, JSON-LD and FAQ schema, related links, `localStorage` auto-save (`[DECISION]`, no storage), `window.LogoEngine` global (merged into one file), the photo image background for the preview (`[DECISION]` flat grey instead; Design B allows no gradients or extra images).
- `[DECISION]` PNG export size list is checked against `LIMITS.PNG_SIZES`; an unknown value uses 512 px.

## Self-check (temp parts in `hc-scratch/sbx-logo-maker`, outside the repo)

- `node --check` on the extracted script: pass. Static: 0 `innerHTML`/`outerHTML`/`document.write`/`eval`/`new Function`/storage/`fetch`/XHR/worker/wasm; only URLs are the SVG namespace and the two GitHub links.
- Engine parity vs live `assets/logo-engine.js` (`parity.js`): 3,484 checks, 0 differences (ICON_IDS, every iconMarkup, FONTS/PALETTES/LAYOUTS/SHAPES/BG_MODES, defaultState, normalizeState, layoutLogo, buildSVG incl. width/height overrides, fitText, textWidth, exportName, sanitizeName over 400 random states + junk/partial/out-of-range states).
- Headless Chromium from `file://`, network off (`check.js`): 73/73 checks pass, 0 requests, 0 page/console errors, 0 CSP violations. Covers load and 129 icons; type/tagline updates; 4 layouts; palette + custom colors; shape; background modes and bg color field; 3 sliders and outputs; long-name warning; category filter + icon pick; preview backgrounds; undo; Reset; Escape; SVG download name + content; PNG 512×192 and 64 px (signature + dimensions); project JSON save; load (values clamped), bad JSON, wrong shape, >1 MB file messages; XSS payload stays text; theme light/dark; contrast ≥ 4.5:1 both themes; no sideways scroll at 320/768/1280 in both themes.
- Not run: repo gate (the router runs it), real OS file picker, real clipboard, print dialog, screen reader, screenshot review.
