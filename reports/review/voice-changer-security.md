# Voice Changer — Step 2 SECURITY / BLIND_AUDIT
Static review only; browser, microphone and audio accuracy tests not run.
P0 meta at source line 25 matches the supplied profile; connect-src 'none'. No prohibited network/storage or HTML/eval sink matched the static scan.
The build tag table omits anchor coverage; review used its declared Zone 3/4 ranges plus targeted anchor/sink searches. Vendor implementation was not exhaustively reviewed.
| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | High | [SEC:mic-record]+1623–1638; [SEC:clear]+1855–1859; [SEC:events-init]+1902–1905 | getUserMedia has no pending-request cancellation token. With an existing clip, Record → Clear while permission is pending → grant starts capture after Clear; pagehide likewise cannot invalidate a pending request. | Track a recording generation/pending state; invalidate on Clear/pagehide and stop every stale resolved stream before constructing MediaRecorder. | Open |
| S2-2 | Med | [SEC:mic-record]+1658–1662; [SEC:clear]+1855–1867 | Clear during recording calls stopRecording, then clears state; the later onstop unconditionally calls handleAudioBlob, which creates a fresh load token and repopulates the cleared input. | Invalidate/discard that recording session on Clear/pagehide and gate onstop before creating/loading its blob; retain normal Stop behavior. | Open |
| S2-3 | Low | [SEC:constants]+313; [SEC:events-init]+1871 | Build report tag table lists risk notes rather than all 43 SEC anchors; its Zone 4 boundary at 1066 also excludes dom-refs at 1042. The prescribed anchor-scoped audit cannot rely on that table. | Have the report owner publish every anchor with an accurate block range and zone boundary. | Open |
Fixes: none. Formula/constants review was static; full spec, DOM/keyboard and codec verification remain for Step 3/QA.
Verdict: FAIL 3

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2027-01-01
Scope: S2-1 and S2-2 fixed microphone blocks only; Step 3 diff read first, then fixes tail and changed source ranges. S2-3 retains its Step 3 Accepted disposition.
| ID | Recheck | Evidence | Status |
| :--- | :--- | :--- | :--- |
| S2-1 | Session invalidation at source 1626-1668, Clear 1886-1900 and pagehide 1933-1937 | Current-source Node mocks: late grant after either Clear or pagehide stops 1 track and constructs 0 recorders; double request blocked; stale denial leaves pending false. | Fixed |
| S2-2 | Handler detachment 1626-1636 and onstop session gate 1688-1693 | Current-source Node mocks: Clear and pagehide detach handlers; explicitly invoking saved stale onstop loads 0 clips; normal Stop loads 1 clip. | Fixed |
Six mocked lifecycle scenarios passed (Node exit 0); no real microphone/browser run. Test executed via stdin; no test files created. No source changes. No receipt-only fix applies.
CLEAN
