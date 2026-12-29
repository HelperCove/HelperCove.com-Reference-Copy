# Fixes — board-foot-calculator (batch-21, Step 3 FIXER / DEPENDENT_REVIEW, Claude Sonnet)

No High or Medium findings. No source edits made. All Low findings Accepted.

- L3-1: Accepted. Comment placement/indent only; text is true for the parse block.
- L3-2: Accepted. Comment placement only; buildCopyText output is plain text, confirmed by its own anchor.
- L3-3: Accepted. Build tag table line numbers do not match the function they describe (479, 564, 728, 1002, 1065, 1198, 1255). Build report is not editable here; Step 9 should rely on the [SEC:] anchors.
- L3-4: Accepted. Display formatting uses toLocaleString("en-US"); no correctness effect.
- S2-1: Accepted. parseInt/parseFloat run only on strings already matched by anchored digit-only regexes, so no partial parse is possible and values are finite-checked. Number() swap gives no safety gain.
- S2-2: Accepted. Quantity text limit 20 and waste ceiling 100 are literals in one place each; Low, no behaviour risk.
- S2-3: Accepted/resolved by the anchor list: 34 anchors, constants 323, messages 350-462, parse 494-563, compute 645-823, format 848, copy-text 911, copy-totals 954, dom-refs 1001, row-dom 1160, render-summary 1402, copy 1667, events 1780-1912, start 1924, theme 1931, web-only 1980.

Round 1 (Step 6): receipt invalid
- RECEIPT: Fixed. reports/board-foot-calculator.json steps.3_lead_fix was "FIXED 7", which fails the pattern ^(pending|OK|n/a|CLEAN|FAIL [0-9]+)( .*)?$. Changed to "OK 7 fixed". No source change.

Shared-file changes needed: none.
