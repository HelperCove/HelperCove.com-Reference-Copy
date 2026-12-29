# Step 2 SECURITY / BLIND_AUDIT — Codex — 2026-12-26
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:parse-number]+406-408 | No input length cap; adjacent digit repetitions in the decimal regex cause quadratic rejection work on long digit strings ending in a letter. Node probes: 4k/8k/16k digits took 43/144/470 ms; processing runs on the UI thread. | Add a named raw input length limit before replace/trim/regex, matching maxlength attributes and a MSG error; use a linear decimal validator. | Open |
| S2-2 | Med | [SEC:format]+477-489; [SEC:compute-model]+612-630 | Finite checks precede rounding, whose multiplication by 10 can overflow. Imperial weight consisting of 1 followed by 308 zeros is accepted; ordinary valid male measurements leave raw BMI/Deurenberg/lean finite but rounded lean becomes Infinity, reaching screen/copy/download. | Make rounding overflow safe and validate every final displayed/exported number after rounding; return a named MSG error for non-finite results. | Open |
| S2-3 | Med | [SEC:read-form]+799-803 | Feet and inches are combined without checking each field's min/max/step; no form validity check runs. Feet=5 and inches=24 yields an accepted 213.36 cm despite the declared 0–11 inch limit; negative/fractional feet can also bypass component constraints. | Validate both components with Number(), finite/range/step checks and named limits before combining; preserve documented optional blank handling and show the height error. | Open |
Checks: all 23 SEC anchors match the tag table; observed CSP matches the supplied P0 literal; no executable HTML sinks, eval/new Function, network/storage APIs or user-controlled object keys found; copy uses plain text and download uses the fixed MSG filename with revoked Blob URL.
Validation: static review of tagged script blocks plus targeted Node regex/rounding/component probes; browser and assistive-technology checks not run. No source changes.
Verdict: FAIL 3

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-26
| ID | Severity | Where | Recheck | Status |
| --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:constants]+334; [SEC:parse-number]+406-414 | 24-character cap precedes normalization/regex; Node probes reject 16k malformed digits, 309-digit weight, overlength and invalid syntax; valid boundary accepted. | Fixed |
| S2-2 | Med | [SEC:format]+482-496; [SEC:compute-model]+619-624 | Large finite values bypass x10 and compute checks rounded values; Node probes keep Number.MAX_VALUE and other finite extremes finite, reject Infinity and preserve ordinary rounding. | Fixed |
| S2-3 | Med | [SEC:read-form]+809-816 | Range/whole-feet fixes work, but inOk omits the existing inch step=0.5 check: ft=5/in=0.1 still produces 60.1 inches. Enforce half-inch increments using a named constant and route mismatches to the height error. | Open |
Scope: inspected only changed security blocks; targeted Node probes used inspected logic, not a full-page/browser integration run. Source unchanged. Current statuses supersede earlier closure claims.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2026-12-26
| ID | Severity | Where | Recheck | Status |
| --- | --- | --- | --- | --- |
| S2-3 | Med | [SEC:constants]+335; [SEC:read-form]+810-817 | Named INCH_STEP=0.5 enforced before combining height. 38 Node assertions against the extracted source block passed: 0.1/0.25 and invalid ranges/non-finite components rejected, all half-inch values 0-11 accepted, optional blanks preserved. | Fixed |
Scope: S2-3 only; S2-1/S2-2 retain round 1 Fixed status. Requested Step 3 diff predates this fix; current source was checked at the locations named by Fix #16. No source edits or browser/full-page checks.
CLEAN
