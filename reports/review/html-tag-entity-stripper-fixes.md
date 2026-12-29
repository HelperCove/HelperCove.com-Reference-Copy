# Fixes — html-tag-entity-stripper (Step 3 FIXER, DEPENDENT_REVIEW)

- S2-1 / L3-1 (Med): [SEC:strip-parse] and [SEC:fallback-strip]. Replaced the lazy noscript regex (stripWithDom) and the comment, script, style, noscript and template regexes (fallbackStrip) with `dropBlocks` (+ helpers `lowerAscii`, `findBlockEnd`) using forward-only indexOf scans. An unclosed opener ends the scan, so work stays linear. Verified by code read only: no shell or browser was available in this session, so the near-cap timing and the output equality against the old regex are NOT run. Step 4/5 should run 400,000-character repeated `<noscript>` input and the existing strip smoke. Status: Fixed (unverified at runtime).
- Residual (Low, accepted): fallbackStrip lines using `<\/?[a-zA-Z][^>]*>` and the block-tag patterns can still rescan on many unclosed `<a`; they run only when DOMParser is missing or throws.
- L3-2 (Low): Escape clears without undo. Accepted: documented [DECISION] taken from the template.
- L3-3 (Low): "1 lines" wording. Accepted: fixed MSG suffix, changing it alters a tested string.
- Build report note: it lists 8 of the 26 `[SEC:]` anchors in its risk table; the code has all 26. Not edited (builder's file).
