# Fixes — smart-quotes-dashes-normalizer (Step 3 FIXER)

- L3-1 (Low, [SEC:download]): added `MSG.downloadFail` in [SEC:messages] and used it in `handleDownload`; verified by reading the edited lines only (no run). Fixed.
- L3-2 (Low, [SEC:events-input]): no change. Escape-clears is the builder's documented [DECISION] and the status line says "Cleared." Accepted.
- S2 security: no findings, nothing to fix. Build report tag table is correct (lines match; 18 anchors).
