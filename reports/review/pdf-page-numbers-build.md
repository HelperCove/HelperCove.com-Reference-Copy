# pdf-page-numbers — Step 1 build report (Freebuff, 2026-12-31)

- File: `src/pdf-page-numbers.html` — 587,853 bytes raw / 225,526 bytes gzip; 1,176 lines.
- Zones: 4 present (Y). Inlined vendor: pdf-lib 1.17.1 (MIT), 525,099 bytes, own `<script>` above the tool script; unmodified except the source-map comment line.
- Named functions: 39 (plus small anonymous listeners). JSDoc blocks: 43. `[SEC:]` anchors: 23.
- Spec: `C:\WEBSITES\_team\specs\build\pdf-page-numbers.md` (Class A / effort S). P0 CSP (`connect-src 'none'`); no AI, no storage, no network, no worker/wasm; works from `file://`.
- Design B "Signs": `body class="tool hue-text"`, category band link `pdf-tools.html` ("PDF and documents"), workspace two-column stage, `.keep` (Download this tool + Inspect Annotated Source), prose with 3 FAQ `<details>`, footer with ledger link + 2 closed `<details>`, light/dark theme toggle.

## Tag table (line numbers in the final file)

| Tag | Line | Note |
| --- | ---: | --- |
| `[LIMIT]` | 276 | start number 1–99999, font size 6–72 pt, margin 8–120 pt |
| `[LIMIT]` | 287 | PDF header must sit in the first 1024 bytes (`HEADER_SCAN_BYTES`) |
| `[LIMIT]`/`[PERF]` | 625 | preview canvas pixel width cap 360 (`PREVIEW_MAX_PX`) |
| `[DECISION]` | 289 | margin and font size use PDF points (1 pt = 1/72 in) as typed |
| `[DECISION]` | 537 | top baseline sits one font size below the margin line |
| `[DECISION]` | 740 | preview is a plain canvas with grey placeholder bars (no PDF renderer) |
| `[ASSUME]` | 472 | `estimateTextWidth` (0.55 em/char) only when no measure is passed (pure tests) |
| `[ASSUME]` | 509 | text drawn at angle = page rotation reads upright on screen (`/Rotate` is clockwise) |
| `[SECURITY]` | 292 | `MSG`: every runtime message in one frozen object |
| `[SECURITY]` | 427 | `validatePdfBytes`: checks bytes only (header, empty), never evaluates them |
| `[SECURITY]` | 547 | `stampPdf`: parses a copy with pdf-lib (`ignoreEncryption:false`, `updateMetadata:false`) |
| `[SECURITY]` | 733 | `drawPreview`: `fillText` of the computed label only; no HTML |
| `[SECURITY]` | 827 | `handleFile`: local `File.arrayBuffer`, parses a copy, nothing leaves the device |
| `[SECURITY]` | 891 | `downloadNumbered`: fixed-name download from stamped bytes |
| `[TODO-REVIEW]` | — | none |

Anchors: constants 275, messages 291, pure-options 318, labels 373, validate-pdf 426, layout 465, stamp-pdf 546, controller 612, state 622, messages-status 628, read-options 642, controls 672, measure-font 699, render-preview 732, render-caption 768, render-queue 791, file-load 826, download 890, events-input 953, events-options 1032, init 1086, theme 1112, web-only 1161.

## What was built vs the spec

- Options with defaults: Format (`page-x-of-y`, `x-of-y`, `page-x`), Position (6 ids, `bottom-center` default), Start number 1–99999, Font size 6–72 pt, Margin 8–120 pt, Skip first page off. Reset options; Choose another PDF.
- Preview: white canvas page with placeholder bars and the stamp drawn at the computed spot; Previous/Next page buttons; aria-live caption with page number, exact label, position, font size and margin (notes a scaled font).
- File info: name, page count, previewed page size (displayed orientation). Download: `{base}-numbered.pdf`, always from the original bytes; status line with name, pages and KB; option fieldset locked while stamping.
- Pure helpers (Zone 3): `normalizeOptions`, `normalizeRotation`, `formatLabel`, `stampedPageCount`, `pageLabel`, `validatePdfBytes`, `outputFilename`, `computeLayout`, `displayToPage`, `estimateTextWidth`, `stampPdf`, `fillTemplate`. Tested in Node (vm, outside the repo).
- Errors (inline, no dialogs): not a PDF, empty file, encrypted ("password-protected… not supported"), damaged, 0 pages, skip-only 1-page PDF (download disabled with note), stamping failure keeps the loaded file.

## Test cases (spec table 1–10)

1–3. 3-page PDF with defaults / `X / Y` / `Page X` → labels exact, bottom center, 11 pt, 24 pt. PASS (Node + headless browser download).
4. Skip first + start 5 → page 1 unstamped, `Page 5 of 6`, `Page 6 of 6`. PASS.
5. 1-page PDF + skip → 0 stamped pages, download disabled with note. PASS.
6. Font 0/100 → 6/72 pt; margin 0/500 → 8/120 pt (also start 0/100000 → 1/99999). PASS.
7. Small page, 72 pt, text wider than `width − 2×margin` → font scaled down, stamp stays inside margins. PASS (layout numbers).
8. 6-page PDF, rotations 0/90/180/270 and sizes 300×400 / 595×842 → each page stamped with its own size/rotation; rotation stored per page. PASS (pdf-lib load of output + layout points inside the page).
9. Download twice from the same 3-page PDF → identical bytes, one label per page, source bytes and metadata (title/author/subject) unchanged. PASS.
10. `.txt` file, empty `.pdf`, damaged PDF, encrypted PDF → inline error naming the problem; landing stays usable; old file kept. PASS (encrypted via stub error; no encrypted sample was created).

## Self-check done (outside the repo, temp folder)

- Node vm test of Zone 3 with real pdf-lib 1.17.1: 31 checks, all pass.
- Playwright headless (Chromium, `file://`): 39 checks, all pass — load via input and via drag-drop, captions, formats, skip/start, pager, two downloads, clamps, error files, 1-page skip, reset, theme toggle, Enter on drop zone opens file picker, no sideways scroll at 320/768/1280 px, 0 console/page errors, 0 network requests.
- Repo checks: `scripts/test_T42_accessibility.py` 0 failing, `scripts/test_T53_escape_guard.py` 0 failing. `scripts/check_site_quality.py` only reports this new page (and other batch-32 pages) because `reports/<slug>.json` and `manifests/tools.json` entries are added later in the pipeline, not in Step 1.

## Decisions / notes

- `[DECISION]` preview uses canvas text at the computed Helvetica width (a font object is created in memory for measurement only); placeholder bars stand in for page content.
- `[DECISION]` cleared number fields fall back to the default on change; out-of-range numbers clamp on change (preview uses the clamped value live).
- `[IMPROVE]` a real page thumbnail of the PDF would need a PDF renderer (PDF.js); the spec allows only pdf-lib, so the preview stays a layout preview.
