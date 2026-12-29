# Fixes: compound-interest-calculator (Step 3 FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2026-12-26)
- L3-1 / S2-1 (Med, [SEC:compute]): Fixed. `calculate` now runs whole months plus one prorated final month (interest only, no deposit); partial row label uses formatNum(months). Known by hand-trace: 10y/5%/monthly unchanged (frac 0); 0.01y gives about $10,004.99. Not run in node/browser.
- L3-2 / S2-2 (Low, build report tag table): Accepted. Build report is not in my edit scope; the page has 16 correct [SEC:] anchors (lines 246-660 before this edit). Shared/report fix: Step 1 builder note should list them and say 16.
- L3-3 (Low, [SEC:events-buttons]): Accepted. Escape reset is a stated shortcut; it only restores defaults.
- L3-4 (Low, [SEC:render-queue]): Accepted. Matches live copy; rate has no sensible default.
- L3-5 (Low, [SEC:format]): Accepted. Display rounding only; calculation uses the full value.
