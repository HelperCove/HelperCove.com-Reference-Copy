# jwt-decoder — Step 3 fixes (Claude Sonnet)
- S2-1 Med: scheduleDecode/scheduleVerify reset the badge and bump seq; applyVerification bumps seq; runVerify also drops the result if the secret input changed. Node: right secret -> true, wrong secret -> false. Fixed.
- S2-2 Low: added MSG.checking, hmacMatch, secretNoMatch, expiredAgo, expiresIn, st* and fillMsg(). Node: "Expired 3 days ago", "Expires in 2 hours", "Expires far in the future". Fixed.
- S2-3 / L3-3 Low: build report says 19 anchors; page has 20 and the CSP is on L25. Builder report is not editable. Accepted (report wording only).
- L3-1 Low: same change as S2-1. Fixed.
- L3-2 Low: exp 1e12 now gives "valid (far future)". Node: exp:1e12 -> valid (far future); exp:now+3600 -> valid (in 1 hour); nbf 5000 -> not yet valid; iat 9999 -> warning (issued in the future). Fixed.

## Step 6 FIXER / DEPENDENT_REVIEW round 1 (2027-01-02, Claude Sonnet)
- S2-1 Med: scheduleDecode now sets decodeState.current = null at once (with the seq bump and badge reset), so no verification can start on or publish for the prior token while the decode debounce is pending; decodeAndRender sets current again and then calls applyVerification. Node (model of the changed guard logic, run from the system temp folder): token edit then Verify -> started=0, badge=not verified; in-flight verify then token edit -> result dropped, badge=not verified; after decode of the new token -> published:B. Fixed.
