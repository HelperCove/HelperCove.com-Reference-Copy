# Fixes — angle-converter (batch-17 Step 3)

- S2-1 | Med | [SEC:parse-input] | Added one line after the isFinite check: if Number(text) is 0 and the text before e/E has a digit 1-9, return MSG.outOfRange. Checked by static read only (no run). Genuine 0, -0 and 0e5 pass. Fixed.
- L3-1 | Low | [SEC:compute] | Repeated convert() calls per render over 8 fixed rows; no change. Accepted.
- Build report tag table: correct (21 anchors); line numbers after L402 shift by +1 from the fix.
- No shared-file changes needed.
