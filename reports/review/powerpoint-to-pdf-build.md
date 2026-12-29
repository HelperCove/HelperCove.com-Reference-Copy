# PowerPoint to PDF — build report (Step 1 BUILDER / SELF_SMOKE, Freebuff, 2026-12-27)
- File: `src/powerpoint-to-pdf.html` — 700,771 B raw / 261,085 B gzip, 3,360 lines. Own code lines 246-3334; vendored fflate 0.8.2 (3338-3339) and pdf-lib 1.17.1 (3342-3358; trailing source-map comment removed).
- Zones: Y (Zone 1 metadata lines 1-19; Zone 2 CSS 28-131 and markup 136-243; Zone 3 pure logic 246-2651; Zone 4 DOM controller 2652-3334). 116 function declarations with JSDoc headers; 20 unique `[SEC:]` anchors.
- Body `tool hue-text`; category File & Text (`index.html#text`); one H1; two closed footer details; ledger link; keep block.

## Tag table
| Tag | Lines | Note |
| --- | --- | --- |
| `[LIMIT]` | 248 | Hard caps: input 150 MB, 100 slides (warn > 50), ZIP 4000 entries, 400 MB or 100x file size + 8 MB unpacked, 200 MB per entry, canvas edge 4096 px |
| `[SECURITY]` | 352 | ZIP headers untrusted: EOCD, central + local header walk, sizes, ZIP64/encryption/method/name/extra checks, budget |
| `[PERF]` | 351 | ZIP walk reads headers only; fflate unpacks after the declared total check |
| `[SECURITY]` | 919 | Slide/layout/master/theme parts are untrusted XML (inert DOMParser, data only) |
| `[DECISION]` | 2087 | Bundled Noto Sans fonts not inlined (fetch in the live tool; P0 forbids); device sans-serif stack used |
| `[SECURITY]` | 2654 | All output via textContent/createElement/setAttribute; no HTML sinks, no storage, no network |
| `[PERF]` | 2908 | One canvas per slide (long edge <= 4096 px), released after its JPEG is embedded; slides one at a time |
| `[ASSUME]` / `[TODO-REVIEW]` | — | none |

## Anchors (line@name)
247@constants, 273@messages, 350@zip-check, 581@core-helpers, 918@xml-helpers, 1080@colors, 1299@rels-theme, 1428@parse-text, 1562@parse-shapes, 1968@parse-presentation, 2086@render, 2653@controller, 2657@state, 2717@images, 2758@result-state, 2824@load, 2907@convert, 3109@events, 3273@theme, 3322@web-only.

## Features kept / added / dropped vs the live tool
- Kept: drop zone and picker, hidden-slide option, 150/200 DPI quality, Convert/Cancel/New file, per-slide progress, slide previews, Simplified notice, result line, Download PDF (`helpercove-<name>.pdf`), 150 MB / 100-slide caps, 50-slide warning, live element ids, PDF Title = file base name, Creator = "PowerPoint to PDF".
- Added: ZIP package guard before fflate (`unzipPptx`: strict EOCD, central/local header walk, declared-size budget, ZIP64/encryption/method/name/extra refusal); slide-count limit checked before slides parse; Escape cancels a running conversion or returns to the picker; reachable "tomany" message.
- Dropped: Noto Sans font files via fetch (P0 forbids fetch/external files; device sans-serif used); AdSense slots, JSON-LD, shared site header/footer and offline hooks of the live site.
- Changed: pdf-lib resets Producer on save ("pdf-lib (https://github.com/Hopding/pdf-lib)"); the live `setProducer` call had no effect and was removed. FAQ uses plain h3/p (no extra details; footer keeps the two closed details). Copy states packages that unpack to at most 400 MB.

## Self-checks (temp copies outside the repo)
- `node --check` on all 3 script blocks: OK.
- Playwright Chromium over file://: 45/45. Exact P0 CSP, 1 H1, 2 closed details, body hue-text, theme toggle, 4 error fixtures rejected, sample.pptx (2 pages; 3 with hidden slides) and four-by-three.pptx (2 pages) convert and download; PDF page count, Title and Creator checked with pdf-lib; previews, Simplified notice, option-change invalidation, Escape, cancel, 320/768/1280 no sideways scroll, 0 outside requests, 0 console errors.
- ZIP guard in Node (Zone 3 only, real fflate): 13/13. sample/four-by-three/deflated zips unpack; duplicate names, path traversal, 500 MB declared entry, 20 MB declared entry on a small file, ZIP64 marker, local/central method mismatch, corrupt/empty/text files refused; understated usize refused.
- Not run: gate (`build_and_stamp.py`), screenshots, contrast measurement, Firefox/Safari, 100-slide decks, EMF/WMF placeholders.

## [IMPROVE] / [DECISION] notes
- [DECISION] Device sans-serif instead of bundled Noto Sans (P0 has no fetch/external files).
- [DECISION] Producer shows pdf-lib on save; no user data in metadata (Title = file base name).
- [DECISION] Each page is a JPEG image at 150/200 DPI (same as live); text is not selectable.
- [IMPROVE] A subsetted embedded font would need a larger library; out of scope for this port.
