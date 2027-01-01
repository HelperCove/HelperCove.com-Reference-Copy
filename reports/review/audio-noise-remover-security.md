# Step 2 SECURITY / BLIND_AUDIT — Audio Noise Remover
Date: 2026-12-31 · Model: Codex
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:record]+L1692-L1720; [SEC:results]+L1921-L1933 | No pending-permission lock or generation check: repeated Record clicks can acquire multiple streams and overwrite the sole stream reference; Clear during permission wait does not invalidate the request. A stream can remain live after cleanup. | Lock before awaiting permission; invalidate pending requests on Clear; stop every track of stale resolutions. | Open |
| S2-2 | Med | [SEC:record]+L1705-L1716,L1750-L1764 | Capture has no 300 s / 100 MB enforcement; rec.start() has no timeslice and bytes accumulate until Stop. Limits are checked only after capture and Blob assembly, allowing unbounded recording memory and rejecting long recordings late. | Enforce named duration and byte caps during recording with bounded chunks, stop/release tracks at the limit, and use the limit messages. | Open |
| S2-3 | Med | [SEC:record]+L1705-L1707,L1750-L1764; [SEC:results]+L1926-L1932 | Clear stops the recorder but leaves callbacks active. Final dataavailable can refill recChunks after it was cleared, and onstop can load that audio through finalizeRecording, restoring audio the user cleared. | Invalidate the recording session before stopping; ignore stale data/stop callbacks and prevent their decode handoff while releasing tracks. | Open |
Evidence: focused Node mock of startRecording made two concurrent permission requests; after both resolved and releaseStream ran, one of two streams remained live.
Checks: all 29 SEC anchors accounted for; P0 meta and connect-src 'none' verified; static sink scan found no forbidden DOM/eval/network/storage/prototype APIs; user file names use textContent; numeric controls use Number and finite/clamp guards; DSP constants/formulas and export names reviewed against spec.
Limits: microphone hardware, browser cancellation and codec interoperability were not exercised; no network requests made. Findings S2-2/S2-3 are static control-flow findings.
Fixes: none.
Verdict: FAIL 3

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-31
| ID | Severity | Where | Recheck result | Required action | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:record]+L1728-L1738 | Pending lock blocks duplicate acquisition; stale permission resolution stops its own tracks. Focused Node mock passed. | None. | Fixed |
| S2-2 | Med | [SEC:record]+L1747-L1760 | Byte and duration checks abort and release tracks when dataavailable fires. With delayed data delivery, a 301 s recording remains active with live tracks: there is no independent deadline. | Add a session-bound deadline using MAX_DURATION_S; abort with MSG.tooLong and release tracks even without data callbacks; clear the deadline on every terminal path. | Open |
| S2-3 | Med | [SEC:record]+L1708-L1720,L1747-L1758; [SEC:results]+L1967-L1972 | Clear calls abortRecording; invalidation precedes stop. Mocked late data/stop callbacks did not collect audio or finalize; tracks stopped. | None. | Fixed |
Validation: focused Node mocks used only the named recorder block; source unchanged. No network requests, test files, hardware microphone or browser scheduling tests. The 301 s clock advance tests callback-independent enforcement; the next data callback correctly triggers tooLong.
Fixes: none. Latest finding status: S2-1 Fixed; S2-2 Open; S2-3 Fixed.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2026-12-31
| ID | Severity | Where | Recheck result | Status |
| --- | --- | --- | --- | --- |
| S2-2 | Med | [SEC:record]+L1686-L1690,L1762-L1767,L1789-L1794 | Independent MAX_DURATION_S deadline aborts with MSG.tooLong and releases microphone tracks without dataavailable. Timer clears on Stop and releaseStream; abort, error, finalize and catch paths covered. | Fixed |
Validation: focused Node VM mocks passed missing data at 301 s, 300000 ms timer delay, stale data/stop suppression, session guard, Stop/finalize, Clear/abort, recorder error, finalize and start failure cleanup; no timers remained. Initial mock invoked an already-cancelled timer; corrected scheduler test passed.
Scope: S2-2 only; S2-1 and S2-3 retain their prior Fixed status. No source changes, network requests or test files. Hardware microphone and real browser scheduling not exercised. Fixes: none.
CLEAN
