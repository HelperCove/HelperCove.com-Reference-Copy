# energy-converter — Step 3 fixes (Claude Sonnet, 2026-12-27)

- S2-1 / L3-1 (Med, [SEC:parse-input] ~391): parseInput now returns MSG.underflow when Number(text) is 0 but the mantissa has a non-zero digit (e.g. `1e-999`); literal 0 stays valid. Verified by code reading only (no shell/browser in this session). Fixed.
- S2-2 / L3-2 (Med, [SEC:compute] ~501): convert() uses the joule product only when it is finite and not zero/subnormal (|base| >= 2.2250738585072014e-308) or value is 0; otherwise divide-first, so `1e-307 eV` to mJ gives about 1.5e-323. Verified by code reading only; re-run Node logic checks in Step 4/5. Fixed.
- L3-3 (Low): UNIT_MAP is a plain object but ids come only from our own selects/constants; not reachable. Accepted.
- L3-4 (Low): Escape resets from any focus, as in the page template. Accepted.
- Build report tag table lines are now off by 1-2 after the edits; anchors unchanged (19). Design B not re-rendered.
