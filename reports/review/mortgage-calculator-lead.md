# Lead review - mortgage-calculator (batch-04, Step 3 REVIEWER / BLIND_AUDIT)
Reviewer: Claude Sonnet, 2026-12-26. Read: brief, build report, Zone 3 + Zone 4 JS (lines 278-803). Security report NOT opened while writing this. Not run: no browser, no node, no viewport/contrast check (Design B visual rows UNVERIFIED; Zone 1-2 markup/CSS not read).

Tag table check: 14 [SEC:] anchors by Grep (constants, messages, parse-number, parse-inputs, compute, format, state, render, render-queue, busy-ui, copy, events-inputs, theme, web-only) match the build report. JSDoc present on every function. No innerHTML/eval/storage/network in the JS read.

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:compute] 420-425 | Tiny positive rate (e.g. 0.0000001%): `pow - 1` loses precision, can be 0, giving Infinity/NaN payment and a false payoff. | Use `Math.expm1(n*Math.log1p(r))` for pow-1 and fall back to P/n if result is not finite. | Open |
| L3-2 | Med | [SEC:compute] 441-451 | Loop ends at n with a float residual balance (cap-size loans); payoff shown as complete though balance > 0. | On the last month (m === n) pay off the remaining balance. | Open |
| L3-3 | Low | [SEC:compute] 493 | "Total monthly payment" is P&I + escrow and leaves out the extra payment, while the savings box includes it. Could confuse. | Label/wording decision; no code change unless Step 2 agrees. | Open |
| L3-4 | Low | [SEC:render] 655 | Rate warning also set via validateInputs warnings which is unused (warnings array never rendered). Harmless duplicate. | Accept. | Open |
