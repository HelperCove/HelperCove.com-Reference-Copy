# roofing-calculator — Step 3 lead review (Claude Sonnet, BLIND_AUDIT, written before the security report)

Read: build report, [SEC:constants] to [SEC:compute], [SEC:render], [SEC:form-read], [SEC:run]. Spec file is outside the allowed folders, so the brief digest and the build report numbers were the reference.

Checked OK: 32 unique anchors match the tag table; formulas (pitch factor, (L+2g)(W+2e) area, 100 ft²/square, ceil with 1e-9 guard), limits and MSG names match the brief; inputs via Number()+isFinite; textContent only; no storage or network in the blocks read; CSP line in the build report says L32 but the page has it at L25 (report note only, Accepted).

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:compute] L454-487, [SEC:run] L749 | Finite inputs such as length=width=1e308 or price=1e308 overflow area, squares, bundles or cost to Infinity/NaN; the page then shows "Infinity" and "Estimate updated". | Add a finite check on the computed result, new MSG.TOO_LARGE, show it as an error and clear results. No invented numeric caps. | Fixed |
| L3-2 | Low | build report L7 | CSP line reference L32 is wrong (actual L25). | Accept: builder report is not edited. | Accepted |

Not run by me: browser checks, contrast audit.
