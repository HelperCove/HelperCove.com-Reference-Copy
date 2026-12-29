# pdf-to-word build report - Wave 2 rebuild (Freebuff, 2026-12-29)

Tool: PDF to Word Converter (rank 1). CSP profile: P0. Models: none.
Source: `src/pdf-to-word.html`, 208,091 B raw / 58,764 B gzip (source, not the minified dist). Zones: 4/4 markers exact. 83 named functions, 59 unique `[SEC:]` anchors (no duplicates). v2.0.0 trust copy from the last commit kept (band trust line, save-row, type note, boundary note, fun-fact, support-note, sign-off, `►` summaries, shared CSS).

## What changed (Wave 2 item 6: rare compression filters)
- New `[SEC:lzw]` decoder `lzwDecode` (line 1162, L1162-1218): ISO 32000-1 section 7.4.4 LZW, MSB-first 9-12 bit codes, Clear 256, EOD 257, KwKwK case, EarlyChange 1 default (0 supported), 4,096-entry table, 64 MB sink cap, budget tick + Cancel pause, "parse" error on an invalid code.
- `[SEC:stream-decode]` `decodeStream` (L2062-2071): handles `/LZWDecode` (and `/LZW`) then applies PNG/TIFF predictors; handles `/Crypt` only when `/Name /Identity` (any other use throws the encrypted message). Unsupported filters still stop with the named-filter message instead of hanging.
- Page text updated: filter list in "What is simplified" and the Zone 1 Formula/Source line. Reader structure unchanged (already had xref tables/streams, object streams, scan fallback, Flate, ASCIIHex, ASCII85, RunLength, predictors, encrypted-PDF refusal); the shared `pdf-core.js` reader itself came from this page, so switching to it would add no coverage.
- No change to CSP meta (exact P0), element IDs, extraction, layout or DOCX writer.

## Risk and review tags (new/changed lines)
| Line | Tag | Note |
|---|---|---|
| 759 | [SECURITY] | PDF reader: untrusted bytes range-checked (unchanged) |
| 760 | [PERF] | Yield about every 50 ms so Cancel works (unchanged) |
| 780-782 | [LIMIT] | 64 MB per stream, 256 MB per document (filter list now names LZW) |
| 1162 | [SEC:lzw] [SECURITY] | LZW decoder: table capped at 4,096 entries, output sink capped at 64 MB, budget pauses |
| 2062-2071 | [SECURITY] | LZW branch reads only bounded parm.EarlyChange; Crypt branch refuses anything not Identity |

No `[TODO-REVIEW]` left open. Earlier tag table (2026-12-24 report) line numbers shifted by +3 (Zone 1 note) and +57 (LZW block) below line 1162.

## Checks run (temp copy in the system temp folder, no repo build script, no repo test files)
- `node --check` on the inline script: pass. No innerHTML/outerHTML/document.write/eval/new Function/storage/network API in the script.
- Repo `verify_content.spec.js` copied to temp and run against the temp page: 20/20 pass (all layout, table, list, edit, form-warning, Flate tail, CMap, 5,000-page cut, Cancel, drop-warning and file:// checks).
- Extra temp Playwright tests, 7/7 pass: LZW short text; LZW long stream (pypdf 7.2 `LzwCodec` reference encoder) crossing 9/10/11-bit codes and a table reset; `[/ASCII85Decode /LZWDecode]` chain; `/Crypt` Identity; `/JBIG2Decode` unsupported -> clear message shown, no page error, export stays off; Flate + filled form field warning; `lzwDecode` rejects an invalid first code with `parse`.
- `.docx` output of the LZW long test: valid ZIP (`testzip()` clean), `[Content_Types].xml`, `_rels/.rels`, `word/document.xml`, `word/styles.xml`, `word/numbering.xml` all XML well-formed, full 500-word text present.
- Real test-kit PDFs (`C:/WEBSITES/hc-test-kit/files/pdf`): sample (3 pages) and tables (2 pages, table rows) convert with export enabled; scanned and photo-heavy show the no-text-layer scan notice; password-protected shows the encrypted message; 0 page errors.
- LibreOffice is not installed on this machine (`soffice` missing), so the .docx was checked with Python zipfile + XML parsing, not opened in Word or LibreOffice Writer. Word fidelity remains unproven in a real word processor; structure follows the existing WordprocessingML writer unchanged.

## Not done / limits
- LZW EarlyChange 0 is implemented but only EarlyChange 1 was tested against an external reference encoder (pypdf 7.2).
- Image-only filters (DCT/JPEG, CCITT, JBIG2, JPX) stay unsupported for text extraction by design: images are not converted, only text streams/CMaps are decoded.
- No new third-party library added; no PDF.js path taken.
