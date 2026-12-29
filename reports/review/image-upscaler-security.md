# Step 2 SECURITY / BLIND_AUDIT — image-upscaler
Model: Codex | Date: 2026-12-26
Static review only; no browser execution or network requests.
| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Med | [SEC:parse-options]+389; reports/review/image-upscaler-build.md:8-22 | Read-scope tag table lists SECURITY/LIMIT/PERF markers rather than all 27 SEC anchors. Required parsing, validation, target/estimate, export helper and keyboard blocks are omitted; the mandated scoped audit cannot verify these checks. This is a review coverage defect, not a confirmed exploit. | Step 3 must correct the tag table with complete SEC block ranges and review the omitted blocks before closing this finding. | Open |
Reviewed listed load/run/download/drop blocks: user filename uses textContent/alt; image URLs are local blobs; result canvas sides are taken from currentAnalysis; downloads use filenameFor; file picker/drop share loadFile validation.
CSP at line 25 matches the P0 literal. Targeted sink search found no innerHTML, outerHTML, document.write, eval, new Function, fetch, XMLHttpRequest, WebSocket or local/session storage matches.
Parsing/finite checks, complete formulas, prototype-pollution paths, summary bounds and keyboard/label wiring remain UNVERIFIED because their blocks are absent from the authorized read scope.
Fixes: none.
Verdict: FAIL 1
