# QA review — ideal-weight-calculator (Step 5 TESTER / RE_VERIFY, Antigravity (Gemini), 2026-12-26)
Scope: Playwright headless Chromium on `src/ideal-weight-calculator.html` (`file://`), plus review of build/security/lead/fixes reports and `reports/review/batch-09-gate.txt` (79/79 passed, GATE EXIT 0).

## Checks Run
- Worked numbers: Female 165 cm -> avg 57.7 kg / 127.1 lb, healthy 50.4–67.8 kg (111.0–149.5 lb), Devine 56.9 / Robinson 57.4 / Miller 59.8 / Hamwi 56.4. Male 5 ft 10 in -> avg 72.3 kg / 159.4 lb, healthy 58.5–78.7 kg (128.9–173.5 lb), Devine 73.0 / Robinson 71.0 / Miller 70.3 / Hamwi 75.0.
- Big 5 inputs: invalid inches (`12`), out-of-range (`100` cm), non-numeric (`abc`), under-5-ft + caution (`122` cm female -> 25.7 kg, both notes shown), Copy button, Escape reset (clears & focuses `#cmInput`).
- Request log & storage: 0 outside requests, 0 console/page errors, 0 localStorage/sessionStorage keys; P0 CSP exact.
- Theme, keyboard & responsive (320 / 768 / 1280 px): `scrollWidth <= clientWidth` at all 3 widths in light and dark themes; `#themeBtn` toggles cleanly; body contrast 18.88:1 (light) / 18.73:1 (dark) >= 4.5:1.
- Design B & `file://`: `hue-text` on body, `.keep` present, 2 closed footer `<details>`, no gradients/shadows, `[data-web-only]` hidden on `file://`.
- Size: 28,555 B raw / 9,496 B gzip (from `manifests/tools.json`, well under 10 MB / 3 MB budget).

## Prior Findings Verification
- L3-1 (Low, `[SEC:events-form]` 748-750, Accepted): Confirmed Escape clears form and focuses `#cmInput`; agree with acceptance (matches live shortcut per brief).

## Rubric (1–7)
CSP/0-Net: PASS | Security: PASS | Big 5: PASS | A11y/Theme: PASS | Size: PASS | Sync: N/A | Redesign: PASS
Findings: none.
Verdict: CLEAN
