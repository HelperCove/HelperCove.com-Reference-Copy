# barcode-generator — Step 1 build report (Freebuff, 2026-12-26)

File: `src/barcode-generator.html` — 2,069 lines, 100,024 B raw / 29,568 B gzip.
Tool: Barcode Generator (live `/file-and-text/barcode-generator/`, rank 53). Plain P0, no AI, no storage, no network.
Zones: Zone 1 Y · Zone 2 CSS Y · Zone 2 Markup Y · Zone 3 Y · Zone 4 Y. Named functions: 81 (each has a JSDoc header). `[SEC:]` anchors: 47, all unique.

## Risk and review tags (line numbers)
| Tag | Lines | What |
| :-- | :-- | :-- |
| `[LIMIT]` | 331 | named limits and message constants in Zone 3 head (`MSG`, caps) |
| `[LIMIT]` | 1145 | batch row cap / input length guard in the batch checker |
| `[SECURITY]` | 578 | input normalize/validate before any encode (digits/characters by format) |
| `[SECURITY]` | 939 | check-digit and encoder input handling |
| `[SECURITY]` | 980 | symbol/geometry building from valid characters only |
| `[SECURITY]` | 1017 | SVG text/attribute output (fixed markup, numeric attributes only) |
| `[SECURITY]` | 1341 | PNG export from own canvas (no user markup) |
| `[SECURITY]` | 1515 | batch import/parse and CSV/ZIP name handling |
| `[PERF]` | 889 | preview rebuild is one SVG string per change; batch capped |
| `[DECISION]` | 332 | no storage, no network, fixed export names |
| `[DECISION]` | 1978 | on `file://` links that do not exist are hidden / lose `href` |
| `[ASSUME]` | 1712 | label-sheet print layout assumes browser print dialog and CSS `@media print` |
| `[TODO-REVIEW]` | none | — |

## Features kept from the live tool (`v1-site\BarcodeGenerator`)
- EAN-13, EAN-8, UPC-A, Code 128 (auto code set B/C), Code 39, ITF-14; check digits added or verified; "auto check digit" switch; input validation messages per format.
- Live SVG preview; SVG and PNG download at 1x/2x/3x; bar width, bar height, quiet-zone margin, text size and "show text" options; format guide.
- Batch mode: textarea of codes, check table with per-row errors, CSV download, ZIP download (SVG or PNG files + CSV) with an own stored ZIP writer (CRC-32, no library).
- Printable label sheet (US Letter / A4, columns, margin, print CSS with dynamic print title); Reset to defaults.

## Added for v2
- 4-zone annotated source; exact P0 CSP; Design B "Signs" shell with `hue-text`; light/dark theme toggle (memory only); Escape reset; `[data-web-only]` hidden and brand/category links lose `href` on `file://`.
- Fixed download file names for SVG/PNG/CSV/ZIP; copy summary text.

## Dropped or changed vs live
- Dropped: ads and ad slots, tracking, service workers/offline manifest, shared site header/footer, JSON-LD/FAQ schema, related links, `window.*` globals.
- No storage (live saved settings are not kept) — stated in the page copy.

## Self-check (temp copy in `hc-scratch/sbx-barcode-generator`, repo file byte-identical)
- Static: exact P0 CSP equal to template; one inline script; no remote script/style/image; no `innerHTML`/`eval`/`new Function`/`document.write`/`localStorage`/storage/fetch/XHR/worker; 47 unique `[SEC:]` anchors; 81 functions with JSDoc; `node --check` pass on the extracted script.
- Node engine parity vs live `assets/core.js` (`hc-scratch/sbx-barcode-generator/parity.js`, Zone 3 loaded in a VM): 5,896 checks, 0 differences. Covers check digits (fixed + 150 random each for EAN-13/EAN-8/UPC-A, fixed ITF-14), `validate`/`encode`/`toSvg` on 240 format/value cases x 5 option sets (17 formats x values incl. empty, invalid, too long, random), `filenameFor`, `parseBatch`, `batchCsv`, `csvCell`, `crc32`, `buildZip` (byte-equal), `sheetLayout`. The only intentional change: the live `sheetLayout` returns an unused `first: 1` key; the page does not return it.
- Headless Chromium from `file://` with network off (`hc-scratch/sbx-barcode-generator/check.js`): 31/31 checks pass. Default EAN-13 draws; invalid input shows a message; all 6 formats draw SVG rects; SVG and PNG downloads (fixed names, PNG signature); batch check (4 rows, error row), CSV download with content, ZIP download with PK signature; sheet info; theme toggle; no sideways scroll at 320/768/1280; Reset; XSS payload in Code 128 stays text and does not run; 0 requests, 0 page errors, 0 console errors, 0 CSP violations.
- Not run: the repo gate (`build_and_stamp` + Playwright specs; the router runs it after this hand-off), real OS file picker, a real browser print dialog, real screen readers.
