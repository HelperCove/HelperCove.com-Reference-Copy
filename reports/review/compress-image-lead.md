# compress-image lead review (Step 3, blind, 2026-12-26)
Scope: static read of limits, type gate, add-files, drop-read, convert-row, run-queue, preview-make, download-row/zip. No browser run, no build.

## Findings
| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:drop-read] L1435-1467, call site L1724 | Folder drop caps depth (8) and 400 children per folder, but nothing caps the whole scan: a tree of 400 folders x 400 children x 8 levels reads far more than 600 entries and fills `out` with File objects before addFiles' 300-file cap applies. Tab can stall. | Shared per-drop entry budget (DROP_MAX_TOTAL = 2000): stop reading once reached | Open |
| L3-2 | Med | [SEC:run-queue] onDone L1274-1292 | Inputs are capped at 256 MB per batch, but every output blob stays in memory (and in the ZIP). PNG/AVIF/quality-100 output can be many times the input, so memory is unbounded in practice. | Track retained output bytes in the run; when the total passes a named cap (256 MB) mark the row as an error with a clear message | Open |
| L3-3 | Low | build tag table | Table lists 3 of 42 anchors and its line numbers are a few lines off from the code. Code, JSDoc and anchors are fine. | Accept | Open |

## Checked, no finding
- Type gate L615: real MIME wins, octet-stream falls back to extension; HCImg.load re-checks the signature.
- Row DOM uses createElement/textContent; no innerHTML/eval/document.write found in the read blocks.
- Preview canvas freed in finally; handle.close() in finally; generation token checked after every await.
- Download names come from HCImg.outputName and HCImg.uniqueNames; ZIP name is a constant.

## Not verified
CSP string, Design B contrast, 320/768/1280 layout, file:// copy, theme: UNVERIFIED (no browser run in this step).
