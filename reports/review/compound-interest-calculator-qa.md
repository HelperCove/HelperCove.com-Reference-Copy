# Step 5 QA (TESTER / RE_VERIFY) — compound-interest-calculator — 2026-12-26
Tester: Antigravity (Gemini) · Batch: batch-04 · Gate: `reports/review/batch-04-gate.txt` (EXIT 0, 54 passed).

## Checks run (Playwright headless Chromium on `file://` copy)
- Worked numbers: $10,000 @ 5% monthly, 10y, $0 contrib -> FV `$16,470.09`, interest `$6,470.09`, APY `5.12%`, 10 rows.
- Fix L3-1 / S2-1 (fractional years): 0.01y -> FV `$10,004.99`, interest `$4.99`, 1 row `Year 1 (0.12 mo)`. Closed.
- Big 5 inputs: XSS `<script>alert(1)</script>`, 30-char overlength, negative `-5`, empty `""` all rejected (0 rows, 0 errors); valid input restores 10 rows; Escape resets rate to `""`.
- Request & storage log: 0 external requests, 0 console/page errors, 0 localStorage/sessionStorage keys.
- Theme & layout (320 / 768 / 1280 px, light & dark): 0 horizontal overflow; `#themeBtn` toggles light/dark; contrast 18.88:1 (light body), 18.73:1 (dark body), 12.98:1 (`.band` both themes) >= 4.5:1.
- Design B & `file://`: `hue-money` on body, `.keep` present, 2 closed footer `<details>`, `[data-web-only]` hidden on `file://`.

## Findings verification
- L3-1 / S2-1 (Med): Confirmed Fixed.
- L3-2 / S2-2, L3-3, L3-4, L3-5 (Low): All 4 Accepted reasons agreed.
- New Q5 findings: none.

## Rubric (rows 1-7)
CSP/0-Net: PASS | Security: PASS | Big 5: PASS | A11y/Theme: PASS | Size: PASS | Sync: PASS | Redesign: PASS

Verdict: CLEAN
