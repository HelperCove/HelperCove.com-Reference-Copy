# Lead review — mortgage-payoff-calculator (Step 3 REVIEWER / BLIND_AUDIT, Claude Sonnet, 2027-01-01)

Read: spec, build report, page lines 365-704 and 1007-1036, Grep of sinks/CSP/title/description. Security report not opened before this file was written.
Not run: browser, contrast and 320/768/1280 px checks (UNVERIFIED here; build report claims them).

Checks that pass by reading: CSP is P0 (connect-src 'none'); no innerHTML/outerHTML/eval/new Function/storage/fetch; title and meta description match the spec; formulas (r = annual/1200, P = B*r/(1-(1+r)^-n), 0% = B/n), simulation, cap 1,200, UTC payoff date, exact "Payment does not cover monthly interest" text; all 20 SEC anchors exist.

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:compute-payment] 452 | `1 - Math.pow(1+r,-n)` cancels to 0 for a tiny positive rate (e.g. 1e-13 %), so payment is Infinity/NaN and the user sees "Payment does not cover monthly interest" for valid input. | Compute the denominator with `-Math.expm1(-n*Math.log1p(r))`. | Open |
| L3-2 | Med | [SEC:validate] 542-552 | Spec says total term 1-50 years. Code accepts 0 years + 1-11 months (term >= 1 month); message says "1 to 50 years". | Reject term < 12 months with MSG.termInvalid; add MIN_TERM_MONTHS constant. | Open |
| L3-3 | Low | [SEC:constants] 375-379, 572 | Limits not in the spec (rate <= 100%, balance <= 1e12, start year 1900-2200) are invented; harmless guards. | Accept; keep as documented [LIMIT] values. | Open |
| L3-4 | Low | build report tag table | Table lists tag lines only, not the 20 [SEC:] anchors. Not a source defect. | Accept; do not edit the build report. | Open |

After merge with the security report (S2-1 to S2-4 = L3-1 to L3-4): L3-1 Fixed, L3-2 Fixed, L3-3 Accepted, L3-4 Accepted. Spec cases 1-8 re-run after fixes: all match.
