# ratio-calculator — fixes (Step 3 FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2026-12-27)
No High or Medium findings, so src/ratio-calculator.html was not edited.
- S2-1 (Low): Accepted. Parsing is linear and BigInt operands stay capped at 12 digits + 6 decimals; the risk is a slow paste on one local tab only. Adding a raw-length constant, MSG entry and maxlength on 9 fields would change messages and fields for little gain. Re-offer to Step 5 QA if a long paste lags.
- L3-1 (Low): Accepted. Escape resets is the documented template shortcut; shortcuts must be kept.
- L3-2 (Low): Accepted. CSSOM style on the temporary textarea is not blocked by the P0 CSP.
- L3-3 (Low): Accepted. Redundant Number() finite guard is harmless and is the [SECURITY] tag in the build report.
- L3-4 (Low): Accepted. Build report tag table lists hotspots, not all 27 [SEC:] anchors (security report agrees). Build report must not be edited here; the anchors themselves all exist in the page (Grep).
Shared-file needs: none.
