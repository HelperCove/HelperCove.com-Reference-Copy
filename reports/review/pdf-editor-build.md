# pdf-editor build report (rank 9, live /file-and-text/pdf-editor/)

- Source size: 187,336 B raw / 49,761 B gzip (src file before minify); 3,081 lines.
- Zones: Zone 1 Y (new receipt, PENDING_STAMP), Zone 2 Y (CSS + Markup markers, design B "Signs"), Zone 3 Y, Zone 4 Y.
- Annotations: 29 unique `[SEC:]` anchors in the page, JSDoc header on every named function (112 declarations), MSG object for fixed messages, limits named at the top of Zone 3.
- CSP profile: P0, exact meta line unchanged. Models: none. Includes `_shared/pdf-core.js` and `_shared/pdf-render.js` unchanged.

## Tag table (line numbers in src/pdf-editor.html)
| Tag | Line |
|---|---:|
| [ASSUME] text box 0.6 em width / 1.2 em line height | 778 |
| [SECURITY] op values and user text become PDF content-stream syntax | 971 |
| [LIMIT] text 2,000 chars, stroke 1-24 pt, font 4-144 pt | 972 |
| [LIMIT] session memory 1 GB per tab; 256 MB decode per source | 1390 |
| [SECURITY] page list rows use createElement/textContent only | 1743 |
| [LIMIT] overlay canvas 4096 px / 16 MP | 1926 |
| [SECURITY] overlay drawing uses clamped numbers only | 1951 |
| [PERF] preview canvas cap and cancelled render work | 2033 |
| [SECURITY] colour swatches use fixed values only | 2135 |
| [LIMIT] image file 25 MB, 100 MP, 16,384 px per side, preview <= 2048 px | 2405 |
| [DECISION] approximate preview, Whiteout visual only, edits appended not flattened | 2501 |
| [LIMIT] embedded image downscaled to 4096 px / 8 MP | 2514 |
| [LIMIT] 200 pages, object and decoded-byte caps | 2702 |
| [PERF] output PDF held in memory once, budget pauses per page | 2703 |
| [TODO-REVIEW] | none |

## Changed vs the pilot
- Receipt updated to the new Audit Receipt format with the Freebuff Builder+Annotator line.
- Restyled to design B "Signs" (shared CSS, header with wave brand + All tools + theme button, colour band, `.controls`, `.keep`, `.prose`, footer panels). All original element ids, hooks, messages, limits and shortcuts kept.
- Added `[SEC:theme]` (same behaviour: remembers for the visit, label shows next theme) and `[SEC:web-only]` (file:// hides web-only blocks and drops brand/category hrefs).
- Added missing JSDoc headers, `[SEC:]` anchors, risk tags and the MSG object (fixed messages moved into it with the same wording).
- Removed two unused pure helpers from the pilot (`pushHistory`, `duplicatePage`) as dead code; nothing called them.

## Features vs the live tool (as recorded by the pilot, unchanged)
- 39 kept, 2 lost: the preview is approximate (not a pixel picture of the page) and edits are written into the PDF instead of as a flattened overlay. Whiteout is a visual cover only.

## Self-check
- CSP meta present and exact P0; zero network code; no innerHTML, no eval; no storage.
- `node --check` on the inlined script passes; includes inline cleanly.
- Temp Chromium smoke test over http (26 checks, all pass): loads with no page errors and only the page request; band colour; theme toggle; 320 px no sideways scroll; open a real PDF (status, page row, preview); place a text op and edit it; rotate + undo; download `helpercove-edited-my-test.pdf` (1101 B, valid %PDF, larger than input); extract-without-tick warning; Clear with confirm; Big 5 (0-byte, corrupt, emoji/`<script>` file name shown as text); file:// hides keep box and nav and drops brand href; no page errors.
- Not verified: dist build / repo Playwright suite (parent runs them), Firefox/Safari, dark-mode contrast, merged PDF flow, image/signature placement, 200-page and memory-full refusals, real print/reader rendering of the exported PDF.

## Decisions / improvements
- [DECISION] AI/neural editing is out of scope for this no-AI tool; no model is loaded.
- [IMPROVE] the approximate preview could one day cover shading and Type3 fonts; today it tells the user when features were skipped.
- [TODO-REVIEW] none.
