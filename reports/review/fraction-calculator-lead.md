# Lead review — fraction-calculator (batch-17, Step 3 REVIEWER / BLIND_AUDIT, Claude Sonnet, 2026-12-27)

Read: Zone 3 + Zone 4 (lines 247-988, all 18 [SEC:] anchors, each matches the code). Written before opening the security report. Design B markup/CSS (lines 1-246) not re-read; no Design B finding raised from code read.

Rubric 1-7 (logic, inputs, output, DOM, events, notes, limits)
- Formulas: add/sub by common denominator, mul, div by inversion with sign fix; BigInt + gcd; half-up decimal via BigInt long division. Correct on every path read (neg whole, zero whole, div by zero, carry).
- Inputs: ASCII-digit regex, 6-digit limit, no Number(), no float; eval/new Function/innerHTML absent. Output via textContent only.
- Intl.NumberFormat only formats MAX_DEN in a message.
- No storage or network. Theme in memory. Anchors, JSDoc and tag table match (tag table lists tags, not all SEC anchors; all 18 anchors exist in code).

| ID | Sev | Where | Problem | Fix | Status |
| :-- | :-- | :-- | :-- | :-- | :-- |
| L3-1 | Low | [SEC:parse-input] line 382 | Negative-denominator check hardcodes `\d{1,6}` instead of MAX_DIGITS | Build the regex from MAX_DIGITS (same as S2-1) | Fixed |
| L3-2 | Low | [SEC:events-form] line 888 | Escape resets inputs anywhere on the page, including while typing; no confirm | Accepted: kept shortcut from template, matches the HelperCove tools | Accepted |

No High or Medium findings.
