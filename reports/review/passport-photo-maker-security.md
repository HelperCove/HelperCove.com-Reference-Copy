# Passport Photo Maker - Step 2 SECURITY / BLIND_AUDIT
Model: Codex | Date: 2026-12-31 | Method: static source/spec review
All 24 SEC anchors match the build table. P0 CSP exact; no network/storage API, executable HTML sink, dynamic code or prototype merge found. Browser/runtime checks not run.
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:file-load]+1052-1062; [SEC:export]+1207 | setupPhoto retains only a working copy capped at 2000 px; export draws that copy, violating original-pixel export and losing detail for large sources or zoomed crops despite the original-resolution warning calculation. | Retain the original decoded image and render it through the original-coordinate crop/rotation/flip transform; keep the bounded working mask and release the original on reset/replacement. | Open |
| S2-2 | Med | [SEC:events-pointer]+1564-1568; [SEC:mask]+923-927 | On stroke 61, shift removes the oldest committed stroke and replayMask clears/rebuilds from only 60 strokes, visibly deleting earlier edits. The 60-step undo limit must not remove edits from the image. | Fold expired strokes into a persistent baseline mask and replay retained undo strokes over that baseline. | Open |
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY - round 1 (Codex, 2026-12-31)
Scope: Step 3 diff, round 1 fix notes and fixed security blocks only; static review, no browser/runtime rerun.
| ID | Severity | Where | Recheck | Status |
| --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:file-load]+1051-1066; [SEC:export]+1198-1226 | Original decoded image retained and drawn directly into target canvas through crop/rotation/flip transform; bounded working mask applied afterward; reset releases original reference. | Fixed |
| S2-2 | Med | [SEC:canvas-setup]+860-868; [SEC:mask]+925-930; [SEC:events-pointer]+1576-1593 | Expired undo strokes are baked chronologically into maskBase; replay starts from that base, preserving edits beyond 60 strokes; reset clears base. | Fixed |
No remaining finding in the rechecked scope. Receipt-only condition does not apply.
CLEAN
