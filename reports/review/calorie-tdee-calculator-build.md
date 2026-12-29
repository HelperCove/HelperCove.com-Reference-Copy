# Build report: calorie-tdee-calculator (batch-06, Step 1)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE subagent), 2026-12-26. File: `src/calorie-tdee-calculator.html`, 1,198 lines, 64,293 bytes raw / 18,274 bytes gzip.

## Size and shape
- Zones: 1 receipt, 2 CSS + markup, 3 pure logic, 4 DOM controller (markers as in the template). CSP: exact P0 meta line.
- Functions: 40 named (17 in Zone 3, 23 in Zone 4) plus 10 inline event callbacks; each named function has a JSDoc header.
- [SEC:] anchors: 27, all unique.

## Tag table (line numbers in src file)
| Tag | Line | Note |
|---|---|---|
| [LIMIT] | 350 | exact unit conversions (NIST SP 811): lb, in, ft |
| [DECISION] | 354 | Mifflin-St Jeor sex constants +5 / -161 (PMID 2305711) |
| [DECISION] | 357 | five activity factors 1.2 / 1.375 / 1.55 / 1.725 / 1.9 |
| [ASSUME] | 358 | the user picks the activity row that matches a normal week |
| [LIMIT] | 366 | fixed download name DOWNLOAD_NAME |
| [LIMIT] | 370 | MAX_INPUT_LEN 16 before the plain-decimal regex |
| [LIMIT] | 372 | LIMITS: age 15-100, kg 20-500, lb 44-1102, cm 50-250, adjust -1000..1000 |
| [ASSUME] | 373 | the lb and cm ranges match each other |
| [SECURITY] | 403 | parseNumber: length cap, anchored regex, Number() only |
| [DECISION] | 631 | BMR of 0 or less is refused, not shown as a calorie number |
| [DECISION] | 638 | warnings inform only; they never change the numbers |
| [SECURITY] | 943 | render: textContent only |
| [SECURITY] | 1052 | copy: plain text only |
| [SECURITY] | 1120 | export: Blob plain text, fixed name, URL revoked |
| [TODO-REVIEW] | none | |

## Features vs live copy
- Kept: metric/imperial units, sex, age, weight, height (cm or ft + in), activity level (5 factors), goal adjustment (-1000..1000), results (goal target, TDEE, BMR, activity factor), warnings (under 18, target below BMR), breakdown line, copy results, reset, estimate-only note.
- Added: Download .txt with a fixed file name; copy falls back to a hidden textarea when the clipboard API is missing or refuses.
- Dropped: ads, tracking, JSON-LD, shared site header/footer, service worker; FAQ is plain prose questions.
- Behavior change (guard): with extreme but valid inputs (for example woman, 100 y, 20 kg, 50 cm) BMR is 0 or less; the page shows an error message instead of a negative calorie figure.
- Error text: all user-facing messages are in the MSG object with {name} placeholders filled by fillMessage().

## Self-check done
- Static script on a copy outside the repo: CSP meta line once, no banned API text (HTML injection, storage, network, eval), no template placeholders, 27 unique [SEC:] anchors, all zone markers present, JSDoc close above every named function.
- Node on the extracted Zone 3 logic: all checks passed, 0 failures. Cases: worked example (man, 30, 80 kg, 180 cm, moderate, -500 -> 1,780 / 2,759 / 2,259), woman 30 / 60 kg / 165 cm / sedentary (1,320 / 1,584 / 1,584), half-up rounding (1,673.75 -> 1,674; 2,008.5 -> 2,009), imperial equivalence (176.37 lb, 5 ft 10.87 in -> same results), big 5 inputs (empty, huge, negative, letters, exponent), range boundaries, under-18 and below-BMR warnings, bmrNonPositive and targetBelowZero errors, summary/breakdown/result text.
- Not run here: browser/Playwright checks and the repo gate (the router runs the gate after the build).

## Notes
- [IMPROVE] Step 4/5: run the live test cases in a real browser and confirm copy, download, Escape reset and both themes at 320/768/1280 px.
- [DECISION] Rounding uses `Math.floor(x + 0.5 + 1e-9)` to match the live tool.
- [DECISION] The hidden copy fallback uses document.execCommand("copy"), the only option when navigator.clipboard is missing on file:// pages.
