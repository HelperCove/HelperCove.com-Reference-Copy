# compress-pdf build report (Wave 2 item 5: raster mode + page preview, P0)

**File:** `src/compress-pdf.html` — 171,230 B raw / 44,907 B gzip (source, includes not inlined; dist size comes from the build).
**Zones:** 1 Y, 2 Y, 3 Y, 4 Y. **Named functions:** 81 (79 JSDoc blocks; 2 tiny closures covered by parents). **`[SEC:]` anchors:** 45 unique.
**Includes:** `_shared/pdf-core.js` (unchanged), `_shared/pdf-render.js` and `_shared/pdf-make.js` (shared, unchanged). **CSP:** P0 exact, unchanged.

## What changed
- **Raster mode** (new option in `#pdfMode`): draws each page with the shared HCRender approximation at a DPI pass, encodes the page to JPEG, and writes a new PDF made only of those page JPEGs with HCMake. Bounded search over 4 DPI passes (140/100/72/50) and JPEG quality 0.35-0.85 (6 steps per pass). More than 20 pages is refused with a clear message. Original is offered if raster output is not smaller; a missed target offers the smallest raster result.
- **Honest warning** (`#rasterWarn`) shown only for raster mode: text stops being selectable/searchable; links, form fields and bookmarks are not kept.
- **Page preview** (`#previewBox`): draws the original page with HCRender (72 DPI, <= 1.6 MP), Previous/Next page buttons. After a raster result it switches to the saved page pictures (`_raster_<kb>kb.pdf` / `_raster_smallest_<kb>kb.pdf`; method note says text is now pictures). Reset/remove/new file clears it.
- Result note and over-limit message have raster wording; default smart/strong modes, image-file mode, IDs and behaviour unchanged.
- Copy: band, steps, "What is kept/skipped" (raster bullet), 2 new FAQs + FAQ JSON-LD entry, meta description updated. Trust copy from the last commit kept.

## Risk/review tags (new/changed lines)
- [LIMIT] 496, 529, 1434, 1454, 1681, 1790, 2014, 2075; [PERF] 497, 530, 1280, 1454, 1597, 1712, 1789, 2014, 2074, 2143.
- [SECURITY] 876, 1061, 1433, 1596, 1711, 2201, 2295, 2325 (existing) — new parsing/rendering uses the shared reader/renderer only; raster output goes through HCMake checks.
- [DECISION] 461 (old), 531 (raster uses HCRender, no pdf.js/worker, stays P0), 1791 (old). [SEC:] new: 528, 1265, 1279, 1307, 1342, 2013, 2073.
- No `[ASSUME]`, no open `[TODO-REVIEW]`.

## Self-check (temp inlined copy outside the repo, Chromium Playwright)
- `node --check`: OK. 36/36 checks pass. Requests: 1 (the page); 0 console/page errors; 0 outside requests.
- Preview: original page draws text; Next moves to page 2; scanned image PDF preview draws the photo.
- Raster: 2-page dense text PDF (167 KB) hit 60 KB target (59.3 KB, pass 50 DPI q0.72, 63.7% smaller), preview shows rasterised pages, download name `text2big_raster_60kb.pdf`, output reopens in the tool as 2 pages. A 9 KB text PDF with a 3 KB target honestly offers the original unchanged.
- 21-page PDF refused in raster mode ("up to 20 pages"); empty file and `.txt` give clear messages.
- Default smart mode on the scanned PDF still reports "text kept selectable". Light + dark at 320/768/1280: no horizontal overflow. Reset hides preview and returns mode to smart.
- Not run here: repo build/stamp and full gate (parent runs them); Firefox/Safari; a real 200 MB file; Cancel mid-raster in a browser; timing on a 20-page photo PDF.

## Limits / residuals
- Raster mode is an approximate renderer (HCRender): shading, patterns, Type 3 fonts and rare colour spaces are skipped, and pages above 20 are refused. Small text PDFs can grow with raster output; the original is then offered.
- No new third-party library; the default modes keep everything they did before (report, binary search, image files).
