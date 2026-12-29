# Resume & Cover Letter Builder — build report (Step 1)
Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE) — Step 1 subagent, 2026-12-27, batch-23, page `src/resume-builder.html` (P0, lib-inline, hue-text).

## Size and shape
- Source: 1,760,717 bytes raw / 491,675 bytes gzip, 32,874 lines; main script (Zone 3+4 + theme) ends at line 1970.
- Dist-like copy (minified with `scripts/build_and_stamp.py` `minify_html` + stamp, temp only): 1,151,179 bytes raw / 359,956 bytes gzip (under 10 MB raw / 3 MB gzip).
- Inlined libraries, after the main `</script>` (lines 1971-32874), each with an MIT banner comment: pdf-lib 1.17.1 (525,099 B), docx 9.17.0 (1,096,316 B), fflate 0.8.2 (32,665 B). No `</script>` inside them; `grep` finds no `eval(`, `new Function`, `innerHTML`, storage, `fetch(` or `XMLHttpRequest` in them.
- Zones: Zone 1 receipt (L1), Zone 2 CSS + markup (L25-349), Zone 3 Pure Logic Engine (L353-1207), Zone 4 DOM Controller (L1209-1970); all four START/END markers present.
- Functions: 63 in the main script, every one has a 5-line-max JSDoc header (script check: 0 missing). Anchors: 37 unique `// [SEC:name]` lines.

## Anchor table (line: anchor)
L354 messages · L395 constants · L425 text-clean · L449 number-parse · L460 project-model · L529 project-validate · L583 filename · L631 blocks · L742 plain-text · L780 wrap-estimate · L839 pdf-safe · L864 pdf-export · L1110 docx-export · L1185 zip-export · L1211 dom-refs · L1237 status-ui · L1248 events-fields · L1265 events-style · L1286 entry-helpers · L1381 render-lists · L1470 events-add · L1490 form-sync · L1524 preview-render · L1600 refresh · L1609 events-tabs · L1646 preview-toggle · L1663 events-keys · L1677 events-starter · L1697 events-sample-reset · L1736 import-json · L1764 download-helper · L1793 export-queue · L1862 events-zip · L1884 test-hook · L1893 boot · L1907 theme · L1956 web-only

## Risk tag table
| Tag | Line | Note |
|---|---|---|
| LIMIT | L396 | Hard caps: 30 jobs, 20 schools, 30 projects, 2000-char fields, 6000-char bullets, 3000 skills/detail, 10000 cover body, 2 MB JSON, 40-char filename part, 9-12 pt, 0.4-1 in |
| SECURITY | L426 | `cleanText`: regex removes control chars, length capped |
| SECURITY | L530 | `validateProject`: untrusted JSON, known keys only, arrays rejected (DECISION L540) |
| SECURITY | L840 | `pdfSafe`: maps text to WinAnsi-safe characters before PDF |
| PERF | L889 | `wrapPdf`: binary-search hard split of a 6000-char word |
| ASSUME | L1169 | docx `Packer.toBlob` exists in the browser UMD build (checked in Chromium) |
| SECURITY | L1382 | Dynamic cards: user text to DOM through `textContent` in `el()` only |
| SECURITY | L1525 | Preview rows: `textContent` only; sheet uses fixed paper colours (DECISION L1526) |
| DECISION | L1664 | Escape closes the preview panel only; never clears form data |
| SECURITY | L1737 | Import: 2 MB cap before read, `JSON.parse` in try/catch, `validateProject` |
| SECURITY | L1765 | Download: Blob object URL, link removed at once, URL revoked after 1500 ms |
| LIMIT | L1794 | One export at a time (`state.exporting`), busy button restored in `finally` |

## Features vs live (v1-site\ResumeBuilder)
- Kept: all ids and `data-export` hooks (`rbTabResume/Cover`, `rbFormResume/Cover`, `rbSample`, `rbReset`, `rbImport`, `rbExportJson`, `rbZip`, `rbTemplate/Font/FontSize/Margin/Accent/Paper`, contact/summary/skills/cover ids, `rbAddExperience/Education/Project`, `rbStarterLetter`, `rbStatus`, `rbPages`, `rbPreview`, `rbSheet`, `rbPreviewToggle`, `rbPrintPage`); 4 templates; sans/serif; 9-12 pt; 0.4-1 in margin; accent colour; Letter/A4; resume + cover tabs with arrow keys; 4 sample jobs/schools/project; starter letter; 2-step reset (4 s); JSON export/import; TXT/DOCX/PDF download; print; 6-file ZIP; length estimate and 2-page warning; `window.ResumeBuilderApp` hook.
- Changed: no auto-save, no `localStorage`, no restore on load (memory only, as the brief says); visible text "Fields stay in memory only"; Import JSON is a real button (`#rbImportBtn`) that opens the hidden picker (keyboard reachable); design B shell (band, workspace card, .keep, prose, ledger footer, theme button, skip link); fields re-render on add/move/remove; `wrapText` rewritten without an inner function; `wrapPdf` uses binary search for hard splits; `validateProject` rejects arrays; Escape closes the preview panel on small screens.
- Dropped: ad slots, AdSense scripts, site header/footer, service worker/offline manifest, old JSON-LD/FAQ markup, `#rbSaveState` auto-save text (kept as a note element).

## Self-check (run on a temp copy; nothing in the repo built)
- Static: exact P0 CSP equals `src/template-master.html`; no `wasm-unsafe-eval`, no storage tokens, no `fetch(`/XHR, no `eval`/`new Function`, `textContent` only; 2 closed `<details>`; one `<h1>`; 37 unique anchors; 63/63 functions have a JSDoc header.
- Playwright Chromium on `file://` (src and the minified dist-like copy): 49/49 checks pass on both. Covers: libs load; boot; empty resume PDF/DOCX; Load sample preview + fields; no sideways scroll at 320/768/1280 with preview closed and open; preview toggle; Escape closes preview; TXT content; PDF bytes; DOCX XML text (unzipped); ZIP has 6 files; cover tab, cover preview, starter letter, cover PDF; arrow-key tabs; JSON import caps style (fontSize 99 -> 12, margin -3 -> 0.4, accent "red" -> default), drops extra keys, no HTML injection (`<b>`, `onerror` text shown literally, no script run); bad JSON and array JSON messages; odd-shape file falls back to defaults; JSON export; 400-word summary, 3000-char skills, 600-char unbroken word + emoji + `<script>` text -> PDF loads (2 pages); 30-job limit message; reset two-step clears; print handler called once; 0 page/console errors, 0 outside requests, 0 dialogs.
- Not run: `scripts/build_and_stamp.py` and the Playwright gate spec (router runs the gate after Step 1); screenshots; Firefox/Safari; pdf text extraction of the generated PDFs (loaded with pdf-lib only); WCAG contrast measurement.
