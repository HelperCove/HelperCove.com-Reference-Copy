# favicon-generator — Step 3 fixes (Sonnet low)

- L3-1 (Low): bind* functions have block comments, no JSDoc. Accepted: the comments name the wiring; no behaviour impact.
- S2-1 (Low): added `MAX_ZIP_NAME_BYTES = 200` in [SEC:constants] and used it at [SEC:zip]. Same value, so behaviour is unchanged. Checked by reading the two edited lines; no browser run. Fixed.
- S2-2 (Low): ICO/ZIP error text, hints, warnings and theme strings sit outside MSG, and the ZIP error is matched by literal at [SEC:download]. Accepted: moving about 15 strings plus the error selector touches several blocks without a High/Med finding, and risks breaking the exact-text match. Suggest folding them into MSG in a later pass.

Shared-file needs: none. Line numbers after [SEC:constants] shift by +1.
