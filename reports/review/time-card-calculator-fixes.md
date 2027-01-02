# Fixes — time-card-calculator (batch-38, Step 3 FIXER)

- L3-1 | Low | `const otMin` changed to `let` in computeWeek (unreachable clamp on the next line would have thrown). Node run of all cases below still passes. Fixed.
- L3-2 | Low | Two-shift day cap / overlap not checked. Spec is silent; values are shown as typed. Accepted.
- S2-1 | Med | payTotal now rounds once from the unrounded regular + overtime products (spec: round to cents at the end). Regular and OT lines still round on their own. Node: 00:00-00:02, threshold 1/60 h, x1, rate $1 -> total $0.03 (was $0.04), regular $0.02, OT $0.02. Fixed.
- S2-2 | Med | Rate cap 100000 and whole-minute 0-1440 break are named [LIMIT] constants with field messages (MAX_RATE, MAX_BREAK_MIN, MSG.rateBad, MSG.breakBad); they are defensive input limits, not a formula change, and the spec does not set a cap. Not patched. Accepted. Spec owner may amend the spec if a higher rate or a decimal break is wanted.

Node on changed code (Zone 3 extracted from the page; temp script in the system temp folder, could not be deleted by this session because of path permission, please remove `tcc_t.js` from the user Temp folder):
- Test 1+2 (rate $20): total 39.5 h, OT 0, pay $790.00 - PASS
- Test 3 (45 h, 40 threshold, x1.5, $20): regular 40, OT 5, pay $950.00 - PASS
- Test 5+10 (09:00-17:10, break 30, round 15, rate $20.55): 7.75 h, $159.26 - PASS
- Test 9 (daily OT on): total 46, OT 6, regular 40 - PASS
- Threshold 0, 4 h at $10: OT 4 h, pay $60.00 - PASS

No shared change needed.
