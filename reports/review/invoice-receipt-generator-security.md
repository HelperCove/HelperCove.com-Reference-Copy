# Step 2 SECURITY / BLIND_AUDIT — Codex — 2026-12-26
Static review of all 33 anchors against the build tag table; focused arithmetic reproduction with Node.
Exact P0 CSP confirmed at L26. No executable HTML/eval sinks, network or storage calls found; data uses textContent/value, raster data URLs and local Blob URLs.
Own-property enum checks, bounded text/items, labels, Enter/Escape wiring, plain-text clipboard and fixed summary filename checked.
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:parse-numbers]+L539-L541; [SEC:items-render]+L1281-L1287 | Rate inputs accept extra decimals despite step=0.01; Math.round(Number("1.005")*100) returns 100 instead of 101 cents (1.015 returns 101 instead of 102). No validity check prevents these values entering totals. | Enforce supported decimal precision with a clear MSG error, or parse decimal text into cents with an explicit decimal rounding rule; cover half-cent cases. | Open |
| S2-2 | Med | [SEC:document-names]+L803-L810; [SEC:logo-ui]+L1551-L1567 | File-byte and output-string caps do not bound decoded image dimensions or canvas area. Narrow/tall compressed PNGs retain their full height when width <=300; allocation/draw/serialization occurs before the data URL cap and is not caught. | Add named height/pixel-area limits and MSG rejection before canvas allocation; bound output dimensions on both axes and catch draw/serialization failures. | Open |
Runtime browser/clipboard/print checks not run; builder smoke results were not treated as independent verification.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-26
Scope: Step 3 diff, fixes tail, and changed S2-1/S2-2 blocks only; no source edits.
| ID | Severity | Where | Recheck | Required action | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:parse-numbers]+L542-L545 | Original 1.005/1.015 examples now work, but toFixed(6) introduces double rounding: 1.0049999 -> 101 cents (expected 100), 0.0049999 -> 1 (expected 0), 1.0149999 -> 102 (expected 101). | Enforce supported precision with an explicit MSG error or round decimal text directly to cents without intermediate rounding. | Open |
| S2-2 | Med | [SEC:constants]+L417-L418; [SEC:logo-ui]+L1555-L1588 | 25M source-area guard precedes canvas; output height capped at 300; draw/serialization exceptions caught. | None for this finding. | Fixed |
Verification: Node reproduction of exact L545 expression (3 original cases OK, 3 below-half cases FAIL); height-cap branch gives 10x1000 -> 3x300, and 5001x5000 exceeds guard. Logo allocation order/catch checked statically; browser image decoding not run.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2026-12-26
Scope: repaired S2-1 only, current source L542-L547 and latest fix note. Step 3 diff retains the prior implementation; current source matches the latest fix note.
| ID | Severity | Where | Recheck | Status |
| --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:parse-numbers]+L542-L547 | Removed toFixed pre-rounding. Current decimal-shift implementation passes original half-cent and below-half-cent regressions. | Fixed |
Verification: Node executed captured current function source with unchanged parser dependency reproduced in the harness: 15 explicit regression/boundary cases and 20,000 deterministic decimal cases passed against an integer decimal half-up oracle. Cases include 1.0049999 -> 100, 0.0049999 -> 0, 1.0149999 -> 101, 1.005 -> 101, 1.015 -> 102, 12.345 -> 1235, exponent inputs, cap and invalid inputs.
S2-2 remains Fixed from round 1; unchanged block not reread. Browser checks not run. Source unchanged.
CLEAN
