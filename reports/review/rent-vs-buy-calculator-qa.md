# QA report: rent-vs-buy-calculator (batch-06, Step 5 TESTER / RE_VERIFY, 2026-12-26)
Tester: Antigravity (Gemini). Target: `src/rent-vs-buy-calculator.html` (file:// Playwright) + `reports/review/batch-06-gate.txt` (64 passed, EXIT 0).
- CSP/0-Net: PASS — exact P0 CSP (`connect-src 'none'`), 0 external requests, 0 console/page errors, 0 localStorage entries.
- Security: PASS — S2-1/L3-1 verified fixed in browser: `mortgageRate=0.000000000000001` matches `0` (30yr Year 10 +$238,092; 15yr +$182,568), no Infinity/NaN across `0`, `1e-15`, `6.25`, `30`.
- Fixes & Accepted: S2-1/L3-1 Fixed (confirmed); L3-3 Fixed (JSDoc lines 594/608 say em dash); L3-2 Accepted (agreed: static literals `"Copy results"` and `"Year "`, no user data).
- Big 5: PASS — empty (`Enter monthly rent.`), non-numeric (`Enter monthly rent as a number.`), out-of-range (`$500 to $15,000`), Reset restores `2400`, chart tab switch (`aria-pressed="true"`), copy button runs cleanly.
- A11y/Theme: PASS — light/dark toggle works via click and keyboard (`Enter`/`Space`), no overflow at 320/768/1280 px in both themes.
- Size: PASS — 63,196 B raw / 17,780 B gzip (`manifests/tools.json`), well within budget.
- Sync: PASS — Step 4 gate green (`sha256_dist`: `e6ec3ca5c960...`).
- Redesign (Design B): PASS — `body.tool.hue-money`, 2 closed footer `<details>`, `[data-web-only]` hidden on `file://`.
- Findings: none.
Verdict: CLEAN
