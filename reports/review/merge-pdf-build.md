# merge-pdf build report — Wave 2 rebuild (page thumbnails), 2026-12-29

- Source: `src/merge-pdf.html` 136,707 B raw / 35,548 B gzip, 2,161 lines. Inlined at build time: `src/_shared/pdf-core.js` (HCPdf) + `src/_shared/pdf-render.js` (HCRender). CSP profile **P0** unchanged (pure JS, no worker, no WASM). Model(s): none.
- Zones: Zone 1 Y, Zone 2 Y, Zone 3 Y, Zone 4 Y (markers exact). 29 unique `[SEC:]` anchors (new: `[SEC:thumbnails]` L1336). Every new function has a JSDoc header. MSG object unchanged. v2.0.0 trust copy kept (band trust line, save-row, drop-trust, boundary note, fun-fact, support-note, signoff, `►` summaries).

## What changed (Wave 2 item 8, merge-pdf half)
- Page cards in Split and Reorder modes now show a small **real page thumbnail** drawn by the shared HCRender (`HCRender.renderPage`), so scanned (image-only) pages show a picture instead of a blank/text-only card.
- Lazy and bounded: only cards on or near the viewport are drawn, one at a time (scroll/resize timer, 120 ms); each canvas is at most 200 px on its longest side and 40,000 pixels total; the first **200 pages** get a preview, later pages keep the paper-sheet icon.
- Cancel-aware: the thumbnail pass stops on a busy job, a new file, an unload, or a grid rebuild; a failed page falls back to the paper-sheet icon (3 failures in a row end the pass) and never blocks page operations.
- Rotation is applied to the preview (reorder rotate re-draws the card landscape/portrait). Split card click only refreshes selection, so the thumbnail stays.
- Page operations unchanged: merge, split/extract (PDF + ZIP), reorder, rotate, remove/restore, stamp; existing IDs unchanged.
- Page copy updated to match: the old "picture thumbnails are not drawn" wording now says the first 200 pages get a small approximate preview and later pages show a paper-sheet icon.

## Tags (new/changed lines)
| Tag | Lines |
|---|---|
| `[SEC:thumbnails]` | 1336 (lazy thumbnail queue, cancel, viewer hooks) |
| `[LIMIT]` | 887-892 (200 previews per PDF, 200 px side, 40,000 px canvas) |
| `[PERF]` | 477, 1385, 1398, 1421, 1468 (visible-only, sequential, yield between cards) |
| `[DECISION]` | 477 (HCRender pure-JS preview, no pdf.js/worker, P0 kept) |

## Checks (temp inlined copy outside the repo, Chromium/Playwright)
- `node --check` on the inlined script: pass. No `innerHTML`/`eval`/storage/network APIs in the page code.
- Generated test PDFs: a 2-page JPEG-image-only (scanned-like) PDF and a 2-page text PDF.
- Scanned PDF: page 1 thumbnail 155x200 drawn with the blue JPEG pixels (centre [31,79,215]) on white; page 2 thumbnail drawn; text PDF thumbnail shows text pixels.
- Reorder: rotate page 1 -> thumbnail 200x155 landscape with the image; download `scanned_updated.pdf` reopens in HCPdf with 2 pages and `/Rotate 90`; move, remove, restore, reset OK.
- Split: thumbnail drawn, card select keeps thumbnail, `scanned_selected-pages.pdf` and `scanned_pages.zip` download OK.
- Merge: two text PDFs -> `merged-2-files.pdf` (1,252 B) OK.
- Empty state buttons disabled; `bad.pdf` and empty `.pdf` show clear error sentences; 320/768/1280 px no horizontal overflow; light/dark toggle works and thumbnails still draw in dark; `file://` hides save-row/support-note and drops html links; 0 console/page errors; 0 network requests. **52 checks, all PASS**.
- Not run: `scripts/build_and_stamp.py` and the repo Playwright gate (parent agent runs them; shared outputs). Large-PDF (100+ page) thumbnail scroll timing not measured here.

## Limits / residuals
- Previews are approximate (HCRender skips shading, patterns, Type3 fonts, exotic colour spaces, inline images) — same honest limits as the PDF Editor preview; page operations never depend on them.
- A thumbnail copy of the loaded PDF is held only while cards are being drawn; it is closed on busy/new file/unload.
- Pages after 200 keep the paper-sheet icon and the text line; no unlimited thumbnail rendering.
