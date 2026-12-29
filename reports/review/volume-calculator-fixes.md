# Fixes — volume-calculator (Step 3 FIXER / DEPENDENT_REVIEW), batch-20

Security report: CLEAN, no findings. Lead report: 0 High, 0 Med, 2 Low. `src/volume-calculator.html` not edited. No shared change needed.

- L3-1 (Low): Escape reset while typing is a documented [DECISION] and matches the template shortcut. Verified by source read. Accepted.
- L3-2 (Low): the copy fallback does not restore focus; it only runs when the Clipboard API is blocked. Verified by source read. Accepted.
