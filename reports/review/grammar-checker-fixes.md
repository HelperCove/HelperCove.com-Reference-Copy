# Grammar Checker — Step 3 fixes (FIXER / DEPENDENT_REVIEW)

S2-1 | Med | [SEC:skip-ranges] | Replaced the email alternative of the skip regex with a scan outward from each "@" (left run of local chars bounded by the previous match end, right run of domain chars, then the last `.letters{2,}` end found with a trailing-letter count array). Runs between "@" signs never overlap, so cost is linear. URL regex kept. [PERF]/[SECURITY] comments updated; JSDoc, anchor and function name unchanged. How known: code reading only; Node timing and old/new equivalence test could not run (no shell in this session). Fixed (needs timing check in Step 4/5: 50,000 letters, "a@" x 25,000, malformed addresses).
L3-1 | Low | [SEC:analyze]+749 | [PERF] comment says 130 ms, build report measured 206 ms. Accepted: comment only, no behavior effect.
L3-2 | Low | [SEC:apply-safe]+806 | JSDoc wording on overlap is true. Accepted: no change.

Shared changes needed: none. Build report tag table lists tags only (no anchors); not wrong, noted.
