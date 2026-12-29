# Fixes: concrete-slab-calculator (Step 3 FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2026-12-26)
- L3-1 / S2-1 (Low): added `LIMITS.dimMinFt = 0.01` at [SEC:constants] line 334 and used it in the four length/width calls in [SEC:validate-form] (lines 601-602, 615-616). Grep finds no other `0.01,` literal. Same value, so behavior is unchanged. Fixed.
- L3-2 (Low): theme code has no null guard on #themeBtn and #themeLabel. The shell always has both, and a missing id only breaks a broken shell. No edit. Accepted.
- No shared-file change needed. Build report tag table is correct (32 anchors, line numbers match). The [LIMIT] tag line numbers in it are now 1 line higher after line 334 only for lines after the new constant; the builder's report is left as written.
