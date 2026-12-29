# Dice Roller — Step 2 SECURITY / BLIND_AUDIT

Static audit: all 29 SEC anchors match the tag index. P0 meta L25 is exact; no automatic network/storage or dynamic-code/HTML sinks found.
DOM/SVG output uses textContent and fixed attributes (L480-543); count/type bounds cap rolls at six dice and total at 120.
Labels and keyboard wiring inspected (L159-200, L760-799); fixed download name at L211. No result copy/export, user regex or prototype merge.
Unit conversion and Intl.NumberFormat: N/A (small integer dice totals). Runtime behavior not tested.

| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:normalize-count]+L312; [SEC:normalize-sides]+L326 | parseInt accepts malformed numeric prefixes (e.g. count "3junk" becomes 3; sides "4junk" becomes 4), contrary to required Number() parsing and finite checks. | Use Number(raw), reject nonfinite/noninteger values to defaults, then retain count clamps and die-type allowlist. | Open |

Verdict: FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 1 (2026-12-27)

| ID | Where | Recheck | Status |
| --- | --- | --- | --- |
| S2-1 | [SEC:normalize-count]+L312-314; [SEC:normalize-sides]+L326-327 | Number conversion rejects numeric junk; blank guard, finite/integer count guard and sides allowlist preserve valid options and clamps. Node: 32 assertions passed against source functions using audited constant fixtures. | Fixed |

Scope: fixed security blocks only; no browser, receipt or broader security rerun. Source unchanged.
CLEAN
