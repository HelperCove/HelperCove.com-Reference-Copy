# pdf-to-excel — Step 3 lead review (BLIND_AUDIT), Claude Sonnet, 2026-12-28

Scope: tag-table [SEC:] anchors, file-load, extract, export-matrix, xlsx-write, csv-guard, render-preview, Zone 2 markup, CSP. Written before reading the security report.

| ID | Sev | Block / line | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| L3-1 | Low | build report tag table | Line numbers are off by about 105 (e.g. `[SEC:constants]` listed at 491, real line 386; `[SEC:file-load]` 1648 vs 1543). Anchor count (35) and names are right. | Report is not editable by this step; noted here and in fixes.md. | Accepted |
| L3-2 | Med | [SEC:file-load] 1555 | Loading a second PDF while a scan runs only sets `cancelRequested`. `state.scanning` stays true, so the closing `extractRange("")` returns at once and the new file shows no tables. The old loop then hits the destroyed doc and shows "page read" error over the new file. | Bump `extractionSeq`, clear `scanning` and `cancelRequested` in `loadFile` so the old run exits silently and the new run starts. | Open |
| L3-3 | Low | [SEC:render-preview] 1283 | Up to 2,000 rows x 200 cols = 400,000 inputs can freeze the tab. Same limits as the live copy. | Keep limits (must not change). | Accepted |
| L3-4 | Low | [SEC:csv-guard] 983 | Cells starting with tab or CR are not guarded. | Rare in PDF text; guard text states the exact rule list. | Accepted |

Checked and fine: CSP equals P2 exactly; no innerHTML/outerHTML/document.write/eval/new Function/storage/fetch in own code; `data-web-only` on nav and `.keep`, hidden by the web-only block (line 1924); `strictNumber` blocks formulas and leading zeros; XLSX strings stay text via `aoa_to_sheet`; sheet names sanitised and unique; JSDoc present on the functions read; keep block has Download and Inspect links.
Not checked (not run in this step): browser render, contrast, 320/768/1280 px, saved-copy run.
