# Lead review — time-card-calculator (batch-38, Step 3 REVIEWER, blind)

Read: spec, build report tag table, Zone 3 + Zone 4 (lines 268-992), head meta/SEO/FAQ/keep lines. Security report not opened yet.

Checked vs spec: inputs/defaults, 40 h / 1.5x presets, overnight wrap, equal = 0 + note, break clamp + warning, half-up rounding,
OT = max(weekly, daily), pay to cents, 10 spec cases (by reading), SEO title/description exact, 4 FAQs exact, OT note text present.
[SEC:] anchors: 15 in page, all 15 listed in the tag table at matching lines. JSDoc present on functions. CSP = P0 line.
No innerHTML/eval/storage/network in the script. Design B shell present (keep with Download + Inspect, data-web-only hidden on file://).

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:compute] 512-514 | `const otMin` is reassigned on line 514 (`otMin = totalMin`). Branch is unreachable today (OT never exceeds total), but if ever hit it throws TypeError in strict mode. | Declare with `let`. | Fixed |
| L3-2 | Low | [SEC:compute] computeDay 397-398 | Two-shift day sum is capped at 2878 min (MAX_SHIFT_MIN x 2), which allows more than 24 h in one day; overlapping shifts are not checked. Spec only caps one shift at 23:59. | Accept: spec is silent on overlap; user data, shown as typed. | Accepted |

Not findings: the tag table matches the page; rounding before break vs after break gives the same result for test 5 (465 min).
