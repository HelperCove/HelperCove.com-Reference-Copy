# QA report: sales-tax-calculator (batch-05, Step 5 TESTER / RE_VERIFY)
Tester: Antigravity (Gemini), 2026-12-26. Target: `src/sales-tax-calculator.html` (file:// in Chromium); gate log `reports/review/batch-05-gate.txt` (EXIT 0, 59/59 passed, raw 24,317 B, gzip 8,314 B).

## Verification
- Fix verification: L3-1 / S2-1 (Med) confirmed closed — 40 commas + "1" is rejected with "That entry is too long." before comma stripping.
- Accepted findings: S2-2 / L3-2 (Low, build report anchor count 14 vs 13) agreed; builder report is out of scope and source anchors are accurate.
- Worked numbers: Add $100 @ 7.125% -> $100.00 / $7.13 / $107.13; Reverse $107.13 @ 7.125% -> $100.00 / $7.13 / $107.13.
- Big 5 inputs: empty, huge (1000000001), negative (-5), letters (abc), exponent (1e3) all rejected cleanly with inline alerts; no errors.
- Network & storage: 0 non-file requests, 0 console/page errors, 0 localStorage/sessionStorage keys; P0 CSP `connect-src 'none'` present.
- Theme, keyboard & Design B: Escape clears inputs; theme toggles light/dark; no sideways scroll at 320/768/1280 px; `hue-money`, `.keep`, 2 closed footer `<details>`, `[data-web-only]` hidden on `file://`.

## Rubric
- CSP/0-Net: PASS | Security: PASS | Big 5: PASS | A11y/Theme: PASS | Size: PASS | Sync: N/A | Redesign: PASS

## Findings
None.

Verdict: CLEAN
