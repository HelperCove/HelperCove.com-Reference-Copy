# Fixes — sod-calculator (Step 3)

- S2-1: added MAX_INPUT_CHARS = 40 check before normalising and made the number regex linear in `parseNumber`. Checked by reading the edit only. Fixed.
- S2-2: `computeSod` returns a price error (MSG.priceHuge) when pieces x price is not finite; no price cap added. Checked by reading the edit only. Fixed.
- L3-1: Escape resets from anywhere; matches JSDoc and spec. Accepted.
- L3-2: field-name wording in messages is acceptable. Accepted.
- Shared changes needed: none. Build report tag table lacks the full [SEC:] list (18 anchors found by search); not edited.
