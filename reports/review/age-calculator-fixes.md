# age-calculator fixes (Step 3 FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2026-12-26)
Security report merged: CLEAN, no findings. No source edit made; `src/age-calculator.html` unchanged.
- L3-1 (Low): Accepted. The first-load empty-birth-date message is the live tool's behaviour; messages must stay.
- L3-2 (Low): Accepted. Double announcement is minor; the status region is the intended one and removing the card region would hide the result from screen readers.
- L3-3 (Low): Accepted. Escape reset is a kept shortcut (brief rule: keep shortcuts).
- L3-4 (Low): Accepted. Parent function JSDoc already covers the small callbacks.
Note for Step 4/5: the build tag table lines for [SECURITY] render/copy are off by 3 (589/667); no shared-file change needed.
