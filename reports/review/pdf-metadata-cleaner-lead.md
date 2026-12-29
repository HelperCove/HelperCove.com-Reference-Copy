# pdf-metadata-cleaner — Step 3 lead report (REVIEWER / BLIND_AUDIT, Claude Sonnet, 2026-12-26)

Read: build report, `[SEC:file-load]`, `[SEC:validate-file]`, `[SEC:pdf-reader]` inflate/predictor (1108-1153), `[SEC:pdf-xref]` hybrid (1284-1293), `[SEC:pdf-writer]` (1784-1902). Not read in full: tokenizer, render blocks, theme CSS (static only; no runtime run).
Tag table check: lists 30 of 30 anchors only partly (tags cover few anchors; line ranges are single lines, not blocks). Table is incomplete as a read scope; treated as map only.

| ID | Sev | Where | Problem | Fix | Status |
| :-- | :-: | :-- | :-- | :-- | :-: |
| L3-1 | Med | [SEC:pdf-reader] 1116 `inflateBytes` | Output of DecompressionStream is read whole with no size cap; a small deflate bomb allocates GBs. | Read the stream in chunks and stop with ok:false past `LIMITS.inflateBytes`. | Open |
| L3-2 | Med | [SEC:pdf-xref] 1291 | `/XRefStm` calls `readXrefSection` recursively; result and section count ignored. A hybrid trailer pointing at itself recurses until stack overflow, bypassing `LIMITS.xrefSections`. | Pass a depth/visited guard; skip offsets already seen. | Open |
| L3-3 | Med | [SEC:pdf-writer] 1856-1893 | Output xref size comes from the highest object number; a sparse number such as 2000000000 builds a multi-GB xref string. | Cap object numbers (`LIMITS.maxObjNum`) when collecting; skip larger. | Open |
| L3-4 | Low | build report tag table | Tag table lists lines, not blocks, and misses most anchors. | Report only (build report is not editable here). | Open |

Not checked: Design B visuals, contrast, 320/768/1280 scroll, file:// run (needs a browser; builder reported PASS, Step 5 QA to verify). No numeric inputs or formulas on this page.
