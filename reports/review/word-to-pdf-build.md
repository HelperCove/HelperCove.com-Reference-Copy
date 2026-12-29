# word-to-pdf build report (v2 standard, 2026-12-24)

Tool: Word to PDF Converter (rank 2, live path `/file-and-text/word-to-pdf/`). Base: top-10 pilot copy, brought to the v2 standard with no behaviour change.
Builder+Annotator: Freebuff Desktop (Claude) 2026-12-24.
Source size: 441,329 B raw / 206,586 B gzip (source, includes font data). Dist sizes come from `scripts/build_and_stamp.py` (not run here).
Zones: 4/4 present. Markers at lines 2/30 (Z1), 56/201 and 205/368 (Z2), 375/1709 (Z3), 1711/2954 (Z4).
Functions: 93 declared functions; JSDoc blocks: 104; `[SEC:]` anchors: 101 (all unique).
## Risk tag table (line numbers in src/word-to-pdf.html)
| Line | Tag | Note |
| ---: | --- | --- |
| 380 | [LIMIT] | 20,000 blocks, 2,000 pages, 16 MB per XML part, 48 MB XML total |
| 390 | [SECURITY] | untrusted .docx parts parsed as XML; DOMParser runs no scripts |
| 576 | [SECURITY] | ZIP / OLE / encrypted container check before unzip |
| 632 | [SECURITY] | unzip and parse of untrusted parts, bounded by limits |
| 1073 | [PERF] | parser yields every 128 child nodes for Cancel |
| 1700 | [LIMIT] | embedded Noto subsets cover Greek, Cyrillic, Latin Extended only |
| 1716 | [LIMIT] | 25 MB file, 24 preview pages, 100 MP image, 256 MB PDF, 6000 px canvas |
| 1717 | [DECISION] | preview shows the first 24 pages only; PDF has every page |
| 2025 | [SECURITY] | embedded image header sniffing before decode |
| 2185 | [PERF] | image budgets (100 MP each, 192 MB raw, 48 MB previews) |
| 2652 | [SECURITY] | blob URL revoked 1.5 s after download click |
| 345 | [DECISION] | (markup) related tools now link to v2 pages, not live ad pages |
No `[TODO-REVIEW]` left open. No `[ASSUME]` tag placed.

## What changed from the pilot
- New Zone 1 receipt (Freebuff line, CSP profile P0, `PENDING_STAMP`); CSP meta unchanged (exact P0 string).
- Design B "Signs": shared CSS from `todo/signs-1.md`, `body class="tool hue-pdf"`, header with wave brand + All tools + theme button, band, `.controls`, `.keep`, `.prose`, `.foot`. Page CSS uses signs variables only; no gradients, shadows or tints.
- `[SEC:theme]` (#themeBtn, memory only) and `[SEC:web-only]` added; one `MSG` object holds fixed messages; `[SEC:]` + JSDoc on every function (64 headers expanded with EDGE/WHY, 8 new).
- Embedded font data, `@include` lines and all tool ids unchanged.

## Features vs live (pilot report: kept 20, LOST 1)
- Lost: preview shows the first 24 pages (honest "first 24 of N" note); the PDF has all pages.
- Limits kept: fonts substitute to Helvetica/Times/Courier; Greek, Cyrillic, Latin Extended use embedded Noto subsets; other scripts become `?` and are counted in a notice.

## Self-check
- CSP meta exact P0: YES. `innerHTML` / `outerHTML` / `document.write`: none.
- Headless Chromium smoke (temp inlined copy over http, 2026-12-24): 18/18 PASS - band + body class, theme toggle, keep box on http, simple-letter.docx loads (1 page, preview canvas), Download PDF saves a 1,585 B `%PDF-` file, table.docx and image.docx load, CJK notice, `.doc`, 0-byte and corrupt `.docx` show clear messages, 320 px scrollWidth = 320, 0 outside requests, 0 page errors, 0 console errors.
- Not verified: dist build + Playwright suite (parent runs them), Firefox/Safari, dark-mode contrast, a file over 25 MB, emoji/`<script>` file names, Cancel mid-run, real phone.

## [IMPROVE]
- Add an in-repo sample .docx button so first-time users can try the converter without a file.