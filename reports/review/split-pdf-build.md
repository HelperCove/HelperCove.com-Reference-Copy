# Build report: split-pdf (Wave 2 rebuild: page thumbnails), 2026-12-29

- File: `src/split-pdf.html`, 628,905 B raw / 240,995 B gzip (excl. build minify). Zones 4/4 present. 36 named functions (7 new).
- CSP: unchanged P2 literal (`connect-src 'none'; wasm-unsafe-eval; worker-src blob:; media-src blob:`); no new network, storage, worker or WASM.
- New code: `_shared/pdf-core.js` + `_shared/pdf-render.js` inlined via `/*@include*/` (HelperCove shared code, MIT; no pdf.js). Thumbnails draw lazily through one IntersectionObserver on the visible page cards and one-at-a-time queue; the split engine stays pdf-lib/fflate.
- New limits: `MAX_THUMB_PAGES = 60` (pages 1..60 get a picture; later pages keep the number button and a note), `THUMB_WIDTH = 132 px`, `THUMB_MARGIN = 200 px` pre-draw margin. Existing 150 MB, 5000-page button cap, range caps unchanged.
- On-page copy updated: new prose bullet (approximate thumbnails, first 60 pages, saved pages are original) and a note when a PDF has more than 60 pages.

## Risk tags (line numbers)
| Tag | Line | Meaning |
| --- | --- | --- |
| [LIMIT] | 296, 299-301 | existing caps plus the 3 thumbnail limits (60 pages / 132 px / 200 px margin) |
| [PERF] [LIMIT] | 721 | thumbnail queue: one at a time, visible cards only, 60-page cap |
| [DECISION] | 778 | reader view reports one filter name for a decodable chain (e.g. ASCII85+Flate) so raw images draw; HCPdf.decodeStream still applies the real chain and byte caps |
| [DECISION] | 856 | shared HCRender/HCPdf preview, no pdf.js; first 60 pages pictures, rest number cards |
| [SECURITY] | 963, 1026, 1110 | unchanged: file checks before parse, blob URL from own output, one add-files path |
| [LIMIT] | 964 | unchanged 150 MB file cap |

## Features changed vs the live tool
- Added small page thumbnails on the page grid (lazy, cancel-aware, bounded to 60 pages); numbering, selection, range sync, single-PDF and per-page ZIP downloads are unchanged.
- Thumbnails are approximate (paths, text, JPEG and raw RGB/Gray images). Scanned-style pages with ASCII85+Flate image chains now draw through the reader view. Still not drawn (shared renderer limits): JPEG 2000/CCITT/LZW images, shading, patterns, Type3 fonts, inline images, soft masks.
- Thumbnail failures are silent (the numbered card stays). Best effort only; the export path is not involved.

## Checks run (temp inlined copy outside the repo; Chromium via repo node_modules)
- `node --check` on the Zone 3/4 script: OK. 27 unique `[SEC:]` anchors (no duplicates). No innerHTML/outerHTML/document.write/eval/new Function, no storage, no fetch/XHR/WebSocket in own code.
- Playwright (20 checks, all PASS): bad-file message; `scanned.pdf` (image-only) thumbnail drawn (498 non-white px, 132x171 canvas); `sample.pdf` 3/3 thumbnails drawn; typed range 1-2 selects 2 cards; single-PDF download is a valid 2-page PDF (read back with pdf-lib); ZIP download is a ZIP with a PDF; Reset clears; `photo-heavy.pdf` thumbnail drawn (15,444 px); no overflow at 320/768/1280 px; dark theme toggle and label; 0 console/page errors.
- Playwright second run (11 checks, all PASS): `file://` offline load, scanned thumbnail drawn (498 px), save row and support note hidden, no visible html links, 0 errors, 0 CSP violations; 65-page PDF gives 65 cards, exactly 60 thumbnail canvases, cap note shown, range still selects pages 62-65.
- Not run: full repo gate, cross-browser (Firefox/WebKit), screen reader pass. The thumbnail canvas is a small white page on the card in both themes.

## Residuals / notes for the reviewer
- `_shared/pdf-render.js` was not edited (not owned by this build). Its raw-image branch still rejects multi-filter chains; the local `makeThumbDocView` works around it for this page only. A shared fix would remove the wrapper here and help merge-pdf/pdf-editor.
- No text-line summary on cards (the previous build never had it); cards show picture + page number + check mark.
- No owner decision needed.
