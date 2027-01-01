# home-affordability-calculator — Step 3 lead review (Claude Sonnet, BLIND_AUDIT)

Read: brief, spec, build report, page lines 315-974 plus grep of head/markup. Security report not opened before this was written.

Spec match: inputs/defaults, ranges, messages, formulas, rounding, SEO title/description, CSP (P0 exact), no sinks/storage/network all match. PMI cutoff follows the spec prose and worked case 6 (build [ASSUME] is right). Tag table lists all 21 [SEC:] anchors.

| ID | Sev | Where | Problem | Fix | Status |
| :-- | :-: | :-- | :-- | :-- | :-: |
| L3-1 | Med | [SEC:compute-pi] 411 | A tiny positive rate (e.g. 1e-18) makes 1+r equal 1, so the divisor is 0 and P&I is NaN/Infinity; the solver still returns ok with NaN figures | When r is so small that 1+r === 1 (or the divisor is not positive) use the r=0 branch L/n; also reject a non-finite result in the solver | Open |
| L3-2 | Med | [SEC:validate] 560, [SEC:round] 510 | Huge finite down payment or income (1e307) overflows value*100 in roundCents and formatMoney shows $Infinity/NaN | Cap down payment, income, debts, insurance and HOA at a named MONEY_MAX (1e12) with a message | Open |
| L3-3 | Low | [SEC:events-form] 887 | input and change both fire calculate (double solve per edit); harmless (100-step search) | Accept | Open |

Not verified: no browser run (layout, themes, 320 px, contrast, copy, file:// mode).
