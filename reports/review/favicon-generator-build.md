# favicon-generator — build report (batch-15, Step 1 BUILDER / SELF_SMOKE, Freebuff)

- **Size:** 79,615 B raw / 22,840 B gzip (dist after the stamp is smaller; budget <= 10 MB / <= 3 MB)
- **Zones present:** Y (Zone 1 receipt, Zone 2 CSS + Markup, Zone 3 Pure Logic Engine, Zone 4 DOM Controller)
- **Functions:** 49 (function declarations and const arrow helpers)
- **Anchors:** 26 `[SEC:]` anchors
- **CSP profile:** P0, exact meta line from `src/template-master.html` (`connect-src 'none'`)

## Anchor list (line numbers in `src/favicon-generator.html`)

| Line | Anchor | Line | Anchor |
| :-: | :--- | :-: | :--- |
| 296 | `[SEC:constants]` | 969 | `[SEC:render]` |
| 321 | `[SEC:messages]` | 1161 | `[SEC:file-load]` |
| 348 | `[SEC:sanitize]` | 1224 | `[SEC:download]` |
| 421 | `[SEC:options]` | 1286 | `[SEC:copy]` |
| 464 | `[SEC:files]` | 1317 | `[SEC:events-source]` |
| 479 | `[SEC:geometry]` | 1344 | `[SEC:events-style]` |
| 542 | `[SEC:alpha-bounds]` | 1359 | `[SEC:events-download]` |
| 580 | `[SEC:ico]` | 1395 | `[SEC:theme]` |
| 618 | `[SEC:manifest]` | 1444 | `[SEC:web-only]` |
| 653 | `[SEC:snippet]` | 815 | `[SEC:controller]` |
| 684 | `[SEC:bytes]` | 818 | `[SEC:state]` |
| 709 | `[SEC:zip]` | 824 | `[SEC:dom-helpers]` |
| 849 | `[SEC:render-canvas]` | 925 | `[SEC:generate]` |

## Risk tags

| Line | Tag | Text |
| :-: | :--- | :--- |
| 297 | `[LIMIT]` | named caps: upload size, working image size, padding, names, ZIP size |
| 301 | `[LIMIT]` | `WORK_SIDE = 1024` px working copy |
| 302 | `[LIMIT]` | `MAX_FILE_BYTES = 25 MB` upload cap |
| 304 | `[LIMIT]` | `PAD_MAX = 25` % |
| 311 | `[LIMIT]` | `MAX_NAME = 60` chars |
| 312 | `[LIMIT]` | `MAX_SHORT_NAME = 12` chars |
| 313 | `[LIMIT]` | `MAX_LETTERS = 2` chars |
| 314 | `[LIMIT]` | `MAX_ZIP_BYTES = 16 MB` ZIP cap |
| 322 | `[DECISION]` | one MSG table for all text |
| 460 | `[DECISION]` | letter mode forces a color background |
| 1169 | `[PERF]` | 1024 px working copy bounds the alpha scan to about 1M pixels |

No `[SECURITY]`, `[TODO-REVIEW]` or `[ASSUME]` tags. `[SECURITY]`-style blocks are covered by the `[SEC:*]` anchors above (file load, ICO/ZIP bytes, copy, downloads).

## Features kept vs the live copy

- Kept: letter/initials mode (1–2 chars) and image mode (PNG, JPG, WebP, SVG); background color or transparent; letter color; padding 0–25%; rounded corners; trim transparent edges; maskable 512 px icon; Apple touch icon 180 px square and opaque; previews (light/dark tabs 16 and 32 px, home tile, maskable safe-zone and circle crop, generated icon tiles); `favicon.ico` with 16/32/48 px PNG entries built in code; PNG icons 16/32/48/96/180/192/512; `site.webmanifest`; `head-snippet.html`; copy HTML snippet and copy manifest; ZIP `helpercove-favicons.zip` in folder `favicons/`; single-file downloads; low-resolution warning under 512 px; 1024 px working copy for large images; SVG render failure asks for PNG; taint guard before pixel reads; image mode without a source blocks icon downloads.
- Added: Reset button (restores default options and clears the loaded image); in-page ZIP writer; status line uses `#status-msg` like the v2 template; "1 file left the device? no" is not claimed - privacy text matches the template.
- Changed: ZIP built by an in-page store-mode writer ([SEC:zip], CRC-32 + local/central/end records) instead of the bundled fflate library, so the page has no vendor code; UTF-8 names and fixed 2026-01-01 timestamp make bytes repeatable. Options are memory only: the live copy saved options in `localStorage`, the v2 page saves nothing (no storage under P0).
- Dropped: ads, tracking, service worker, shared site header/settings panel, SEO/meta tags of the old site, `localStorage` option memory, `parseIco` helper (not used by the UI), `fileList` helper (replaced by the select builder in `[SEC:render]`).

## Self-check

- CSP meta equals P0 from the template: Yes. `innerHTML/outerHTML/document.write/eval/new Function/localStorage/sessionStorage/fetch/XHR/WebSocket/sendBeacon/indexedDB/Worker`: all 0 occurrences. `node --check` on the script: pass.
- Browser check (temp copy in the system temp folder, Playwright headless Chromium from `file://`): 0 console/page errors, 0 network requests. Letter mode draws 9 tiles (ICO, 7 PNG sizes, maskable) with a blob ICO preview; theme button toggles; pad slider reads 25; maskable off hides the row and removes the manifest entry; Reset returns to letter mode. ZIP download `helpercove-favicons.zip` (46 KB, 11 files in `favicons/`): Python `zipfile.testzip()` clean; PNG sizes 16/32/48/96/180/192/512/512-maskable exact; `favicon.ico` header type 1 with 3 entries (16/32/48, PNG payloads, offsets and sizes valid, equal to the single-file download). Image mode: 64 px transparent-border PNG loads, low-res warning shows, Trim reports 20 x 20 px; 600 px PNG loads with no warning; wrong type, empty file and 26 MB file are refused with named messages. No sideways scroll at 320/768/1280 px. `localStorage` not used.
