# jwt-decoder — Step 3 lead review (REVIEWER / BLIND_AUDIT, Claude Sonnet)

Written before opening the security report. Read: spec, build report, page L286-667 (Zone 3) and L740-1051 (render, verify, copy, events), CSP/title/description lines. Not run: browser, contrast, 320 px.

Spec match: the three error texts, 16 KB limit, Bearer/whitespace stripping, object-only header/payload, claimStatus (exp<=now expired, nbf>now, iat>now+300), HS256/384/512 via WebCrypto, alg none never valid, title, description and MSG strings all match. Anchors in the page: 20 (build report says 19 but its index lists 20).

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:verify-ui] L836-885 | `runVerify` drops stale results only by `seq`, which changes on decode, not on secret edits. A slow verify for an old secret could overwrite the badge after the secret is changed or emptied. | Bump `decodeState.seq` at the start of `applyVerification`. | Open |
| L3-2 | Low | [SEC:claims-table] L597 | A millisecond-sized `exp` gives a status like `valid (in 20000000 days)` while the banner says far future. | Use `valid (far future)` when the gap is above `LIMITS.FAR_FUTURE_SEC`. | Open |
| L3-3 | Low | build report | Says 19 anchors; the page has 20. Report wording, not a source defect. | Accept; do not edit the builder report. | Open |

No High or Medium findings. No innerHTML/eval/storage/network found in the blocks read.
