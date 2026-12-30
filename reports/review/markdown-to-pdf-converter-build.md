# markdown-to-pdf-converter — Step 1 build report (Freebuff, 2026-12-30)

- File: `src/markdown-to-pdf-converter.html` — 1,417 lines, 72,742 B raw / 21,402 B gzip.
- Zones: Zone 1 receipt; Zone 2 CSS (29–135) and markup (139–240); Zone 3 pure logic (244–995); Zone 4 controller (1003–1414). All four zone markers present.
- Functions: 70 named function declarations, each with a JSDoc header; plus 2 init IIFEs (theme, web-only) and small inline callbacks.
- Anchors: 23 unique `[SEC:]` anchors (line map below).
- CSP: exact P0 meta from `src/template-master.html` (`connect-src 'none'`). P0, no AI, no storage, no network, no worker/wasm. Body class `tool hue-text`; Design B shell: band, workspace card, preview card, `.keep`, prose, footer with ledger link and 2 closed `<details>`; 3 closed FAQ `<details>` in prose (5 `<details>` in total, all closed).

## Read scope: anchors and line numbers

| Line | Anchor | Line | Anchor |
|---:|---|---:|---|
| 244 | `[SEC:constants]` | 996 | `[SEC:state]` |
| 263 | `[SEC:messages]` | 1001 | `[SEC:helpers]` |
| 281 | `[SEC:text-format]` | 1056 | `[SEC:render-preview]` |
| 296 | `[SEC:widths]` | 1122 | `[SEC:render-output]` |
| 302 | `[SEC:winansi]` | 1175 | `[SEC:events-files]` |
| 319 | `[SEC:measure]` | 1222 | `[SEC:download]` |
| 367 | `[SEC:sanitize]` | 1245 | `[SEC:copy]` |
| 401 | `[SEC:parse-inline]` | 1288 | `[SEC:events-actions]` |
| 500 | `[SEC:parse-blocks]` | 1351 | `[SEC:theme]` |
| 626 | `[SEC:wrap]` | 1400 | `[SEC:web-only]` |
| 705 | `[SEC:layout-pages]` | | |
| 884 | `[SEC:pdf-writer]` | | |
| 940 | `[SEC:convert]` | | |

## Risk tags

| Tag | Line(s) | Note |
|---|---|---|
| `[SECURITY]` | 320, 368, 402, 501, 1057, 1176, 1223 | PDF string escaping; surrogate/newline normalization; inline and block parsing; DOM preview built with createElement + textContent; FileReader file load; Blob URL download with revoke. |
| `[LIMIT]` | 245, 247, 248 | 200,000 characters (error, no PDF); 400 pages (truncate with warning). |
| `[PERF]` | 246 | parsing, layout and PDF writing each walk the input once. |
| `[DECISION]` | 245, 253, 254, 256, 257, 259 | H2 spacing 8/6, H3 spacing 6/4, list marker gap 6, quote rule offset 6 / text pad 8, block gap 6 pt: the spec gives sizes and line heights but no spacing. |
| `[ASSUME]` | 297 | AFM widths for ASCII 32–126 (Helvetica, Helvetica-Bold); Courier fixed at 600. |
| `[TODO-REVIEW]` | none | |

## Built vs spec

- Inputs and defaults: default sample text in the textarea; `.md`/`.markdown`/`.txt` file picker and page drop (UTF-8); Letter default / A4; 54 pt margins; 11 pt body; Convert (150 ms live debounce), Download PDF (`markdown.pdf`), Clear, Copy summary.
- Markdown subset v1: `#`–`###`, paragraphs (soft newline = space, two trailing spaces = hard break), `**bold**`, `*italic*`, `` `code` ``, `-`/`*` and `1.` lists, fences (``` or ~~~, info ignored), `>` quotes, `---` hr, links as `text (url)`. Tables, images, raw HTML stay literal and set the note "tables and images are not supported". `####` and `---` under text follow the spec edge rules.
- PDF: own writer, `%PDF-1.4`, F1 Helvetica, F2 Helvetica-Bold, F3 Courier, WinAnsiEncoding, uncompressed streams, xref offsets from ASCII byte positions, trailer, startxref, `%%EOF`. ASCII only; `(`, `)`, `\` escaped; WinAnsi extras as 3-digit octal (bullet `\225`); other code points become `?`. Page break when the next baseline passes `pageHeight − 54`; 400-page cap with warning.
- Preview: DOM from parsed blocks with textContent only. Stats: words, blocks, pages, PDF bytes.
- Test cases run in Node on the extracted Zone 3 (all pass): 1 `# Hello` → h1, `/F2`, `(Hello) Tj`; 2 h2/h3; 3 paragraph; 4 bold/italic runs (F2 and F1); 5 ul 2 items; 6 ol markers `1.` `2.`; 7 fence → `/F3`, text exact; 8 soft and hard breaks; 9 `a (b) \ c` → `(a \(b\) \\ c) Tj`; 10 empty → Nothing to convert, 200,001 chars → error, 20,000 short paragraphs → 400 pages + truncated; plus xref/startxref offsets, A4 and Letter MediaBox, WinAnsi octals, surrogate fix, default sample stats (2 blocks, 1 page, 11 words, 1,166 bytes).
- Browser smoke (headless Chromium, `file://` temp copy): default preview H1 + 2 list items + bold; Convert → "Done — converted on your device."; Download → `markdown.pdf` (1,166 B, `%PDF-1.4`, ASCII); empty → "Nothing to convert", button disabled; 200,001 chars → error message; A4 switch (1,332 B); file picker → "Done — converted sample.md on your device."; Copy summary → "Summary copied." (textarea fallback on file://); theme toggle; Escape clears; 320 px no horizontal overflow; 0 page errors, 0 console errors, 0 external requests.
- [DECISION] notes: inline code draws in Courier at the block font size; link URL suffix is plain (not bold/italic); preview shows bold+italic as bold; italic uses F1 because base-14 Helvetica is the only italic-capable font the spec names.
- [IMPROVE]: none blocking. Full gate, contrast audit and 768 px visual review are left to the router and reviewers.
