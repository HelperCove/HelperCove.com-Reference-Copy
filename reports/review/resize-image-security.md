# resize-image — Step 2 SECURITY / BLIND_AUDIT
Date: 2026-12-25 | Model: Codex | Verdict: FAIL 1 (Low)
Scope: static review of src/resize-image.html and its included src/_shared/image-io.js; no runtime/browser/network checks performed.
| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Low | [SEC:sample-image]+L1006-L1058; [SEC:events-load]+L1264 | Each sample click allocates a 1600x1000 canvas outside HCImg's memory ledger; no busy latch prevents overlapping asynchronous encodes, so repeated clicks can exceed the advertised shared 256 MiB budget. | Reserve sample canvases through HCImg.makeCanvas, free in all completion paths, and serialize sample generation with a busy latch. | Open |
Static checks: CSP L31 exactly matches the P0 string in the page; connect-src 'none'; no executable network/storage APIs or HTML/eval/document.write sinks found in page/helper. Browser 0-Net remains UNVERIFIED.
User filenames/errors reach textContent (L823/L832/L993), never HTML; no attacker-controlled property writes or prototype merges found. FORMATS lookup L718 lacks an own-key guard, but its callers use fixed UI choices; no reachable pollution identified.
File checks L748-L757 precede HCImg.load L969: nonempty <=50 MiB, MIME/extension admission; helper signature allowlist L647-L650, bounded 256 KiB..4 MiB probes L600-L601/L658, positive dimensions and <=64 MP before decode L664-L676.
HCImg uses a shared 256 MiB reservation before decode, reconciles decoded sizes, and closes rejected/stale handles; canvas limits are 16,384 px/side and 16.7 MP (helper L16-L22/L737 onward). Preview is bounded to 640 px but also outside that ledger.
Crop L622-L667 checks finite positive sizes, clamps zoom 1..3 and centers within source bounds; exports revalidate 1..10,000 dimensions and canvas limits at L1187-L1197.
Download L729 uses fixed prefix + validated dimensions + format extension; helper [SEC:hcimg-download]+L1131-L1142 sanitizes the name and revokes its local blob URL. Export sequence checks prevent stale downloads.
Regexes on reachable page inputs are linear; header scans and resize iteration are bounded. No exploitable ReDoS identified in this page's call paths.
Theme L1493-L1530 uses fixed values and in-memory state; web-only L1539-L1545 only hides elements/removes href on file:; neither introduces network/storage sinks.
Tag reconciliation: 27 page anchors + 10 helper anchors enumerated. Refreshed build report lines match, but its abbreviated risk table does not list every anchor; full source/helper reviewed rather than trusting that table as a scope boundary.
Fixes: none. Handoff: Step 3 to resolve S2-1; browser behavior, Big 5, theme interaction and runtime request count remain UNVERIFIED.

## Step 7 SECURITY / RE_VERIFY — round 1 (2026-12-25, Codex)
Scope: fixed S2-1 / L3-2 only; src/resize-image.html [SEC:sample-image] L999-L1070 and [SEC:events-load] sample binding L1266.
| Finding | Recheck evidence | Current disposition |
|---|---|---|
| S2-1 / L3-2 | Busy guard L1008 precedes allocation; latch L1014 precedes encoding; cleanup/reset L1061-L1067 cover success, null output and rejection. | Overlap Fixed; residual memory accounting Accepted per ledger F3; combined current status Accepted (F5). |
Validation: actual sample block executed in an isolated Node VM with mocked canvas/encoder/file handling. Success, null output and rejection checks all passed: second in-flight click allocates nothing, completion frees once and resets the latch, and retry allocates again.
Residual: the single 1600x1000 sample canvas (6.4 MB RGBA) still bypasses HCImg's memory ledger. F3's existing acceptance is retained; the exact aggregate 256 MiB limit is not established by this fix.
No browser checks or synchronous canvas-exception tests performed; no unrelated security blocks re-audited. No source edits. Zero open rechecked findings.
CLEAN
