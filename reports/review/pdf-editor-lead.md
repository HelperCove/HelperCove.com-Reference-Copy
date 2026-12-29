# pdf-editor Step 3 lead findings (REVIEWER / BLIND_AUDIT, Claude Sonnet, 2026-12-26)
Written before opening pdf-editor-security.md. Read: limits, clamps, file-names, overlay-stream, memory/history, source-load, export, jobs blocks of src/pdf-editor.html. Not run: browser, Design B visual checks, dark-mode contrast, 320/768/1280 px, file:// copy.

Tag table check: Grep found 29 `[SEC:]` anchors, all present in the build report scope; all 14 risk tags in the table sit on real lines (L971, L972, L1390, L2514, L2702 verified). JSDoc present on the blocks read.

Clean (checked in code): no innerHTML/outerHTML/document.write/eval/new Function; no fetch/XHR/storage; download name sanitised to [A-Za-z0-9-]; text bytes written via encodeWinAnsi + HCPdf.serialiseString; numbers via pdfNum/clamp; image and page caps present.

| ID | Sev | [SEC:] + line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:source-load] L1597-1648, L1657-1699 | openFile/appendPdfFile have no editSession guard. Open A, then open B before A ends: resetState zeroes memUsed, B reserves; A's catch then calls releaseMem(A reserve) (under-counts the session budget) and sets state.model=null, sources=[] and hides B's workspace. Same for Merge then Clear. | capture session = state.editSession after resetState; in catch skip release and wipes when stale | Open |
| L3-2 | Med | [SEC:export] L2629-2655, L2847 | Each page is copied with its own copyPages call, so shared fonts/images are duplicated per page (up to 200x); writePdf has no maxBytes, so output can pass the 1 GB session budget. | add OUTPUT_MAX_BYTES; count copied stream bytes in importCopiedPage; pass maxBytes to writePdf | Open |
| L3-3 | Low | [SEC:overlay-stream] L1036-1038 | FONT_RES[op.font] reads the prototype chain ("constructor" gives function text written into the stream); text not clamped to 2,000 chars in the builder. | own-property check; clampText on op.text | Open |
| L3-4 | Low | [SEC:overlay-stream] L1025-1030 | draw op points array has no length cap in the stream builder (UI limits it, model does not). | Accepted candidate: needs a new limit; UI path only | Open |

Merge with security report: L3-1=S2-4, L3-2=S2-2, L3-3=S2-5 (same findings). I missed S2-1 and S2-3 (shared files). Outcomes in pdf-editor-fixes.md.

Not verified here: shared pdf-core.js / pdf-render.js internals (read-only; Step 2 findings on those go to the fixes file for a router-approved shared change).
