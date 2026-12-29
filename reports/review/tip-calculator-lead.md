# Tip Calculator lead review (Step 3 REVIEWER / BLIND_AUDIT) — Claude Sonnet, 2026-12-26
Read: brief, build report, full src/tip-calculator.html (353 lines). Security report not opened until this was written. Static review only; no browser run (UNVERIFIED: 320/768/1280 layout, rendered contrast, file:// run).

Checked OK: CSP equals P0; no storage/network/innerHTML/eval; Number() + isFinite + bounds + integer party; badInput handled; formulas match live arithmetic (ceil guard, cent rounding); all 12 functions have JSDoc; 6 tag-table lines match source; labels/aria-describedby/aria-invalid/aria-live present; Escape/Enter wiring; theme button in memory only; shell order band > workspace > .keep > prose > footer with ledger link + 2 closed panels; hue-money, tokens only, no gradients/shadows/web fonts.

| ID | Sev | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| L3-1 | High | no anchor (should be [SEC:web-only], after [SEC:events-init]) | Saved copy from file? Nothing hides `[data-web-only]` (nav, Keep-a-copy box) and brand/category links stay live to index.html pages that do not exist beside a saved file. Brief requires hiding on file://. Other reviewed pages carry a `hideWebOnlyOnFile` block. | Add small `[SEC:web-only]` IIFE with JSDoc: on `file:` hide `[data-web-only]`, drop href from `.brand, a[data-category]`. | Open |
| L3-2 | Low | line 109 | Stale template comment with unfilled `{{TOOL_SLUG_NO_AI}}` placeholder. Harmless, not rendered. | Leave. | Open |
| L3-3 | Low | [SEC:export] line 335 | Anchor has only a [DECISION] note and no code (download is plain markup). Note is true but the anchor is empty. | Leave. | Open |
