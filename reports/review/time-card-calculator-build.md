# Build report — time-card-calculator (batch-38, Step 1)

- Step 1 builder: Freebuff subagent (SELF_SMOKE).

- File: `src/time-card-calculator.html` — 992 lines; raw 54,928 bytes; gzip 16,026 bytes.
- Zones: Zone 1 Y, Zone 2 Y, Zone 3 Y, Zone 4 Y. Functions: 30. [SEC:] anchors: 15.
- Built from spec `_team/specs/build/time-card-calculator.md` only (no live copy, no library).

## Tag table

| Line | Tag | Text |
|---:|---|---|
| 273 | [LIMIT] | all hard caps and defaults for the time card math live here |
| 274 | [ASSUME] | the 40 h / 1.5x defaults are US FLSA-style presets only; the user can change them |
| 311 | [SECURITY] | parses user time text with one strict regex; no eval and no Date parsing |
| 364 | [ASSUME] | overtime = max(weekly excess, daily excess sum), the simple rule named in the spec |
| 587 | [DECISION] | timesheet state lives in memory only; the page stores nothing on the device |
| 742 | [SECURITY] | every output text goes through textContent; user text is never parsed as HTML |

No `[TODO-REVIEW]` tags; no `[PERF]` tag (no loops over large data).

## [SEC:] anchors

constants@272, messages@291, parse-input@310, compute@363, export@547, state@586, render-grid@630,
events-grid@691, settings@725, render@741, reset@862, week-start@887, controller@905, theme@927, web-only@976.

## What was built vs the spec

- Inputs: 7-day grid Mon–Sun (week start Monday/Sunday selector), clock in/out, break minutes (blank = 0),
  Add/Remove split shift (max 2 shifts/day), "Fill weekdays with a 30 min break" button.
  Settings: overtime threshold (default 40, 0–168), multiplier (default 1.5, 1.00–3.00), daily overtime
  after 8 h/day checkbox, optional hourly rate, shift rounding None/5/6/15 minutes (half-up per shift).
- Outputs: per-day h:mm + decimal hours with flags; weekly total h:mm + decimal, regular hours, overtime
  hours; optional regular pay, overtime pay and total pay (2 dp, `$`); plain-text summary (Copy summary),
  Print (print stylesheet), Reset (confirm). Rows with no punches are ignored.
- Formulas as spec: overnight wrap (out ≤ in adds 1440, equal = 0 with note), break subtracted and clamped,
  break over shift = warning and 0, rounding `Math.round(minutes/step)*step`, OT = max(weekly, daily),
  pay rounded to cents with `Math.round((x+Number.EPSILON)*100)/100`.
- SEO title and meta description copied exactly from the spec. FAQs: all 4 spec questions on the page.
- [DECISION] Time inputs use `<input type="time">` (24-hour value; locale display). Break must be a whole
  number 0–1440 minutes. Threshold/multiplier/rate out of range show a field message and use the default
  (rate invalid hides the pay cards). Rounded shifts are capped at 1439 minutes.
- [IMPROVE] A `Fill weekdays with a 30 min break` button covers the spec's "Fill weekdays 30" quick action.

## Self-check done

- Node test of Zone 3 pure functions: all 10 spec test cases PASS plus edge cases (same start/end,
  threshold 0 = all OT, bad break, rate 0, rate 0.00 pay). Output: ALL PASS.
- Playwright load from `file://` (viewport 1024 and 320): test 1 gives 39:30 / 39.50 regular 39.50 OT 0;
  rate $20 gives $790.00; rounding 15 with rate $20.55 gives 7.75 h and $159.26; split shift 8.00 h;
  week start switch keeps the Monday value on Monday. 0 console errors, 0 external requests,
  no sideways scroll at 320 px, theme button toggles to dark.
- Static checks: P0 CSP meta line exact from `src/template-master.html`; no innerHTML/outerHTML/
  document.write/eval/new Function/localStorage/sessionStorage/fetch/XHR/cookie; `node --check` on the
  inline script passes.
