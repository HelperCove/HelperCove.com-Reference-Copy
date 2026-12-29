# screen-recorder — Step 2 SECURITY / BLIND_AUDIT
Model: Codex | Date: 2026-12-28 | Fixes: none
Scope: static review of all 31 anchor blocks; tag table matches every anchor. No network requests or device capture performed.
P2 CSP at line 27 matches the supplied profile; no network/storage APIs, executable HTML sinks, dynamic evaluation, unsafe merges or costly regex found. Device labels use textContent; media/download URLs are locally created blobs.
Trim inputs have finite/range checks; trim re-record has a 600 s selection cap and elapsed-time guard. Pause/resume, review and download paths inspected; actual capture/playback remains UNVERIFIED.
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | High | [SEC:start]+1328-1349; [SEC:support]+950-958 | In bubble mode, screen capture is stored only in local acquired until camera/mic acquisition finishes. If camera acquisition rejects, catch at 1450 releases state.acquired (still empty), leaving screen capture active after the UI reports failure. | Register each stream in cleanup-owned state immediately after acquisition, or stop the local acquired list in every failed/canceled attempt. | Open |
| S2-2 | Med | [SEC:preview-cam]+1034-1049; [SEC:support]+965-968 | Preview acquisition has no pending guard or stale-result check. Two clicks before permission resolves can create two streams; the second overwrites previewCamStream and Stop preview releases only the last, leaving an untracked camera capture. Mode/start changes can also accept a stale preview. | Serialize preview requests and invalidate pending results on stop/mode/start/cleanup; stop every stale returned stream before assigning it. | Open |
| S2-3 | Med | [SEC:start]+1391-1396; [SEC:countdown]+1259-1262 | Every recording chunk is retained without a byte/duration ceiling; the 30-minute notice does not stop growth. Long capture can exhaust tab memory and lose the recording. | Track aggregate bytes and enforce a conservative recording cap, stopping safely and offering the accumulated recording when reached. | Open |
| S2-4 | Med | [SEC:export-wav]+1818-1839 | The 600 s limit covers only the selected range; arrayBuffer and decodeAudioData process the entire uncapped recording before slicing, so even a short selection can trigger very large allocations and tab failure. | Bound full source bytes/duration before copying/decoding, or decode only a bounded selected segment; close the decode AudioContext in finally on failure too. | Open |
Verdict: FAIL 4

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-28
Targeted extracted-source Node tests with mocked APIs; no source edits, network, full gate or physical-device checks.
| ID | Where (current source) | Recheck evidence | Status |
| --- | --- | --- | --- |
| S2-1 | [SEC:start]+1321,1344-1347,1475; [SEC:support]+955-963 | Camera rejection stops acquired screen track and empties acquisition list. | Fixed |
| S2-2 | [SEC:preview-cam]+1048-1069; [SEC:support]+970-974 | Double invocation makes one pending request; invalidated result stops its track and clears pending. | Fixed |
| S2-3 | [SEC:constants]+374; [SEC:start]+1407-1420 | Counter injected at cap minus one: one-byte chunk retained and stop requested at cap. This is a stop threshold, not a strict allocation ceiling; final/delayed chunks may overshoot. | Fixed |
| S2-4 | [SEC:constants]+375; [SEC:export-wav]+1841-1876 | 901 s source rejected before copy; at 900 s decode failure closes context and restores controls. | Fixed |
Limits: mocked device/decode APIs; no physical-device certification or large-memory stress test. Receipt-only condition does not apply.
CLEAN
