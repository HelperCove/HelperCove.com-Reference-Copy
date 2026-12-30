# stair-calculator — lead review (Step 3 REVIEWER / BLIND_AUDIT, Claude Sonnet, 2026-12-30)

Read: brief, spec, build report, page lines 260-872 (all Zone 3 and Zone 4). 19 `[SEC:]` anchors found by Grep; the tag table lists the 6 tags, all at the right lines. Not run: browser, Design B visual checks (CSS not read).

Checked OK: CSP exact P0; title and meta description match the spec; formulas (n, riser, treads, run, angle, comfort) match the spec; EPS 1e-9; limits per unit match; number pattern strict, Number() plus isFinite; half-up rounding via BigInt; textContent only; no storage or network; JSDoc on each function; web-only items hidden on file://; hue-home body class.

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:constants] 286 | Spec test 7 (metric 270 / 19.7 / 25) expects "within range" at 63.57 cm, but the spec's own metric range is 61–63.5 cm. The page follows the range, so it shows "outside". The spec contradicts itself. | Keep the range constant (stated twice in the spec, and 24–25 in = 60.96–63.5 cm). Do not widen the range to fit one row. The owner should correct test row 7 to "outside". | Accepted |
| L3-2 | Low | [SEC:events-input] 805 | Escape anywhere on the page resets all fields, even while typing. The spec names no shortcut, so a stray Escape can discard input. | Not a spec item and not harmful (defaults are one click away). Leave. | Accepted |
| L3-3 | Low | [SEC:render-queue] 640 | Anchor name says "queue" but the block holds clearResult and recalc; there is no queue. Naming only. | Leave; renaming risks the anchor check. | Accepted |
