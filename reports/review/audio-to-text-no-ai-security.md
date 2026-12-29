# Step 2 SECURITY / BLIND_AUDIT — audio-to-text-no-ai
Date: 2026-12-25; Model: Codex; Verdict: FAIL 1.
Scope: supplied task, brief digest, refreshed build tags, and complete src/audio-to-text-no-ai.html; static review only, no network or browser execution.
| ID | Severity | Location | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:controller]+L752-L789 | The 1-hour check runs after full decodeAudioData allocation; a compressed file below 100 MiB can exhaust tab memory before rejection. loadSeq drops stale results but permits overlapping decodes on repeated selections. | Serialize decoding; preflight duration/channel/sample-size bounds and use a decoder with a bounded PCM budget for untrusted compressed input; retain the final duration check. | Open |
CSP L30 matches the declared P0 literal: default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none';.
No page-owned network/storage calls, executable string sinks, user-derived URLs, or prototype writes found; DOM user data uses value/textContent (L540, L798, L843).
100 MiB pre-read byte check: L261-L263, L443-L454; finite positive duration and 3600-second post-decode check: L787-L789.
SRT L493-L524: bounded timestamp groups, plain Blob export, escaped arrow is a build workaround, not cue-text escaping; literal cue markup is preserved without an HTML sink in this page.
Filename L429-L432 delegates sanitization to HCImg; Blob saves L881/L895 also delegate. Helper implementation is not in the permitted read scope, so end-to-end sanitization/download behavior remains UNVERIFIED.
Clipboard L856-L868/L1014 writes only transcript text after a click, handles rejection, and never reads clipboard contents.
Regex review found no catastrophic nested/overlapping repetition; no dynamic object-key assignment or merge of user data found.
Theme L1060-L1098 uses fixed text/attributes and memory only; file-mode L1100-L1111 hides site-only UI and removes selected hrefs.
Anchor cross-check: 14 distinct SEC names (15 occurrences); refresh claims 13 blocks and supplies selected tag lines, not a complete anchor table. Read the whole page to cover all anchors; refreshed LIMIT L404 is blank (constants actually L261-L263).
Validation limits: static source audit only; runtime zero-network, decoder memory behavior, shared helper, and built/saved artifact not executed or inspected.

## Step 7 SECURITY / RE_VERIFY — round 1 — 2026-12-25 — Codex
Scope: fixed S2-1 / L3-1 controller blocks only: state L563-L568, decodeAndLoad L753-L803, loadAudioFile L812-L828, resetAll L926-L945. Fixes report and ledger read; no other review reports opened.
| ID | Severity | Location | Recheck | Disposition | Status |
|---|---|---|---|---|---|
| S2-1 / L3-1 | Med | [SEC:controller]+L568,L753-L828,L926-L928 | Serialization fixed: decoding is set before await, only the latest queued File survives, loadSeq invalidates stale work, finally drains the queue, and reset clears pendingFile without unlocking an active decode. | Accept the remaining single-file PCM allocation risk as explicitly documented in the Step 3 fixes report; full pre-decode memory bounding is still absent. | Accepted |
Validation: Node v26.13.1 executed the exact extracted loadAudioFile/resetAll source with mocked decoder and DOM. Assertions passed for peak concurrency=1, A/B/C selecting A then C, loadSeq invalidation increments, reset dropping queued D, and lock release after completion.
Static trace: decodeAndLoad checks loadSeq after reading and decoding (L776/L787); the duration rejection still follows decodeAudioData (L780/L790). No claim that the residual memory risk is fixed.
Limitations: no browser/audio fixture, real decoder allocation, built artifact, or broader security checks rerun. CLEAN means the scoped mitigation verified with the already documented residual risk Accepted.
CLEAN
