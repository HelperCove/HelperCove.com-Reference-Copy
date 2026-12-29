# video-converter — Step 2 SECURITY / BLIND_AUDIT
Model: Codex | Date: 2026-12-28 | Static review; no runtime tests or network requests.
Scope: all 25 [SEC:] anchors match the build inventory; P2 CSP at line 25 matches the stated profile. No own-code network/storage, markup execution, prototype mutation or unsafe user-text DOM sink found; options use allowlists and simple bounded-pattern checks.
| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:muxer]+979-982; [SEC:export]+1119-1142 | A short/empty decoded audio track pads its entire remaining duration in one AudioBuffer. At the allowed 30 minutes, 48 kHz stereo needs about 691 MB of PCM alone; higher source rates increase this, alongside the in-memory video output. A small crafted input can exhaust tab memory. | Pad in bounded chunks with abort checks/yields; validate and cap target sample rate before allocating. | Open |
| S2-2 | Med | [SEC:file-load]+1373-1401,1422-1435 | Loading has no generation token or busy guard. Concurrent picks/drops, or Reset during await loadSource(), allow an old completion to restore a source after reset or replace a newer file; overwritten readers/blob URLs are not disposed. Repeated loads can retain resources and convert the wrong selected file. | Invalidate pending loads on every pick/reset; dispose stale successful readers and publish only the current load. | Open |
| S2-3 | Med | [SEC:export]+1145-1148; [SEC:convert]+1502-1510 | Abort is checked only before awaiting final muxing. Cancel while finalize is pending then resolves normally, publishes the download and reports Done despite the cancel request. | Recheck abort after finalization and before result publication; discard canceled output and show the canceled state. | Open |
Validation limits: no MP4/MOV/WebM runtime, audio conversion or hostile-media execution performed; vendor internals were not fully audited. CSP/0-Net remains runtime UNVERIFIED.
Verdict: FAIL 3

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-28
Scope: S2-1, S2-2/L3-1 and S2-3 only; checked Step 3 diff/fix notes and targeted current source blocks. Static review only; no runtime conversions or network requests.
| Finding | Current source | Recheck result | Status |
|---|---|---|---|
| S2-1 | [SEC:constants]+356-357; [SEC:export]+1132-1161 | Sample rate clamped to 8000..96000 Hz; padding bounded to 10 s per buffer (at most 7.68 MB stereo PCM), abort checked per chunk. Whole-tail allocation removed. | Fixed |
| S2-2 / L3-1 | [SEC:state]+1183; [SEC:file-load]+1395-1405,1425-1426,1439-1442 | New valid load increments generation; stale success disposes its reader, stale error returns silently, Reset increments generation before cleanup. | Fixed |
| S2-3 | [SEC:export]+1163-1172 | Abort checked immediately after awaited final muxing, before done/return; cancellation follows error cleanup instead of publishing output. | Fixed |
No open findings in the rechecked scope. Browser scheduling and real media conversion were not rerun.
CLEAN
