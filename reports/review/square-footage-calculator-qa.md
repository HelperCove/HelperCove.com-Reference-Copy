# QA report: square-footage-calculator (batch-06, Step 5 TESTER / RE_VERIFY, 2026-12-26)

Tester: Antigravity (Gemini). Scope: `src/square-footage-calculator.html` (file:// Playwright run), `reports/review/batch-06-gate.txt`, lead/fixes/security reports.

## Checks run
- Gate log (`batch-06-gate.txt`): `square-footage-calculator` P0, 36,732 B raw / 11,213 B gzip, 0 B models, 64/64 tests passed, `GATE EXIT 0`.
- Request log & CSP: 0 external network requests on `file://`, 0 console/page errors, 0 localStorage/sessionStorage keys; exact P0 CSP meta tag.
- Worked numbers: Rect 10×12 ft = 120.00 sq ft (13.33 sq yd, 11.15 m²); + Triangle 10×8 + Circle d=10 = 238.54 sq ft; Waste 10% + $2.50 on 10×10 = 110.00 sq ft / $275.00; Cent rounding 3×3 × $1.115 = $10.04.
- Big 5 inputs: empty graceful; huge (1,000,000×10) warns; hostile (`<script>alert(1)</script>`) rejected via `role="alert"`; waste 60% warns, 101% errors; Copy on `file://` opens textarea fallback; Escape resets form.
- Theme, keyboard & layout: light/dark toggle works; 0 horizontal overflow at 320, 768, and 1280 px.
- Design B: `hue-home` on `body`, skip link, `.keep`, 2 closed footer `<details>`, `[data-web-only]` hidden on `file://`.
- Prior findings: L3-1 confirmed Fixed at `[SEC:parse-number]` line 331; L3-2 confirmed Accepted (receipt stamped in later steps). Security report CLEAN (0 findings).

## Rubric (rows 1-7)
| CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign |
| :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| PASS | PASS | PASS | PASS | PASS | N/A | PASS |

New findings: none.
Verdict: CLEAN
