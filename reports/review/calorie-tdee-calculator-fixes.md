# Fixes: calorie-tdee-calculator (batch-06, Step 3 FIXER, Claude Sonnet)
No source edits. Shared-file changes: none needed.

- S2-1 (Low): Fixed by documentation. The builder report is not edited; the full [SEC:] anchor map of `src/calorie-tdee-calculator.html` (line numbers checked with Grep) is below. Fixed.
- L3-1 (Low): Same as S2-1; the build report tag table is correct for the 14 risk tags it lists. Accepted (covered by the map below).
- L3-2 (Low): Errors show on the first chip click. Matches the live tool; the inputs are plain text and nothing is lost. Accepted.
- L3-3 (Low): `aria-labelledby` on a div without a role (line 218). The h2 still names the section. Accepted; can be tidied in a later pass.
- L3-4 (Low): Escape resets the form; the brief says keep shortcuts. Accepted.

## [SEC:] anchor map (27)
messages 297 | constants 349 | limits 369 | format-message 382 | parse-input 402 | blank-check 423 | activity-lookup 457 | validate-age 471 | validate-weight 489 | validate-height 515 | validate-adjustment 548 | validate 566 | compute 611 | estimate 654 | format 674 | breakdown 689 | summary 727 | theme 758 | web-only 807 | controller 820 | state 821 | render 942 | copy 1051 | export 1119 | events-inputs 1160 | events-actions 1178 | init 1191
