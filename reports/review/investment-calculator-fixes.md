# investment-calculator — Step 3 FIXER / DEPENDENT_REVIEW (Claude Sonnet, 2026-12-26)
- S2-1 (Med): [SEC:compute-goal] line 533. The annuity is now `expm1(n*log1p(i))/i * (1 + i*b)`, so tiny rates no longer collapse to 0. As i goes to 0 it approaches n, which matches the zero-rate branch (goal/months). Verified by algebra only. A shell was not available, so the run is UNVERIFIED and Step 5 QA should rerun the tiny-rate case. Fixed.
- S2-2 (Low): Accepted. Adding maxlength means editing Zone 2 markup, and the regex and Number() work is linear on a user's own typing, so there is no network or storage risk. Step 6 can add it if QA wants it.
- L3-1 (Low): Accepted. Wording edge case at goal 0 and starting 0; no change.
- L3-2 (Low): Accepted. The result is safe and the message is acceptable.
Shared changes needed: none.
