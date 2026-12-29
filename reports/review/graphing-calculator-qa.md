# graphing-calculator — QA report (Step 5 TESTER / RE_VERIFY, Antigravity (Gemini), 2026-12-27)

Target: `src/graphing-calculator.html` via `file://` in Playwright Chromium; gate log `reports/review/batch-23-gate.txt` (`250 passed`, `GATE EXIT 0`).

## Fix & Acceptance Verification
- `L3-1` (High, Fixed): `asin(0.5)=30`, `acos(0.5)=60`, `atan(1)=45` (DEG); `0.5235987756`, `1.047197551`, `0.7853981634` (RAD); `asin(x)` plots with no error. Confirmed Fixed.
- `S2-1` (Med, Fixed): 201-char expression rejected in `#calcInput` and `#fn1` with `That expression is too long. Keep it under 200 characters.` Confirmed Fixed.
- `S2-2` (Med, Fixed): `#graph=` + 4001 chars rejected on load; defaults (`x^2`) intact, 0 page errors. Confirmed Fixed.
- `L3-2` (Low, Accepted): Covered by S2-1 `MAX_EXPR_LEN` gate in `parseExpression`. Reason agreed.

## Checks & Rubric
- Worked numbers: `2+3*4=14`, `sin(30)=0.5`, `5!=120`, `2^9=512`, roots of `x^2 - 4` = `-2, 2`.
- Big 5: empty, 201-char, XSS (`<img src=x onerror=alert(1)>`, 0 `<img>` added), `1/0`, `2x`, `asin(2)`, `ln(-1)`, `171!`, >1000 table rows, invalid window all handled cleanly.
- Requests & storage: 0 outside requests, 0 console/page errors, `localStorage`/`sessionStorage` length 0.
- Theme / A11y / Responsive: `light <-> dark` toggle works; tab keys (`ArrowRight`/`End`/`Home`) work; 0 sideways scroll at 320/768/1280 px on all 3 tabs.
- Design B: `body.tool.hue-text`, 1 H1, `.keep`, 2 closed footer `<details>`, ledger link, `[data-web-only]` hidden on `file://`, system fonts.
- Rubric: CSP/0-Net PASS | Security PASS | Big 5 PASS | A11y/Theme PASS | Size PASS (82,645 B raw / 23,590 B gzip) | Sync N/A | Redesign PASS.

Verdict: CLEAN
