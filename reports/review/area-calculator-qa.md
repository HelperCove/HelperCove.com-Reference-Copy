# QA Report — area-calculator (batch-17, Step 5 TESTER / RE_VERIFY)
Date: 2026-12-27 | Model: Antigravity (Gemini) | Target: `src/area-calculator.html` (`file://`), gate `reports/review/batch-17-gate.txt`

## Checks run (Playwright headless Chromium, `file://`)
- CSP / 0-Net: P0 CSP meta present; 0 network requests, 0 console/page errors; gate log shows `area-calculator.html` OK (both offline specs passed).
- Worked numbers: default rectangle 10x8 ft = 80 ft²; 5x4 m = 20 m²; circle r=2 cm = 12.5664 cm²; sector r=4 m 90° = 12.5664 m².
- Big 5 inputs: empty, zero, negative, over-max (`1000001`), and sector angle `361` all rejected with clear inline errors; Escape resets to default rectangle.
- A11y / Theme / Design B: `body.tool.hue-text`, 0 gradients, 0 box-shadows, 0 web fonts, footer ledger link + 2 closed `<details>` panels; `[data-web-only]` (`nav`, `.keep`) hidden on `file://`; theme toggles light/dark with body contrast 18.88:1 / 18.73:1 and submit button 16.48:1 / 17.14:1; 0 sideways scroll at 320, 768, 1280 px in both themes.
- Size: 31,676 B raw / 10,427 B gzip (within budget).

## Findings & Accepted Review
- L3-1 (Low, `[SEC:events]` 860): Accepted reason agreed (template behavior).
- L3-2 (Low, `[SEC:parse-number]` 365): Accepted reason agreed (live parity `[DECISION]`).
- L3-3 (Low, `[SEC:render-fields]` 661): Accepted reason agreed (0 blocked with clear error message, verified at runtime).
- New QA findings: none.

## Rubric (rows 1-7)
1 CSP/0-Net: PASS | 2 Security: PASS | 3 Big 5: PASS | 4 A11y/Theme: PASS | 5 Size: PASS | 6 Sync: N/A | 7 Redesign: PASS

Verdict: CLEAN
