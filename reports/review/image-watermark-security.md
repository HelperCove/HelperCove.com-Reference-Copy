# Image Watermark — Step 2 SECURITY / BLIND_AUDIT
Static audit of all 27 tagged anchors; no runtime or network tests run. Source unchanged.
P0 CSP matches the stated profile; no network/storage calls or prohibited HTML/code sinks found. User names/messages use textContent; numeric controls use Number() and finite checks; duplicate tracking uses a null-prototype map.
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:file-load]+1056-1086; [SEC:events-reset]+1356 | addFiles checks busy but never sets it while awaiting decoding. Separate additions can overlap; Reset can complete before pending images are appended, violating sequential processing and in-flight locking. | Lock loading with setBusy and try/finally, ensuring subsequent additions/reset/export cannot mutate an active load. | Open |
| S2-2 | Med | [SEC:stamp-plan]+677-685; [SEC:constants]+277-278 | Corner shrink stops after 64 one-pixel steps even above the 8 px floor and without fitting. At 4000x3000, default 6%, 120 characters: 180 px becomes 116 px; estimated width 9465.6 px exceeds 4000 px. This clips a label that can fit at a smaller font. | Compute a fitting size or continue bounded shrinking to fit or reach the 8 px floor; preserve tiny-image exports. | Open |
Other limits: image bytes/pixels and aggregate ZIP bytes have no explicit caps; ZIP32 sizes/offsets are unchecked. The spec supplies no numeric caps; later review should resolve policy without inventing limits.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2027-01-01
- Scope: Step 3 diff, round 1 fixes, current fixed constants/stamp-plan/file-load/preview blocks only; source unchanged.
- S2-1: Fixed by inspection. addFiles sets busy before the first await, rejects overlapping additions through its existing guard, and clears busy in finally. Existing reset/remove/select/export guards remain applicable. No browser concurrency test run.
- S2-2 / L3-2: Fixed. Node stdin checks of the copied changed corner algorithm: 4000x3000, 120 characters, 6% => 47.433617 px, width 3870.583148 px; 18% => 48.462209 px, width 3954.516274 px. Both fit including padding. Regressions: 640x480 => 28.8 px at (630,470); 120x80 => 8 px at (117,77); 1x1 => 8 px at (0,0).
- L3-1: Fixed by inspection. Preview computes at noteDimensions() and scales the drawing context; 120x80 at 720x480 preview gives the 8 px label a 6x scale (48 px).
- Verification limitation: initial extracted-code harness included an incomplete JSDoc and failed syntax parsing; corrected copied-algorithm Node checks passed. No full-module/browser test, receipt-only change, network request, or source edit. No test files created.
CLEAN
