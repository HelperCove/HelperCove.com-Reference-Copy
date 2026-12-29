# pdf-to-word build report (Freebuff, 2026-12-24)

Tool: PDF to Word Converter. Rank 1. Live path: `/file-and-text/pdf-to-word/`. CSP profile: P0. Models: none.
Source: `src/pdf-to-word.html`, 198,838 B raw / 55,543 B gzip (source, not the minified dist). 3,776 lines. Zones: Zone 1 Y, Zone 2 Y, Zone 3 Y, Zone 4 Y (markers exact). 58 unique `[SEC:]` anchors. Figures refreshed after the Claude fix pass (see `pdf-to-word-fixes.md`).

## Risk and review tags (line numbers)
| Line | Tag | Note |
|---|---|---|
| 388 | [DECISION] | Related tools list links only v2 pages; hidden on file:// |
| 533 | [SECURITY] | DOCX XML escaping of every text run |
| 742 | [SECURITY] | PDF reader: numbers, lengths and counts range-checked |
| 743 | [PERF] | Yield about every 50 ms so Cancel works |
| 767, 768, 770 | [LIMIT] / [PERF] | Reader caps: 100 MB upload, 64 MB per stream, 256 MB per document, MAX_OPS, MAX_PAGES |
| 785 | [DECISION] | One frozen MSG object for user-facing errors |
| 813 | [LIMIT] | MAX_PDF_DEPTH 64 and object-stream limits |
| 903 | [PERF] | Inflate stops at MAX_DECODED_STREAM (bomb guard) |
| 1140 | [SECURITY] | PDF lexer token, depth and skip bounds |
| 1354 | [ASSUME] | MacRoman / StandardEncoding tables per PDF 1.7 Annex D |
| 1466 | [SECURITY] | CMap blocks found with indexOf (no quadratic regex) |
| 1920 | [SECURITY] | Stream filters capped per stream and per document |
| 2317, 2318 | [SECURITY] / [PERF] | Content operators: depth 6, text only via textContent, cooperative chunks |
| 2992 | [PERF] | Layout analysis is linear in text items |
| 3069 | [LIMIT] | Preview canvas: 4096 px per side, 16 M pixels |
| 3199-3201 | [SECURITY] / [PERF] / [LIMIT] | File checks before reading; 100 MB cap |
| 3504 | [SECURITY] | Editable preview takes plain text only (paste/drop guards) |

No `[TODO-REVIEW]` left open. `[SEC:web-only]` and `[SEC:theme]` logic added from `src/resize-image.html`.

## What changed vs the pilot
- Zone 1 receipt in the new format (CSP profile, Model(s), Audit Receipt with Builder+Annotator line, PENDING_STAMP).
- Zone 2 now uses design B "Signs": shared CSS from `todo/signs-1.md` pasted exactly, body `tool hue-pdf`, header `.head`, `.band`, `.controls`, `.keep`, `.prose`, `.foot`. Old look CSS and old variables removed. The white paper areas keep black ink and white paper.
- Zone 3/4 markers and `[SEC:]` anchors added; one `MSG` object holds the user-facing error sentences (reader budget messages and Zone 4 errors); reader caps named as constants and tagged. `MAX_UPLOAD_BYTES` / `TOO_BIG_MSG` duplicates in Zone 4 removed (reuse `MAX_FILE_BYTES` / `MSG.TOO_BIG`).
- Related tools section: dropped live-site-only links (no v2 page exists), added link to Merge PDF.

## Features dropped or changed vs the live tool (from the pilot report)
- The page preview is a text layout at the original positions, not a picture of the page.
- Scanned or image-only pages get a notice and a link to the OCR tool; encrypted PDFs are refused.
- RTL text keeps the order stored in the PDF (noted on the page).

## Self-check
- CSP meta line is the exact P0 string. No network code, no storage, no innerHTML/outerHTML, no inline handlers.
- Self-run (Chromium, temp copy served over http and opened over file://, no repo build script run):
  - `node --check` on the inline script: pass.
  - Real Word PDF (2 pages): converted, 21 blocks, stats shown; editing a block then Download .docx gave a 10,860 B file whose `word/document.xml` contains the edit; Download .txt / Print buttons wired; theme toggle flips data-theme and label.
  - Bad inputs: text file renamed `.pdf` -> "does not look like a PDF"; 0-byte `.pdf` -> "This file is empty"; `.png` -> "Please choose a PDF file"; message in `#errorBox`.
  - Zero requests other than the page; no console errors; no sideways scroll at 1280, 768, 375, 320 px; file:// hides the keep box, nav and brand/category hrefs.
- Not verified: `scripts/build_and_stamp.py` and the Playwright suite (parent runs them), Firefox/Safari, dark-mode contrast measurement, peak memory, very large PDFs, real Word/LibreOffice opening of the output, Cancel mid-conversion on a big file.

## [DECISION] / [IMPROVE]
- [DECISION] Related tools list trimmed to v2 pages only (see line 387).
- [IMPROVE] Large file: the whole PDF is read into memory as a binary string; a streaming reader would lower peak memory.
