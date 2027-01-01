# Ringtone Maker — Step 2 SECURITY / BLIND_AUDIT
Model: Codex | Date: 2027-01-01 | Fixes: none
Static review: all 35 anchors match the tag table; P0 CSP at line 25 includes connect-src 'none'; no network/storage, dynamic-code or HTML injection sinks found.
Checked local-file limits, finite validation, bounded time regex, PCM headers/clamping, fixed download names, labels and keyboard wiring. Browser/audio execution was not run.
| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Med | [SEC:events-wire]+1495 (format markup 174-175) | Only WAV exists in the select; initialization never adds M4R when audio/mp4 is supported, so spec test 9 fails and M4R cannot be selected. | Add the fixed M4R option only when canEncodeM4r() is true; retain WAV default and unsupported note. | Open |
| S2-2 | Med | [SEC:encode-m4r]+1309-1312 | If the explicit audio/mp4 constructor throws, fallback records the browser default format, then relabels its bytes audio/mp4 and downloads .m4r; the spec requires the failure message on recorder throws. | Remove the default-format fallback and propagate constructor failure to MSG.m4rFailed. | Open |
| S2-3 | Med | [SEC:fades]+446-449 | Fade factors use i/(N-1) and 1-j/(N-1), differing from the required i/N and (N-i)/N; e.g. N=11025 has final fade-in factor 1 instead of 11024/11025. The spec test 6 endpoint conflicts with its formula. | Resolve the conflicting endpoint test against the source-of-truth formula; use the specified N denominators and document the test inconsistency. | Open |
Verdict: FAIL 3

## Step 7 SECURITY / RE_VERIFY — Round 1 — Codex — 2027-01-01
- Scope: Step 3 diff, round 1 fixes, and S2-1/L3-1, S2-2, S2-3 blocks only; no source edits.
- S2-1/L3-1: Fixed. Node VM verified fixed-text M4R option only when supported; unsupported branch keeps WAV and displays the note.
- S2-2: Fixed. Forced explicit audio/mp4 constructor throw rejects setup; exactly one constructor call; stream stopped; no fallback recorder.
- S2-3: Fixed. N=11025: first 0; last ramp 0.9999092817306519; next 1; fade-out first 1; last 0.00009070294618140906. Zero fades unchanged, input untouched; one-frame/overlap cases finite. Explicit formula retained over conflicting spec endpoint wording.
- Validation: extracted-source Node assertions passed after correcting an initial harness slice boundary. DOM/recorder mocked; no browser/audio run. No findings reopened.
CLEAN
