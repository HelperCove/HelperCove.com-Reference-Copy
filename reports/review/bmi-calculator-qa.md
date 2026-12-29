# BMI Calculator — Step 5 TESTER / RE_VERIFY (Antigravity (Gemini), 2026-12-26)

## Scope & Checks Run
- Verified `src/bmi-calculator.html` in headless Chromium (HTTP + `file://`), plus `reports/review/batch-05-gate.txt` (59/59 passed, raw 25,781 B, gzip 8,811 B).
- Big 5 & worked numbers: empty state disables Copy; 70 kg / 175 cm -> 22.9 Healthy weight (56.7 to 76.3 kg, Inside); 154 lb / 5 ft 9 in -> 22.7 Healthy weight; `1,102` lb -> 162.7; age 15 hides adult category and shows pediatric warning; XSS/out-of-range rejected cleanly; Escape resets to metric and focuses `#weight`.
- Fix verification: L3-1 closed (`"1,75"` cm and `"9,5"` kg give number errors + `aria-invalid="true"`); L3-2/S2-1 closed (`MAX_INPUT_LEN = 40`); L3-3 closed (JSDoc on `$`, `flag`, `legacy`, `say`, `reset`); L3-4/S2-2 closed (anchors/functions documented in fixes report).
- Accepted findings: L3-5 (unrounded BMI matches live tool), L3-6 (two inline `margin:0` harmless under P0 CSP), L3-7 (no live region on results avoids per-keystroke noise) — all agreed.
- Network, theme, layout & Design B: 0 extra network requests, 0 console/page errors; light/dark theme toggle works; 0 horizontal overflow at 320/768/1280 px; `hue-text`, 2 closed footer `<details>`, ledger link, and `file://` hides `[data-web-only]`, removes brand/category `href`, and still calculates.

## Rubric (Rows 1-7)
1. CSP/0-Net: PASS (0 network requests; P0 CSP verified)
2. Security: PASS (all prior findings closed/accepted; no new Q5 findings)
3. Big 5: PASS (empty, valid, decimal comma, pediatric, bad/XSS, Escape reset)
4. A11y/Theme: PASS (theme toggle, keyboard reset/focus, aria-invalid, 320/768/1280 layout)
5. Size: PASS (25,781 B raw / 8,811 B gzip)
6. Sync: N/A (P0, no AI twin)
7. Redesign: PASS (Design B shell, hue-text, file:// saved copy verified)

Verdict: CLEAN
