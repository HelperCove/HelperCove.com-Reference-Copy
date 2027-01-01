# Step 2 SECURITY / BLIND_AUDIT — Time Card Calculator

Static review: all 15 SEC anchors match the build table; P0 CSP has connect-src 'none'.
No network/storage APIs, HTML injection sinks, dynamic code execution or user-controlled object keys found.
Time regex is bounded; Number/finite checks and fixed grid size constrain arithmetic; controls use native labels/buttons.

| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:compute]+520-525 | Total pay adds rounded components rather than rounding combined raw pay at the end. Node: 00:00–00:02, threshold 1/60 h, multiplier 1, rate $1 returns $0.04; spec formula returns $0.03. | Round total from combined unrounded products once. | Open |
| S2-2 | Med | [SEC:constants]+284-285; [SEC:compute]+418-420,494 | Invented rate cap 100000 and whole-minute/1440 break restrictions reject values the spec does not prohibit, e.g. rate 100001 or break 0.5. | Follow spec validation or obtain an explicit spec amendment for these restrictions. | Open |

Verification: actual Zone 3 functions executed in Node reproduced S2-1; regular 0.02 + overtime 0.02 gives 0.04 versus expected 0.03.
Source unchanged. Browser behavior and full spec test suite were not rerun.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2027-01-01
- Scope: Step 3 diff and actual [SEC:compute] lines 512-531; no source edits.
- S2-1: Fixed. Node executed changed block: 2 minutes, threshold 1/60 h, multiplier 1, rate $1 -> total $0.03 (regular $0.02; OT $0.02), matching rounding once at the end.
- L3-1: Fixed. Mutable otMin clamps synthetic daily OT 120 minutes to total 60 without exception; pay $1.50.
- Regression assertions: weekly OT $950; daily OT $980; threshold zero $60; no rate $0. All passed.
- S2-2: Previously Accepted in Step 3 and QA; unchanged limits were outside this fixed-block recheck. Acceptance retained, not represented as a source fix.
- No receipt-only fix was listed. No browser or full-page audit rerun; tests ran through Node stdin and created no script files.
CLEAN
