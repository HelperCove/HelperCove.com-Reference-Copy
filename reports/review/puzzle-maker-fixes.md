# puzzle-maker — fixes log (Step 3 FIXER)

- S2-1 (Med): replaced `parseInt(x, 10)` with `Number(x)` at [SEC:compute-ws] L614, [SEC:parse-grid] L755, [SEC:events-cw] L1535. The existing `Number.isInteger` and range checks now reject "10junk", "5.9", NaN. Checked by reading the code; no browser run. Fixed.
- S2-2 (Low): the build tag table lists LIMIT/SECURITY comments, not all anchors. Grep shows 24 `[SEC:]` anchors (L340 constants to L1678 init), matching the build report's count. The builder report is not edited by rule. Accepted.
- L3-1 (Low): `.trim()` shifts rows with leading spaces; matches the live tool. Accepted.
- L3-2 (Low): error text shows at most 24 chars of a line; bounded. Accepted.
