# Step 2 SECURITY / BLIND_AUDIT — Codex — 2027-01-01

| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Med | [SEC:parse-time]+482; [SEC:controller]+647 | Distance regex has overlapping digit repetitions around an optional decimal point; invalid long input can cause quadratic backtracking, and text inputs have no length bound. | Use an unambiguous linear decimal parser and named input-size limits before regex/Number conversion; preserve the specified numeric range. | Open |
| S2-2 | Med | [SEC:parse-time]+484; [SEC:compute]+511; [SEC:render]+805 | Accepted positive subnormal distances can overflow pace calculations; 5e-324 entered as a full decimal with Pace 0:25:00 produces non-finite pace and Infinity:NaN:NaN output. No finite-result guard exists. | Check parsed values and computed outputs with Number.isFinite; reject unrepresentable results with a named validation message before rendering/copying, without inventing a minimum distance. | Open |

Static review: all 21 SEC anchors match the report list; P0 CSP meta present; no network/storage calls, executable user-data sinks, or prototype-key writes found. DOM output uses textContent; clipboard is user-triggered plain text; download filename is fixed. Labels and Escape guard are wired.
Node functional check of extracted pure logic: default 5:00; Half 1:45:29; Marathon 3:09:53; split cap 100. Subnormal decimal accepted; pace finite=false; display Infinity:NaN:NaN. No browser/network test or adversarial regex execution performed.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2027-01-01

| Finding | Recheck evidence | Status |
| :--- | :--- | :--- |
| S2-1 / L3-1 | Source 301, 433–443, 486–494: named 24-character cap precedes regex/Number; Node accepts decimal boundaries and rejects overlong fields/full-decimal subnormal. Bounded regex path reviewed statically. | Fixed |
| S2-2 / L3-2 | Source 327, 549–551, 814–835: all eight result fields reject Infinity/NaN/-Infinity; Node mocked render hides results, clears splits and summary, sets error and skips rendering. | Fixed |

No new findings in the fixed security blocks. Tests passed; system-temp script deleted. No source edits, browser or network checks.
CLEAN
