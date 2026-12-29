# PDF to JPG — Step 2 SECURITY / BLIND_AUDIT
Date: 2026-12-28 | Model: Codex | Fixes: none
Scope: static tagged-block audit; no network or browser execution; runtime rendering/downloads UNVERIFIED.
| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:limits]+303-310; [SEC:cards-ui]+1091-1096; [SEC:render]+1324-1335; [SEC:zip-export]+1443-1456; [SEC:zip]+695-740 | Limits apply per canvas, but up to 100 full-resolution previews and encoded blobs remain retained (100 x 40 MP is about 16 GB decoded RGBA). ZIP export additionally retains image byte arrays and allocates a contiguous archive, with no aggregate byte cap or ZIP32 overflow guard. A small PDF with many large/high-entropy pages can exhaust tab memory; oversized archives also truncate 32-bit ZIP fields. | Enforce cumulative pixel and encoded-byte budgets before retaining pages; use bounded thumbnails/lazy previews; reject ZIP totals/offsets beyond a conservative memory cap and ZIP32 bounds before copying or allocating. | Open |
Static checks: line 25 matches stated P2 CSP; connect-src none, blob worker/media, inline scripts and wasm-unsafe-eval.
Local bytes only enter getDocument with isEvalSupported:false (1217); filenames are sanitized (512-521); UI text uses textContent; download/preview URLs are internally created blobs.
Options use allowlisted scales/formats and finite quality clamping; header, 100 MB input and 100-page checks precede rendering. No application storage/API sinks or prototype-key writes found; filename regexes have no nested ambiguous repetition.
Vendor lines 269/294 contain network and dynamic-code paths; no input URL is supplied, font/CMap base URLs are unset, and CSP plus isEvalSupported:false restrict these paths. Vendored dependency internals were inspected through targeted matches, not exhaustively audited.
Verdict: FAIL 1
