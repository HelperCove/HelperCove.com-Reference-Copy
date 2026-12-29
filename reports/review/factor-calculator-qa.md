# factor-calculator — Step 5 QA (TESTER / RE_VERIFY, Antigravity (Gemini), 2026-12-27)

- Scope: Playwright headless Chromium on `src/factor-calculator.html` via `file://` + gate log `reports/review/batch-20-gate.txt` (236 passed, GATE EXIT 0, `factor-calculator` OK, 28,633 B raw / 9,329 B gzip).
- Request log & CSP: 0 external requests, 0 console errors, 0 page errors, 0 CSP violations.
- Big 5 inputs: blank clears to prompt; `0`, `-12`, `2.5`, `abc`, `1e13`, `1000000000001`, 50-digit string, and `<img src=x onerror=alert(1)>` show plain error, hide results, no `NaN`/`Infinity`/`undefined`, no injected DOM.
- Worked numbers: `1`, `12` (`1, 2, 3, 4, 6, 12`; `2² × 3`; 6; 28; abundant), `28` (chip -> perfect), `360`, `997`, `1,000,000,000,000` (`2¹² × 5¹²`; 169; `2,499,694,822,171`).
- Theme, keyboard & responsive: theme toggle switches theme; Escape resets input; no sideways scroll at 320 / 768 / 1280 px.
- Design B check: `body.hue-text`, skip link, theme button, 2 closed footer `<details>`, `[data-web-only]` hidden on `file://`.
- Accepted findings re-verified: L3-1, L3-2, L3-3 (all Low) — reasons agreed, remain Accepted. No new Q5 findings.
- Rubric: CSP/0-Net PASS · Security PASS · Big 5 PASS · A11y/Theme PASS · Size PASS · Sync N/A · Redesign PASS.
- Drafted `reports/factor-calculator.json` (`final_signoff: PENDING`).

Verdict: CLEAN
