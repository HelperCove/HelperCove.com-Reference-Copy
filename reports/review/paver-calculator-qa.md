# paver-calculator — Step 5 QA / RE_VERIFY (batch-29, Antigravity (Gemini), 2026-12-30)

- Scope: Playwright runtime check on `src/paver-calculator.html` (`file://`), `python -I scripts/build_and_stamp.py --verify`, gate log `reports/review/batch-29-gate.txt`, spec & reports check.
- Re-verify S2-1 (Med) & L3-1 (Low): confirmed Fixed in runtime. Entering waste=20 and price=1 then switching to Metric resets waste to 5, clears price to blank, and hides the result.
- Spec test cases 1–10: all pass (542, 516, 540, 719, $482.38, 40.00 ft³ / 1.48 cu yd, base=0 hides base rows, Metric 603 / 12.00 m² / 1.20 m³ / 1.57 cu yd, preset 12×12 → 120 pavers, all 6 invalid inputs show errors with no result).
- Big 5 inputs: empty, non-numeric (`abc`), huge (`999999999`), zero/negative, and valid inputs all behave cleanly.
- Runtime & network: 0 external requests, 0 console errors, 0 page errors; `[data-web-only]` hidden on `file://`.
- A11y / Theme / Design B: `hue-home` on body, theme toggles light/dark, Enter submits, no sideways scroll at 320/768/1280 px, 2 closed footer `<details>`, 3 closed FAQ `<details>`, exact SEO title and meta description.
- Sync & Size: `build_and_stamp.py --verify` OK (`paver-calculator.html`); `sha256_dist` matches `manifests/tools.json`; 31,037 B raw / 10,052 B gzip (within budget).
- Rubric: CSP/0-Net PASS · Security PASS · Big 5 PASS · A11y/Theme PASS · Size PASS · Sync PASS · Redesign PASS.
- New findings: none.

Verdict: CLEAN
