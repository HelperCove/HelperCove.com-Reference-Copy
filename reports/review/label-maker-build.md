# Build report — label-maker (batch-38, Step 1)

- Builder: Freebuff subagent (Step 1 BUILDER / SELF_SMOKE), 2027-01-01.
- File: `src/label-maker.html`, 2,046 lines.
- Size: 630,364 B raw / 236,657 B gzip. Includes inlined pdf-lib 1.17.1 (MIT, 524,993 B of the raw size) in its own `<script>` with the licence comment; own code is about 79 KB.
- Zones: Zone 1 Y, Zone 2 Y (CSS + Markup), Zone 3 Y, Zone 4 Y.
- Functions: 66 own function declarations (JSDoc on each); 29 unique `[SEC:]` anchors; one `MSG` object.
- CSP: exact P0 meta from `template-master.html` (`connect-src 'none'`); no network, no storage, no worker/wasm; works from `file://`.
- Spec: address 50.8 × 101.6, return 25.4 × 66.675, shipping 101.6 × 152.4, round 50.8 × 50.8, badge 76.2 × 101.6, folder 50.8 × 88.9; Letter 215.9 × 279.4, A4 210 × 297.

## Tag table
| Tag | Lines |
|---|---|
| [SECURITY] | 621 (CSV parse state machine), 1078 (SVG text/logo escaping) |
| [LIMIT] | 622 (CSV 200k chars / 200 rows), 889 (0.55 shrink floor), 1023 (project CSV 200k), 1164 (PDF logo bytes), 1499 (logo 1.5 MB) |
| [DECISION] | 1163 (round labels: square text layout in PDF; clip in preview/print per spec) |
| [ASSUME] | 890 (baseline 0.8 em below line top) |
| [TODO-REVIEW] | none |

## SEC anchors (line numbers)
constants:311, messages:343, sheets:392, settings:486, csv-clean:557, csv-parse:593, text-metrics:697, geometry:770, paging:812, layout-label:850, layout-page:912, project:988, svg-render:1045, pdf-export:1116, state:1218, controls:1269, label-editor:1334, preview-render:1360, csv-ui:1398, logo:1457, actions-export:1548, actions-print:1598, actions-project:1661, events-form:1708, events-csv:1800, events-buttons:1852, init:1964, theme:1979, web-only:2028.

## Built vs the spec
- All four input groups, outputs, presets and defaults are built: sheet, label size (editable W/H), rows/cols, margins, gaps, Fit rows & columns, start position, lines per label (1–4), 200-label grid with Add label and Clear all labels, sample data, CSV paste/file with headers, per-row errors and column-to-line mapping, Clear CSV mapping, font size, bold, alignment, colour, logo (PNG/JPEG/WebP up to 1.5 MB, 400 px JPEG on white), remove logo, X/Y nudge, Download print PDF, Print, Save/Load project JSON, Reset.
- PDF: each sheet page at exact paper points; Helvetica / Helvetica-Bold; real text at mm × 72 ÷ 25.4 with the y flipped from the sheet top; centre/right anchors adjusted by measured font width; logo embedded (JPEG/PNG); non-font characters become `?` and are counted in the status line. No outlines, watermark or HelperCove text.
- Print: dynamic `@page` size, print-only sheets built as 150 DPI canvases of the clean SVG (no outlines), site chrome hidden, white background in both themes.
- Preview: SVG built by the engine with escaped text, parsed with `DOMParser` as `image/svg+xml`; dashed cell outlines, ellipses for round labels, filled cells only, logo box at the top of each label; Previous/Next page and page info.
- Pure functions named in the spec are all present and DOM-free: `getSheet`, `getPreset`, `autoGrid`, `normalizeSettings`, `geometry`, `pageCount`, `pageInfo`, `cleanLine`, `normalizeLabels`, `parseCSV`, `csvToLabels`, `textWidth`, `fitLineToWidth`, `layoutLabel`, `layoutPage`, `labelsWarnings`, `pdfSafe`, `buildSheetSVG`, `serializeProject`, `parseProject`; plus `buildPdf` (async, pdf-lib).

## Self-check done (temp scripts outside the repo)
- Node test of the pure engine: spec test cases 1–11 all pass (grid 3 × 2, neededW 178.4 / neededH 226.2, 4 cols message with 232.2 / 215.9, round grid 3 × 5 on A4 with pad 8.128 and shape circle, startAt 4 page split, 13 labels on capacity 6 = 3 pages, CSV comma/semicolon/unclosed/empty/header-only/no-header, shrink plus ellipsis warnings, `pdfSafe`, project errors and round-trip, SVG escaping, `csvToLabels`, `labelsWarnings`).
- Playwright (Chromium, `file://`): 0 console/page errors, 0 network requests; default preview 12 text lines, 4 labels, page info; 4 columns blocks PDF/print with the exact message; Fit restores 3 × 2; startAt 4 gives 2 pages; editing a label updates the preview; CSV parse/apply and bad-CSV message; round preset; reset; PDF download starts with `%PDF-` (1 page, 1,279 B) and with a logo (2,369 B); print builds 1 canvas at 1,275 px wide (150 DPI for Letter) and sets `@page { size: 215.9mm 279.4mm; margin: 0; }`; project save/load round trip and invalid project message; logo add/size limit; 200-label cap disables Add label; theme toggle; 320 px has no sideways scroll.
- `node --check` on the page script: OK. No forbidden tokens in own code (no innerHTML/outerHTML/document.write/eval/new Function/localStorage/sessionStorage/fetch/XHR/WebSocket/sendBeacon).

## [DECISION] / [IMPROVE] notes
- [DECISION] CSV input is cut at 200,000 characters before parsing (named limit `MAX_CSV_CHARS`) to bound parse cost; the spec gives no CSV size limit. Listed as [LIMIT].
- [DECISION] Round labels keep the square text layout in the PDF (embed status line says nothing about a PDF clip); the preview SVG and the print canvas use an elliptical clip as the spec states.
- [DECISION] Changing the paper or the preset re-fits rows and columns automatically; manual edits still work and Fit rows & columns is always available.
- [ASSUME] Baseline sits 0.8 em below the line top (Helvetica ascender ≈ 0.72 em).
- [IMPROVE] A per-label Remove button could sit next to Add label; not in the spec, so not added.
- No `[TODO-REVIEW]` left open.
