# energy-converter — Step 3 lead findings (BLIND_AUDIT, Claude Sonnet, written before the security report)

Read: tag table, [SEC:] anchors (19, match Grep), Zone 3 and Zone 4 code (lines 305-915). Markup/CSS and Design B not re-rendered (no browser/shell in this session); build report self-checks taken as UNVERIFIED for Design B.

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:parse-input] 390-392 | Text like `1e-400` passes NUMBER_RE and Number() gives 0 (finite), so a non-zero entry is silently treated as 0. | Reject when the text has a non-zero digit in the mantissa but Number() is 0 (new MSG.underflow-style error). | Open |
| L3-2 | Med | [SEC:compute] 500-505 | `value * from.joules` can underflow to 0 (or lose precision as a denormal) for tiny value in a small unit although value/to.joules*from.joules is representable. | Use the divide-first path when base is 0 or subnormal for non-zero value. | Open |
| L3-3 | Low | [SEC:state] 678, [SEC:constants] 333 | UNIT_MAP is `{}`, so ids such as "constructor" pass the `!from` check. Ids come only from our own selects, so not reachable. | Accept (or Object.create(null)). | Open |
| L3-4 | Low | [SEC:events-keyboard] 819 | Escape resets from any focus, including an open select. Matches the page template; keep. | Accept. | Open |

Notes true: JSDoc present on all functions read; anchors match the tag table; textContent only; no storage/network in the code read.
