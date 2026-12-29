# merge-pdf build report (demand rank 5, live path /file-and-text/pdf-splitter-merger-stamper/)

- Source: `src/merge-pdf.html` 124,874 B raw / 32,300 B gzip, 1,972 lines. Inlined at build time: `src/_shared/pdf-core.js` (HCPdf).
- Zones: Zone 1 Y, Zone 2 Y, Zone 3 Y, Zone 4 Y (markers exact). CSP profile P0 (meta unchanged). Model(s): none.
- Functions: 78 named functions; every named function has a JSDoc header; 28 `[SEC:]` anchors (unique). MSG object: 5 fixed error sentences.
- Base: old top-10 pilot (`helpercove-v2-blueprint` branch v2-top10). Behaviour not changed. Restyled to design B "Signs": shared CSS from `todo/signs-1.md`, `body class="tool hue-pdf"`, header/band/controls/keep/prose/footer, shared vars only, light/dark, 320 px.

## Tags (line numbers)
| Tag | Lines |
|---|---|
| `[SECURITY]` | 657 (stamp text encoded to WinAnsi), 997 (readFileBytes checks name/type), 1371 (range text parsed, not evaluated), 1679 (stamp text never raw) |
| `[LIMIT]` | 848, 850, 852, 854, 856, 858 (200 pages scan, 150 MB file, 500 MB batch, 500 MB output, 200 MB ZIP, 256 MB writer scratch), 995 (150 MB), 1432 (200 MB ZIP) |
| `[PERF]` | 457 (page card scan cap), 1141 (merge copy budget), 1399 (split pages), 1432 (STORE zip), 1593 (reorder copy), 1679 (stamp streams) |
| `[DECISION]` | 458 (page cards replace picture thumbnails: no pdf.js, page stays P0) |
| `[ASSUME]` | 656 (first text line only; scanned pages show an empty line), 714 (Helvetica-Bold widths exact for ASCII, 0.611 em for other WinAnsi glyphs) |
| `[TODO-REVIEW]` | none |

## Features vs live tool (from pilot report `reports/merge-pdf-build.md` / `top10-summary.md`)
- One feature lost: picture thumbnails replaced by page cards (number, size, rotation, first text line). Documented on the page.
- Kept: merge, split/extract (one PDF or per-page ZIP), reorder/rotate/remove, text stamp/watermark, password-PDF refusal, 150 MB per file, cancel, progress, no watermark added by the tool.

## Self-check
- CSP meta exact P0; zero network: smoke run recorded 0 requests beyond the page.
- No `innerHTML`, no `eval`, no storage; text written with `textContent`.
- Chromium smoke test on a temp build (include inlined, outside the repo): page renders, no page errors, theme toggle works, tabs switch, 320 px scrollWidth = 320, file:// hides the keep box and drops the brand link, 2-page test PDFs merge to `merged-2-files.pdf` (742 B, `%PDF-1.7`). Split/reorder/stamp click paths not re-run in this pass.
- Big 5 inputs: not re-run here (pilot QA covered them); the parse/limit code is unchanged.
- `node --check` on the extracted script: pass.
- Not run: `scripts/build_and_stamp.py` and the Playwright suite (parent agent runs them; shared outputs).

## Notes
- `[DECISION]` design B applied directly, so `todo/signs-1.md` does not need to restyle this page.
- `[IMPROVE]` split grid is empty when switching from merge mode with files loaded; the user must pick the PDF again in split mode (pilot behaviour, unchanged).
