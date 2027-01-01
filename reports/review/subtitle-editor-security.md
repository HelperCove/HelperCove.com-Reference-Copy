# Step 2 SECURITY / BLIND_AUDIT — Subtitle Editor
Date: 2027-01-01 · Model: Codex · Fixes: none

| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Med | [SEC:constants]+287; build report tag table lines 10–33 | Required scope table lists risk tags but omits all 49 [SEC:] anchors; complete scoped security review cannot be established. | Supply all anchor ranges in the build report, then review the omitted blocks. | Open |
| S2-2 | Med | [SEC:count-chars]+550 | Unanchored /<[^>]*>/g can repeatedly scan the remaining text for unmatched opening brackets, giving quadratic work; analysis runs during import and each cue edit, and the 5 MB cap does not bound execution time. | Strip tags with a linear scan preserving unmatched literal text; verify malformed-tag handling and scaling. | Open |

Static checks: P0 meta present with connect-src 'none'; searched page for prohibited HTML/code sinks, network and storage APIs; no executable matches found. Reviewed scoped parser, constants, statistics, replacement, cue DOM, import caps and export round-trip/download blocks.
Limits: table coverage incomplete; remaining controller/markup/formula blocks and browser behavior UNVERIFIED. No runtime reproduction, browser run or network requests performed. No source edits.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2027-01-01
Scope: Step 3 diff, round 1 fixes, current countChars and parseShiftInput blocks only. Fixes: none.
| ID | Severity | Where | Recheck result | Required action | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Med | build report tag table; [SEC:constants]+287 | Retain report-only acceptance recorded in Steps 3/5; unchanged report not reread. | None for this scoped source recheck. | Accepted |
| S2-2 | Med | [SEC:count-chars]+550 | Revised matcher stops at another opening bracket; Node functional and bounded scaling checks succeeded. | None. | Fixed |
| L3-2 | Low | [SEC:actions-toolbar]+1551-1557 | Finite seconds 1e308 becomes Infinity after multiplication by 1000; current finite check precedes conversion. | Check converted milliseconds for finiteness; reject or clamp consistently with the spec before returning delta. | Open |
Node on extracted current functions: Hello <b>VTT</b> -> 9; a<b -> 3; a CRLF b -> 2. Opening brackets: 1 MiB -> 5.57 ms, 5 MiB -> 22.75 ms, exact lengths preserved.
Shift: 1.5 -> 1500; -2 -> -2000; 1.5abc / empty / 0 -> null; 1e308 -> Infinity. No downstream corruption asserted or tested.
Temporary test script deleted. No source changes, network requests or browser run; this is a scoped recheck, not a new full audit. Receipt-only condition does not apply.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2027-01-01
Scope: subtitle-editor-diff-r1.md, latest fixes tail and current parseShiftInput only. Fixes: none.
| ID | Severity | Where | Recheck result | Status |
| :--- | :--- | :--- | :--- | :--- |
| L3-2 | Low | [SEC:actions-toolbar]+1550-1561 | Milliseconds checked after conversion; overflow maps to signed MAX_MS and finite values clamp to the same bounds. Node: 14 checks passed. | Fixed |
Node results: 1.5 -> 1500; -2 -> -2000; 1.5abc / empty / whitespace / 0 / Infinity / NaN -> null; 1e308 / 5000000 -> 3599999999; -1e308 / -5000000 -> -3599999999; +/-3599999.999 -> +/-3599999999. Every numeric result finite and bounded.
Previous S2-1 Accepted and S2-2 Fixed resolutions retained; unchanged blocks not reread. Temporary script deleted; no source edits, browser run or network requests. Receipt-only condition did not apply. No open findings remain from the scoped rechecks.
CLEAN
