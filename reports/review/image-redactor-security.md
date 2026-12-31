# Step 2 SECURITY / BLIND_AUDIT — image-redactor
Date: 2026-12-31 | Model: Codex | Fixes: none
Static review of all ten tagged blocks; targeted markup/sink searches; Node engine checks. No browser or network run.
P0 CSP matches the prescribed policy; no network/storage APIs, dynamic HTML, eval, external scripts or prototype merges found. Blob URLs are revoked; export uses a fresh full-resolution canvas and fixed filename.
Labels, status ARIA, shortcuts, preview cap, export quality and warning reviewed. Blur default 12 -> 9 and 3000x3000 -> 9 MP verified.
| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Med | [SEC:umd]+329-341 | clampBox checks typeof but not finiteness; Node check with x=NaN returns ok:true with NaN geometry. Infinity also bypasses the intended numeric validation. | Reject non-finite coordinates, dimensions and image bounds before arithmetic. | Open |
| S2-2 | Med | [SEC:events-style]+1188-1211 | Strength and brush-radius edits mutate selected marks without pushUndo or clearing redo; Undo can remove the mark instead of reverting its edit, and Redo can overwrite a later slider edit. | Capture one pre-edit snapshot per slider interaction and invalidate redo for selected-mark edits. | Open |
| S2-3 | Low | [SEC:umd]+309-317 | validateImageSize(6000,6000) returns ok:true; spec test 1 requires an error, while its inclusive size-limit prose permits this image. | Resolve the contradictory spec boundary before changing the inclusive constants/comparison; rerun test 1 against the agreed rule. | Open |
Verdict: FAIL 3

## Step 7 SECURITY / RE_VERIFY — round 1 — 2026-12-31 — Codex
Scope: Step 3 diff and fixed security blocks only; no source edits or browser run. Fixes: none.
- S2-1 Fixed: extracted clampBox passed 18 non-finite rejection cases (NaN, Infinity, -Infinity across x/y/w/h/W/H) and a valid-box control; lines 324-342.
- S2-2 Fixed: extracted slider handlers captured pre-edit strength and radius, grouped repeated input, re-armed on change and cleared redo; lines 1158-1234. Both change listeners present at 1442-1443. In-memory Node harness substitutes DOM/render and pushUndo; browser delivery not rerun.
- L3-1 / S2-3 Fixed: extracted validateImageSize rejects 6000x6000 and 6001x100; 3000x3000 returns 9 MP; lines 305-313.
- L3-2 Accepted: retain documented test-table precedence over conflicting inclusive size prose; no new limit introduced.
Initial test extraction failed syntactically; corrected function extraction passed all targeted assertions. No scripts or temporary files created.
CLEAN
