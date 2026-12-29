# Tip Calculator fixes (Step 3 FIXER / DEPENDENT_REVIEW) — Claude Sonnet, 2026-12-26
- L3-1 (High): added `[SEC:web-only]` IIFE `hideWebOnlyOnFile` (JSDoc, same logic as reviewed pages) at end of Zone 4; on file: hides `[data-web-only]` and removes brand/category href. Verified by reading the edit and the existing hide-rule pattern; no browser run (UNVERIFIED). Fixed.
- L3-2 (Low): unrendered template comment with `{{TOOL_SLUG_NO_AI}}` at line 109; no effect on behavior. Accepted, left for template owner.
- L3-3 (Low): `[SEC:export]` anchor holds only the [DECISION] note because the download is plain markup; note is true. Accepted.
- S2-1 (Low): build tag table lacks SEC anchors. The page's own `[SEC:` grep is the current truth (now 15 anchors incl. web-only); the build report is a Step 1 artifact outside this step's edit scope. Accepted.
- Shared change needed: none.
