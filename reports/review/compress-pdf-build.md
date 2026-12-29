# compress-pdf build report (rank 4, P0, Upgraded pilot)

**File:** `src/compress-pdf.html` — 141,285 B raw, 37,600 B gzip (source, includes not inlined; dist size comes from the build).
**Zones:** 1 Y, 2 Y, 3 Y, 4 Y (2/26, 53/191, 195/424, 428/1051, 1053/2069). **Named functions:** 72 (68 JSDoc blocks). **`[SEC:]` anchors:** 38, unique. **Includes:** `_shared/pdf-core.js` unchanged.
**Upgrade from:** pilot `helpercove-v2-blueprint/src/compress-pdf.html` + its build report. No tool behaviour changed.

## Risk and review tags (line numbers)
- [DECISION] 407: live-site "Related tools" links removed (v2 has no live pages yet); disclaimer stays.
- [DECISION] 1561: metadata (/Info + XMP) removed only when the file is rebuilt; original keeps it.
- [LIMIT] 438, 1213, 1233, 1451, 1482, 1560: 200 MB file, 100 MB target, 300 images, 100 MP JPEG, 256 MB decoded per job, 500,000 objects; [PERF] on 439, 1127, 1367, 1482, 1559, 1701, 1781 (one image at a time, released in finally; bounded search; yields).
- [SECURITY] 802 (image headers before any decoder), 936 (classifyImage), 1212 (readFileBytes checks), 1366 (discoverImages reads dictionaries only), 1481 (encodeCandidate), 1838 (showResult textContent), 1917 (downloadResult), 1945 (file events).
No `[ASSUME]` or open `[TODO-REVIEW]` left.

## What changed
- Zone 1 receipt in the new format (Freebuff line, P0, `PENDING_STAMP`).
- Zone 2 and markup restyled to design B "Signs": shared CSS verbatim, `body.tool.hue-pdf`, header/band/controls/keep/prose/footer; all old ids kept; page CSS on signs variables only. Dead editor/DOCX-preview CSS removed.
- Added `MSG` object, named `MAX_PDF_OBJECTS` and `YIELD_INTERVAL_MS`, `[SEC:theme]`, `[SEC:web-only]` (reused from `src/resize-image.html`).

## Features vs the live tool (from pilot report)
Kept all 22 pilot features. Still lost (unchanged from pilot): page rasterisation max mode, zoomable PDF preview, metadata-only fast path. Live-site related links removed (see [DECISION] 407).

## Self-check
- CSP meta: exact P0 line, unchanged. No network or storage APIs; no `innerHTML` use (one comment mentions it). `node --check` on the inlined script: OK.
- Browser smoke (Chromium, temp copy with includes inlined, http + file://): 25/25 checks pass. PDF with a Flate RGB image, target 100 KB -> 41 KB (85.8% smaller), `photo_100kb.pdf` downloaded, report row listed. PNG image compressed, format picker shown. Empty PDF, text renamed `.pdf`, `.txt`, target 0 gave clear messages. Preset highlight, reset, theme toggle, no sideways scroll at 320 px, zero outside requests, no console/page errors, keep box hidden and brand without href on `file://`.
- Not checked here: repo build script and Playwright suite (parent runs them), split/reorder/stamp flows (untouched), Firefox/Safari, dark-mode contrast, 200 MB refusal in a real browser.

## Open notes for review
- Tiny closures (`skip`, `bad`, `fail`, `evaluate`, `render`, `followSystem`, inline listeners) have a comment or are covered by their parent's JSDoc, not their own full block. Flag if strict per-closure headers are required.
- `_shared/pdf-core.js` was annotated by another agent; this report covers the page only.
