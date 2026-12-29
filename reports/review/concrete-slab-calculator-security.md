# Step 2 SECURITY / BLIND_AUDIT — concrete-slab-calculator
Model: Codex | Date: 2026-12-26 | Profile: P0
| ID | Severity | Location | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Low | [SEC:validate-form]+600-601,614-615 | Minimum length/width limit (0.01 ft) is repeated as a literal rather than a named constant. | Add a named minimum to LIMITS and use it in all four calls. | Open |
Read the complete source; all 32 SEC anchors match the build report inventory (its tag table separately lists risk tags).
Exact P0 meta confirmed at line 25; no executable network/storage sinks, dynamic evaluation, HTML injection or user-controlled property writes found.
[SEC:parse-decimal]+438-444: bounded decimal regex, Number conversion and finite checks; fixed select allowlist; bounded dimensions/counts.
[SEC:compute]+652-695: unit conversions, waste, bag ceilings, ready-mix steps and finite result guards reviewed.
[SEC:format]+706-749: finite guards and fixed en-US locale formatting; default costs and rounding checked.
[SEC:errors]+886-898, [SEC:render-results]+1009-1053: textContent output, invalid-state clearing and Copy disabling.
[SEC:copy]+1080-1098, [SEC:copy-fallback]+1129-1134: plain clipboard text only; fixed download filename at line 253.
Labels/aria at lines 149-217 and keyboard/event wiring at lines 1246-1296 reviewed; no browser run.
Validation: exact CSP assertion and targeted Node VM engine checks passed (rejected text/limits, default output, round/rect units).
Fixes: none. Runtime network, browser accessibility and themes remain UNVERIFIED.
Verdict: FAIL 1


## Step 7 SECURITY / RE_VERIFY — round 1
Model: Codex | Date: 2026-12-26 | Scope: fixed security blocks only.
| ID | Severity | Location | Recheck | Status |
|---|---|---|---|---|
| L3-1 / S2-1 | Low | [SEC:constants]+334; [SEC:validate-form]+601-602,615-616 | LIMITS.dimMinFt names the unchanged 0.01 ft minimum; all four calls use it. | Fixed |
Validation: scoped code read and Node assertions passed (frozen LIMITS, exact minimum, four references, no repeated literal in validate-form).
No new findings in scope. Fixes: none. Accepted, unchanged L3-2 excluded; no browser or broader audit rerun.
CLEAN
