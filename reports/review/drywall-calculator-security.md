# Drywall Calculator — Step 2 SECURITY / BLIND_AUDIT
Date: 2027-01-02 · Model: Codex · Fixes: none
| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:units-ui]+755-756,852-857; [SEC:convert]+503 | Unit switching rounds stored measurements/custom sheets to two decimals and may snap nearby custom sizes to presets; 12 ft becomes 3.66 m instead of 3.6576 m, changing geometry and potentially sheet counts. | Preserve converted numeric precision in fields and custom dimensions; restrict rounding to display and avoid replacing custom dimensions through approximate matching. | Open |
| S2-2 | Med | [SEC:compute]+539,576-599; [SEC:convert]+405,449 | Positive finite sheet dimensions can produce a zero/underflowed sheet area or non-finite sheet count/cost; validation checks inputs only, then returns ok:true, while formatters mask non-finite results as 0 or a dash. | Check computed sheet area, quotient, sheet count and cost for finite valid results; return a named validation message instead of publishing invalid results, preserving the specified formula. | Open |
| S2-3 | Med | [SEC:constants]+311-315; [SEC:compute]+542-546 | Measurement 10,000, openings 1,000,000 and price 1,000,000 caps are invented; the source spec defines positivity/sign checks and waste 0–30 but no such upper bounds. | Remove unsupported domain caps; validate arithmetic safety directly, or obtain an explicit spec amendment before imposing new limits. | Open |
Checks: exact P0 CSP at L25; all 19 SEC anchors indexed; Number()/finite input parsing; textContent DOM output; no executable text sinks, network/storage calls, dynamic property writes or unbounded regex; fixed download name and bounded plain-text clipboard summary.
Validation: Node executed actual Zone 3 code via stdin; spec cases 1–10 passed, including all four invalid case-10 values; conversion arithmetic confirmed 3.6576 m becomes 3.66 m in controller rounding. Derived arithmetic finding assessed statically.
Scope: static source/spec review and numerical checks; browser, screen-reader and contrast checks not run. Build report source locations are stale for CSP/zone boundaries (actual CSP L25); SEC anchor index matches.
Verdict: FAIL 3

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2027-01-02
Scope: Step 3 diff and round 1 fixed security blocks only; source unchanged. S2-3 remains Accepted from Step 3 and was not reopened or rechecked.
| ID | Severity | Where | Recheck result | Required correction | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:convert]+503; [SEC:units-ui]+753-762 | Two-decimal controller rounding removed; Node confirms 12 ft -> 3.6576 m and 4x10 -> custom 1.2192x3.048 m. Approximate preset matching remains: custom 1.20005x2.4 matches m1.2x2.4, then populateSheets overwrites the dimensions. | Preserve custom dimensions rather than replacing them through tolerance-based matching; verify a nearby custom size remains unchanged. | Open |
| S2-2 | Med | [SEC:compute]+578-580 | Node confirms zero computed sheet area is rejected and default 16 sheets/$240 remains correct. Static review shows cost is computed after the finite guard; raw cost and rounded cost are unchecked, so the original cost-overflow issue remains. | Validate raw sheet-count times price before rounding, and validate rounded cost before returning ok:true; retain the specified formula. | Open |
Validation: Node exercised actual changed functions with minimal DOM stubs; conversion, custom non-match and area guard assertions passed. First extraction omitted a closing brace and failed before execution; corrected extraction passed. Temporary test file deleted; final check ran via stdin. No browser or full-suite rerun.
FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2027-01-02
Scope: diff-r1 and fixed S2-1/L3-2 and S2-2 blocks only; no source edits. S2-3 remains Accepted, outside this recheck.
| ID | Severity | Where | Recheck evidence | Status |
|---|---|---|---|---|
| S2-1 / L3-2 | Med | [SEC:convert]+503 | Node: 1.20005x2.4 stays custom; exact 1.2x2.4 and float-noise 1.2+1e-12 match metric preset; imperial 4x8 matches. Tolerance reduced to 1e-9 for float noise. | Fixed |
| S2-2 | Med | [SEC:compute]+578-582 | Raw and rounded costs now checked before success. Node: 1e-150 and 1e-149 sheet dimensions with price 1e6 reject raw/rounding overflow; 1e-160 and 1e-200 dimensions reject count/area failures with MSG.errTooBig. | Fixed |
Regression: actual source functions return 16 sheets/$240 for the default room with price 15; blank price -> null cost, zero price -> 0 cost, openings 600 -> 0 sheets. All assertions passed.
Fix-note clarification: 13 sheets/$195 is not the spec default; independent default regression is 16/$240. No source defect found from that note.
Method: Node via stdin, no test files; no browser/full-suite rerun or receipt-only check. Gate re-stamping remains a separate workflow check.
CLEAN
