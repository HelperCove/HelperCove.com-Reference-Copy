# Fixes — break-even-calculator (batch-37 Step 3 FIXER / DEPENDENT_REVIEW)

- L3-1 / S2-1 (Med): removed `MAX_RESULT`, `MSG.resultTooLarge` and the cap check in `[SEC:compute-all]`; the finite check stays; added `digitsOf()` in `[SEC:format]` so huge results print as plain digits. Node: F=999999999999, p=100000000000, v=99999999999 -> ok, units 999,999,999,999.00, revenue $99,999,999,999,900,000,000,000.00 (matches S2-1 expected). F=999999999999, p=0.000001, v=0 -> ok, revenue $999,999,999,999.00, whole units 999,999,999,999,000,000. `runSelfTests()` 10 passed, 0 failed. Fixed.
- L3-2 (Low): whole units 0 for exact units below 1e-9; spec fixes `ceil(U - 1e-9)`. Accepted (spec rule).
- L3-3 (Low): spec URL/hub (work-and-business) differs from brief (money-and-insurance, Money band). Accepted (brief is current routing; not a source defect).
- S2-2 / L3-4 (Low): build report tag table omits the 20 `[SEC:]` anchors. Accepted: build report is not edited in this step; the anchors in the page are correct (Grep confirmed 20). Report owner may add them.
- Note: the tag table entries `[LIMIT] 284 MAX_RESULT` is now stale (cap removed); build report not edited.
