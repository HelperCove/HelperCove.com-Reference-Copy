# Fixes: mortgage-refinance-calculator (Step 3 FIXER, Claude Sonnet, 2026-12-26)
Only `src/mortgage-refinance-calculator.html` was edited. Bash was unavailable, so no script ran; checks are by reading the code (UNVERIFIED by execution).
- L3-1 / S2-1 (Med) [SEC:payment]: payment now uses `P*r / -expm1(-n*log1p(r))`, with a principal/months fallback if the result is not finite. Same formula as before, so default figures are unchanged; a tiny rate no longer gives Infinity. JSDoc updated. Fixed.
- L3-2 / S2-2 (Med) [SEC:analyze] 868: not changed in code. Subtracting zero upfront cost for rolled loans would make break-even month 1 whenever the payment drops, which contradicts the prose, the live tool and the "break-even takes longer" rule. Net is defined as payment savings minus closing costs, so rolled figures are cautious. Added one sentence to the prose saying so. Accepted (disclosed). Open question for Step 9: whether to switch to a balance-based net in a later version.
- L3-3 (Low): `sr-only` changed to `sr` on the form h2 and table caption, so they are hidden as intended. Fixed.
- L3-4 (Low): JSDoc added to clearOne, showOne, copiedOk, copiedFail, hideOne, dropLink (the last two are now named functions). Fixed.
- L3-5 (Low): Accepted, matches live behavior.
- L3-6 (Low): Accepted, Blob URL revoke at once is the stated `[SECURITY]` decision; not tested outside Chromium.
Note: the build report tag-table line numbers are now off by about 5-60 lines after these edits; that report is not edited here.
