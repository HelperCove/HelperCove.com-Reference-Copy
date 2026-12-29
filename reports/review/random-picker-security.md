# Random picker — Step 2 SECURITY / BLIND_AUDIT
Model: Codex | Date: 2026-12-26 | Profile: P0
| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:to-csv] src/random-picker.html:767-768; [SEC:export] :1448 | Imported or pasted names beginning with formula prefixes reach CSV unchanged; a wheel winner `=1+1` exports as an active spreadsheet formula. CSV quoting alone does not neutralize formulas. | Neutralize spreadsheet formula prefixes (including leading control/whitespace variants) before CSV escaping; add a regression check. | Open |
| S2-2 | Low | [SEC:parse-range] src/random-picker.html:631-633 | Empty Min/Max strings become zero through Number(); clearing both bounds yields an accepted 0..0 range despite the documented blank-input rejection. | Reject empty/whitespace bounds before Number(), using MSG.numWhole; retain safe-integer checks. | Open |
Checks: P0 CSP at L25 matches the supplied profile; 50 unique SEC anchors match the report anchor inventory (the tag table itself lists risk tags).
Static review: no network/storage calls or prohibited HTML/evaluation sinks found; user values go to textContent, textarea values, canvas text, clipboard or local exports.
Limits: import 2 MB; typed list maxlength 200000; parsed list 10000 items; history 200; numbers 1000, safe-integer bounds and range cap; wheel rendering capped; regexes have no nested ambiguous repetition.
Prototype handling: own-property message substitution and null-prototype numeric seen set; no user-controlled object merging.
Labels, live status regions, native controls, arrow-key tabs and Escape guard inspected; fixed local export names and Blob URL revocation inspected.
Verification: isolated Node execution reproduced blank bounds -> {min:0,max:0,count:1,unique:true}, CSV -> Result\r\n=1+1; nonfinite numeric inputs rejected.
Scope: static audit plus isolated pure-function checks; browser, clipboard and spreadsheet execution not run. No unit conversions or Intl.NumberFormat used.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-26
- Scope: Step 3 diff and fixed security blocks only; source unchanged.
- S2-1: Fixed. [SEC:to-csv] src/random-picker.html:765-774. Formula prefixes (=, +, -, @), leading whitespace/control variants, plain integer preservation and comma/quote escaping checked.
- S2-2 / L3-1: Fixed. [SEC:parse-range] src/random-picker.html:631-642. Empty/whitespace bounds rejected; valid zero/negative bounds retained; nonfinite, fractional, unsafe and invalid count inputs rejected.
- Verification: 31 isolated Node assertions against the current source functions passed. Browser/spreadsheet execution and receipt validation not run; no receipt-only fix was listed.
- Remaining findings in rechecked scope: none. Next: Step 8 PR review.
CLEAN
