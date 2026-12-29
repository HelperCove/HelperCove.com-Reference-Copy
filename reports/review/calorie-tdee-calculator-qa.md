# QA review: calorie-tdee-calculator (batch-06, Step 5, Antigravity (Gemini), 2026-12-26)
Scope: brief, build/lead/fixes/security reports, batch-06-gate.txt, Playwright browser checks on `file://` (`src/calorie-tdee-calculator.html`), and `[SEC:]` anchor verification.

## Checks Run
- Gate log (`reports/review/batch-06-gate.txt`): `GATE EXIT 0`, 64 passed (incl. `calorie-tdee-calculator.html`), integrity OK for Steps 2 and 3.
- Request log & CSP/0-Net: 0 external network requests, 0 console errors, 0 page errors on `file://`.
- Worked numbers (Playwright): Man 30y/80kg/180cm/moderate/-500 -> BMR 1,780, TDEE 2,759, target 2,259; Woman 30y/60kg/165cm/sedentary/0 -> 1,320 / 1,584 / 1,584; Imperial 176.37lb, 5ft 10.87in -> 1,780 / 2,759 / 2,259.
- Big 5 inputs (empty, huge, negative, letters, exponent): all rejected with specific MSG errors, 0 crashes.
- Actions & keyboard: Copy works, Download `.txt` saves `helpercove-calorie-tdee-calculator.txt`, Escape resets form.
- Design B & viewports: `body.tool.hue-text`, `.keep` present, ledger link + 2 closed footer `<details>`, `[data-web-only]` hidden on `file://`, theme toggle works (light `rgb(255,255,255)` / dark `rgb(18,18,18)`), 0 sideways scroll at 320/768/1280 px in both themes.

## Findings Re-verification
- S2-1 (Low, Fixed): Confirmed all 27 `[SEC:]` anchors and line numbers in `fixes.md` match `src/calorie-tdee-calculator.html`.
- L3-1, L3-2, L3-3, L3-4 (Low, Accepted): Reasons reviewed and agreed; no new findings.

## Rubric (Rows 1-7)
CSP/0-Net: PASS | Security: PASS | Big 5: PASS | A11y/Theme: PASS | Size: PASS (39,605B dist raw / 12,094B gzip) | Sync: N/A (P0, no twin) | Redesign: PASS

Verdict: CLEAN
