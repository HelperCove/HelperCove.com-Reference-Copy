# case-converter — Step 3 fixes (Claude Sonnet, 2026-12-26)
- L3-1 (Med): `titleWord` now tests `Object.prototype.hasOwnProperty.call(SMALL_WORDS, lower)`. Checked by reading; not run (no shell). Fixed.
- S2-1 (Med): `splitAffixes` is one linear pass (first and last letter/digit code point). Checked by reading; same prefix/core/suffix as the old regex, including the no-letter case. Not run. Fixed.
- S2-2 (Med): `([A-Z]+)([A-Z][a-z])` to `([A-Z])(?=[A-Z][a-z])` with `$1 `. Same split points, no nested retry. Not run. Fixed.
- L3-2 (Low): accepted; the number matches `MAX_INPUT_CHARS` and sits in the single frozen MSG object.
- Needs a run at Step 4/5: 200k adversarial timings and engine parity.
- Build report: tag table omits the 38 [SEC:] anchors (it lists only risk tags); left unedited as the brief requires.
