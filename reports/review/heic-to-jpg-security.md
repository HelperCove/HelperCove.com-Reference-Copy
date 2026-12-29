# Step 2 SECURITY / BLIND_AUDIT — heic-to-jpg
Model: Codex | Date: 2026-12-27 | Static audit plus isolated mocked decoder test; no browser/network tests run.
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | High | [SEC:decode-heic]+563-578; vendor line 307 | get_height/get_width invoke vendor _ensureImage, which fully decodes and copies pixels before MAX_PIXELS is checked; the loop decodes every frame although only the first is used. Small compressed multi-frame/oversized files can exhaust memory or block the main thread before rejection. | Read handle metadata and enforce dimension/frame limits before pixel decoding; decode only the selected frame and bound native decoder allocations. | Open |
| S2-2 | Med | [SEC:decode-heic]+556-597; vendor line 307 | A fresh HeifDecoder allocates a native context per conversion, but no path releases image handles or that context. Vendor frees the previous context only when decode is called again on the same instance; this instance is discarded. Repeated files/settings changes accumulate native allocations. | Release every image handle and decoder context in finally on success/error/cancellation, using ownership-safe vendor APIs or an explicit disposal wrapper. | Open |
Evidence: isolated Node mock returned the oversized-image error only after four dimension calls across three frames, with zero release calls; vendor line 307 confirms dimension getters perform decoding and native context allocation/free behavior.
CSP: line 25 matches stated P0 exactly, including connect-src 'none'. No eval/new Function/HTML-string DOM sinks found; file names use textContent; previews/downloads use generated blob URLs.
Inputs/ZIP: finite quality and allowed-width checks; 60-file/40 MB input caps; simple bounded-pattern regexes; sanitized basename and unique ZIP names; no user-controlled object merge/prototype sink identified.
Vendor: inline decoder and fflate present. XHR/IndexedDB helpers remain in vendor line 307; no invocation from the reviewed conversion path identified. Runtime zero-network/storage behavior remains UNVERIFIED.
Scope note: anchor scan found 30 anchors; build report lists 29 and omits [SEC:events-quality] at 1293. That event block was reviewed.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-28
- Scope: current [SEC:decode-heic] 549-637; MAX_PIXELS=25000000 at 322; patched vendor context free at 307. No source changes.
- S2-1 High — Accepted: owner Dave, 2026-12-28. Eager vendor getters/no metadata-only size API and historical fixer no-shell limitation are the recorded reason. Crafted decoy/inconsistent ispe can allocate before the cap; acceptance is not a code fix. Vendor metadata API/decode-limit follow-up remains.
- Guards: oversized or missing/malformed scanned ispe rejects before decoder construction. Small decoy ispe with mocked 6000 x 6000 dimensions reaches eager getters then rejects before ImageData/output. Raw scan does not establish authoritative dimensions.
- S2-2 Med — Fixed: returned image handles released before decoder context on tested success/error paths; extracted actual vendor free is idempotent and clears context pointer.
- Validation: 15 Node VM cases passed (oversized/missing/zero/wrong-size/truncated ispe, decoy, first-frame success, decode exception, empty/invalid frames, width/display exceptions, null display, duplicate callback, handle-free exception), plus extracted vendor free idempotence. Initial stub lacked vendor idempotence; corrected and full set rerun successfully.
- Fixtures: recursive *.heic search found none in repository or v1-site/hc-scratch. No native fixture decode/browser/gate test. Stub control flow does not demonstrate a real-file exploit or native heap release.
- Receipt: security signer CLEAN; steps.7_recheck CLEAN; latest S2-1 Accepted / S2-2 Fixed; counts 3 total / 1 Fixed / 2 Accepted. Step 9 rerun remains required.
- Receipt validation: `python -I scripts/validate_receipt.py reports/heic-to-jpg.json` returned [OK], exit 0.
CLEAN
