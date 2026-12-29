# signature-generator fixes (Step 3 FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2026-12-26)

- S2-1 (Low, [SEC:events-draw] 1013): onPointerDown guard now `state.strokes.length >= MAX_STROKES || state.pointCount >= MAX_POINTS`, so a new stroke cannot start at 12,000 points and shows MSG.limitHit. Verified by reading the edited block (one-line change; JSDoc EDGE still true). Browser run not done. Fixed.
- L3-1 (Low, [SEC:export-png] 1124): blob URL revoked at next save only. Accepted: one small blob; revoking right after click can cancel the download.
- L3-2 (Low, [SEC:copy-summary] 1210): fallback textarea uses CSSOM inline style. Accepted: not blocked by the P0 CSP; element is removed at once.
- Build report tag table: accurate (35 anchors match Grep). Shared changes needed: none.
