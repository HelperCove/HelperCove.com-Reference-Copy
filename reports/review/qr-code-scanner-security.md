# Step 2 SECURITY / BLIND_AUDIT — qr-code-scanner
Date: 2026-12-31 | Model: Codex
| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | High | [SEC:camera]+11325-11341,11351-11374 | Pending getUserMedia is not cancelled by Stop, image-tab switch, Clear or page hide. A late grant installs a live stream and timer while hidden; isolated deferred-promise test left stream/timer active and stopped zero tracks. | Invalidate pending starts on every stop/hide; after each await verify request identity, active camera tab and visibility; immediately stop all tracks of stale streams. | Open |
| S2-2 | Med | [SEC:decode-native]+10977-10981; [SEC:decode-image]+11035-11038 | Native success returns without consulting inverted=false; the normal-only option reaches jsQR only on native failure. Stub detector test returned success with inverted off and zero jsQR calls. | Bypass the native path when inversion is disabled, or validate its result through the normal-only jsQR path. | Open |
Checks: P0 CSP literal at line 25; static sink search found no innerHTML/outerHTML/document.write/eval/new Function, network-fetch or browser-storage calls. Reviewed discovered controller/parser anchors; fixed parser keys prevent user-controlled prototype writes; payload renders via textContent/value and http/https links require confirmation.
Limits: 20 MiB validation before reads; jsQR edges 1600/2400 and camera interval 250 ms match spec. No numeric user fields or financial formulas apply. No network requests made; no full browser/fixture run or independent vendor provenance verification.
Scope note: build tag table lists risk-tag lines rather than all 24 SEC anchors; literal anchor search supplied missing block boundaries. SEO/FAQ/markup not exposed by its read ranges remain unverified.
Verdict: FAIL 2


## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-31
| ID | Severity | Where | Recheck result | Required action | Status |
|---|---|---|---|---|---|
| S2-1 / L3-1 | High | [SEC:camera]+11335-11347,11379-11380 | Partial fix: stale grants after Stop/image switch/pagehide or while hidden stop tracks. Hide then return before grant still activates stream/timer (zero stopped tracks); Stop during pending video.play is followed by a recreated timer. Both residual paths reproduced in isolated Node VM tests. | Invalidate pending start on every hide, including before stream assignment; revalidate request token/tab/visibility after video.play before creating timer or announcing camera on. | Open |
| S2-2 | Med | [SEC:decode-image]+11035-11038 | Assertions confirm inverted=false makes zero native calls and passes false to jsQR fallback; inverted=true preserves native success. | None. | Fixed |
Scope: Changed security blocks only; current source extracted by line ranges. No source edits, network requests or test files; no full browser/fixture rerun. Original audit retained above; this section is current status.
FAIL 1


## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2026-12-31
| ID | Severity | Where | Recheck result | Status |
|---|---|---|---|---|
| S2-1 / L3-1 | High | [SEC:camera]+11346,11380-11381 | 9/9 isolated Node VM tests passed: Stop, image-tab switch, hide-return and pagehide during each pending getUserMedia/video.play boundary (8 cases), plus normal start/stop. Cancelled starts release tracks, leave no stream/timer and never announce camera on; normal start/stop creates then clears its timer. | Fixed |
Scope: diff-r1 and changed camera block only. S2-2 unchanged; round 1 Fixed status retained without rereading. No full browser/fixture, receipt or CSP/0-Net rerun. No source edits, test files or network requests. This section supersedes round 1 status for S2-1/L3-1.
CLEAN
