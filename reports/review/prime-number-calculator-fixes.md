# Fixes — prime-number-calculator (batch-18, Step 3 FIXER, Claude Sonnet)

- L3-1 (Low): no change. `maxlength="40"` fits 16 digits plus separators; the too-big message still shows. Checked by static read of L146 and L282-292. Accepted.
- L3-2 (Low): no change. Escape = Reset is a documented added shortcut (build report). Checked by static read of L698. Accepted.
- Security report (Step 2): no findings, nothing to merge.
- Shared-file needs: none. Page not edited.
