# Step 2 SECURITY / BLIND_AUDIT — Codex — 2026-12-26
Scope: full src/json-formatter-validator.html; brief facts/rules and build tag table only.
| ID | Severity | Location | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:compute]+648,652; [SEC:constants]+199 | Input cap does not bound nesting or pretty-output expansion; stringify throws uncaught on deep valid JSON, aborting the handler. | Enforce named nesting/output budgets before serialization, catch serialization failures, and return structured errors using MSG. | Open |
| S2-2 | Low | [SEC:constants]+197 through [SEC:web-only]+941 | Build tag table omits all 16 SEC anchors and summary incorrectly claims 20; scoped review map is incomplete. | List all 16 actual anchors and correct the count in the build report. | Open |
Evidence: extracted pure logic executed locally in Node; depth 1,000 uses 2,001 input characters and emits 4,004,001 characters; depth 10,000 throws RangeError.
Oversize nonempty input rejected; parsed __proto__ remains plain data (no merge/assignment sinks).
CSP matches supplied exact P0 policy; no network/storage APIs, eval/new Function, HTML insertion or document.write found.
User text reaches textContent/textarea.value, clipboard write and local Blob only; fixed download name/MIME; native keyboard buttons, input label and live status wired.
Hints/scanner reviewed for bounded progress and regex backtracking; no ReDoS found. Number inputs/unit formulas N/A; count formatting uses Number, finite checks and fixed-locale Intl.NumberFormat.
Limits/messages are named constants; buildError line/column conversion lacks explicit finite checks at 582, but values originate from engine-generated positions bounded by capped input (no demonstrated exploit).
Browser interaction not run; labels, events, stale guards, theme and file-only wiring inspected statically. Source unchanged; fixes deferred to Step 3.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-26
Scope: fixed [SEC:constants]+202-204, [SEC:messages]+222-224 and [SEC:compute]+650-690 only; local Node execution of extracted pure logic, no browser run.
| ID | Severity | Location | Problem | Required correction | Current status |
|---|---|---|---|---|---|
| S2-1 / L3-1 | Med | [SEC:compute]+651,676-681,684-688 | Output-size estimate counts original numeric spelling; stringify expands exponent numbers, bypassing MAX_OUTPUT_CHARS. Minify has no size check either. | Account conservatively for serialized numeric lengths before allocating output, enforce the named cap for both serialization modes, and test numeric expansion. | Open |
Reproduction: '[' + Array(800000).fill('1e20').join(',') + ']' is 4,000,001 characters; measureStructure(input,4).size = 8,000,006; runJson(input,'pretty4') succeeds with 21,600,002 output characters despite cap 20,000,000.
Confirmed working: pretty4 depth 512 succeeds; depths 513/1000/10000 return structured depth errors; Validate succeeds at each depth; Minify completes without uncaught errors (engine-dependent deep stringify failure is caught).
Indent-expansion input at depth 401 with 15,000 zero elements is blocked by the size guard. Forced stringify RangeError returns MSG.stringifyFail for both pretty and minify.
S2-2 / L3-2 remains Accepted from Step 3; no fix claimed and no re-audit of the build report. No source edits; S2-1 reopened because the budget remains bypassable.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2026-12-26
Scope: fixed [SEC:constants]+202-205 and [SEC:compute]+651-699 only, as named in the fix report; local Node pure-logic execution, no browser run.
| ID | Severity | Location | Problem | Required correction | Current status |
|---|---|---|---|---|---|
| S2-1 / L3-1 | Med | [SEC:compute]+656,668,684-695 | String contents are skipped without accounting for serialization expansion: raw unpaired surrogates become six-character Unicode escapes, bypassing both output budgets. | Include string/key escape expansion in conservative pre-serialization budgets for both modes; add raw unpaired-surrogate coverage. | Open |
Confirmed fixed: 800,000 x 1e20 input (4,000,001 characters) is rejected in pretty4 and minify; estimates are 28,000,006 pretty / 24,000,001 flat, above the 20,000,000 cap.
Remaining bypass: input = '"' + String.fromCharCode(0xD800).repeat(3400000) + '"'; length 3,400,002; both estimates 3,400,002; pretty4 and minify both succeed with 20,400,002 output characters, exceeding MAX_OUTPUT_CHARS.
Regression checks: normal small object succeeds in pretty2/pretty4/minify; depth 512 formats; depths 513 and 10,000 return structured pretty-depth errors; Validate and Minify succeed at tested depths on this Node engine.
S2-2 / L3-2 remains Accepted; no fixed block to recheck. No source edits; S2-1 remains Open because output budgeting still underestimates valid input.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 3 — Codex — 2026-12-26
Scope: fixed [SEC:compute]+651-705 and associated named budgets only; local Node pure-logic execution, no browser run.
| Finding | Location | Recheck result | Current status |
|---|---|---|---|
| S2-1 / L3-1 | [SEC:compute]+656-674,690-703 | String/key surrogate expansion is now included in both pre-serialization budgets; earlier numeric and nesting guards remain effective. | Fixed |
Prior bypass: 3,400,000 raw high-surrogate units in a JSON string (3,400,002 input characters) now estimate 20,400,002 characters and are rejected in pretty4 and minify before stringify.
Key coverage: 3,400,000 raw low-surrogate units in an object key are rejected in both modes (pretty estimate 20,400,016; flat 20,400,006).
Numeric regression: 800,000 x 1e20 is rejected in pretty4/minify (estimates 28,000,006 / 24,000,001). Depth 512 formats; 513/10000 return structured pretty-depth errors; Validate/Minify work at tested depths on this Node engine.
Twenty-one small-output checks passed across pretty2/pretty4/minify, covering normal JSON, raw high/low surrogates, paired surrogates, escaped Unicode, keys, quotes and backslashes; outputs match native stringify and estimates bound tested output lengths.
Forced stringify RangeError returns MSG.stringifyFail in both modes. Scan remains linear and nonrecursive; paired surrogates are deliberately overestimated, so the size budget may conservatively reject some inputs.
S2-2 / L3-2 remains Accepted from Step 3 and was not re-audited. No new findings in the fixed blocks; no source edits, network requests, commits or pushes.
CLEAN
