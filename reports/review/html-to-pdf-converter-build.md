# html-to-pdf-converter — Step 1 build report (Freebuff, 2026-12-30)

- File: `src/html-to-pdf-converter.html` — 73,496 B raw / 23,137 B gzip, 1,444 lines, 54 named functions (plus 12 inner helpers).
- Zones: Y (all 4 markers present). CSP: exact P0 meta line from `template-master.html` (`connect-src 'none'`). Body: `tool hue-text` (File & Text). Design B "Signs" shell, 19 unique `[SEC:]` anchors, JSDoc on every function, one `MSG` object, named constants, textContent only in Zone 4.
- Anchors (line): constants 225, messages 261, entities 280, tokenizer 300, tree 391, runs 422, block-builder 521, unicode 725, winansi 779, pdf-string 803, widths 832, wrapping 853, layout 923, pdf-writer 1069, convert 1115, preview 1144, controller 1233, theme 1380, web-only 1429.

## Risk tags (line numbers)
| Tag | Line | Note |
| --- | --- | --- |
| `[LIMIT]` | 226–230 | legend line and the four caps: MAX_HTML_CHARS 200,000 code points, MAX_FILE_BYTES 800,000, MAX_PAGES 400, MAX_NESTING 200 |
| `[DECISION]` | 244 | width fallback for WinAnsi bytes outside ASCII 32–126 (556 regular/bold, 600 Courier) |
| `[DECISION]` | — | italic has no base-14 italic face, so italic runs keep the flag `it:true` but draw with Helvetica F1 |
| `[DECISION]` | — | inline `<code>` uses Courier at the block font size (11 pt); `<pre>` is Courier 9.5 pt |
| `[DECISION]` | — | blockquote left rule is drawn only when the quote stays on one page; a quote across pages keeps its indent but no rule |
| `[DECISION]` | — | `MAX_HTML_CHARS` counts Unicode code points (not UTF-16 units) |
| `[SECURITY]`, `[ASSUME]`, `[TODO-REVIEW]`, `[PERF]` | — | none used |

## Built vs spec
- Own tokenizer (comments, doctype, quoted attributes, raw-text skip for script/style/title, whole-tree skip for noscript/template/svg/iframe/object/head); own tree builder (stray close tags ignored, open tags closed at EOF, depth over 200 ignored with text kept); own block builder; own PDF 1.4 writer (base-14 Helvetica / Helvetica-Bold / Courier, WinAnsiEncoding, uncompressed streams, xref + trailer + startxref + %%EOF, offsets from TextEncoder bytes).
- Inputs: textarea with the spec default sample, file input and drop (.html/.htm/.txt), page size Letter/A4, live Convert on 150 ms debounce, Download PDF (`page.pdf`), Copy summary, Clear (also Escape). Stats line: blocks · pages · PDF bytes; warnings line: "N images skipped", "N tables flattened", "N scripts removed", plus "Output cut at 400 pages".
- Layout constants from the spec: Letter 612×792, A4 595.28×841.89, margin 54, body 11/14, headings 20/26 .. 11/14 bold, pre Courier 9.5/12 indent 4, list indent 18 with bullet U+2022 (WinAnsi \225), blockquote indent 18 + 1.5 pt grey 0.6 rule, hr 0.75 pt with 8 pt space. Greedy wrap with own width tables; no hyphenation.

## Self-check (run on the source file and temp copies outside the repo)
- Node (Zone 3 extracted): all 10 spec test cases pass — h1 with /F2, `<br>` breaks, script/style dropped with counts, bold + italic runs, ul/ol, entities `a & b < c ©` with `\251`, pre with two leading spaces + Courier, image skipped, empty → "Nothing to convert", unclosed `<p>`.
- Node extra: PDF xref offsets point to every object, /Length matches every stream, A4/Letter MediaBox, table flattening, links `text (url)` only for http/https/mailto, blockquote rule, hr line, whitespace collapse, WinAnsi punctuation (é, —, “ ”, •, €), lone surrogate → U+FFFD, `( ) \` escapes, 200,001 chars rejected, 400-page cap with cut warning, 250-deep nesting keeps text.
- pypdf 7.2.0 opened the output PDFs: 1-page and 3-page letter/A4 files, extracted text matches the blocks (bullets, numbers, ©, pre indentation, table cells, link URL).
- Playwright headless on `file://`: default preview, 12 controls checks, download `page.pdf` starts `%PDF-1.4` and ends `%%EOF`, file open, bad file type message, Clear/Escape, theme flip, copy summary, empty and too-long messages, injected `<script>`/`onerror`/`<svg onload>` never run, 0 network requests, 0 console/page errors, no sideways scroll at 320 and 768 px. (Smoke test script kept in the temp folder, not in the repo.)

## Notes for review
- No third-party library; no DOMParser, no innerHTML, no storage, no network, no worker/wasm. Zone 4 builds the preview only with createElement/textContent.
- `[IMPROVE]` possible later: nested lists render as a separate indented list block after the parent list (order can differ for a nested list between two siblings); 
- Not run here: the repo gate (build_and_stamp + Playwright suite), contrast scan, full browser matrix (the router runs the gate after Step 1).
