# QA Review — Sleep Calculator (`sleep-calculator`), batch-19
Date: 2026-12-27 | Model: Antigravity (Gemini) | Step 5 TESTER (RE_VERIFY)

- Gate log (`reports/review/batch-19-gate.txt`): build OK (`27,643 B` raw / `9,419 B` gzip, `sha256=92e92f808dd8...`), offline Playwright tests 199-200 passed.
- Findings re-verified: `L3-1` Fixed (`@param {boolean} use24` confirmed in `src/sleep-calculator.html:342`); `L3-2` Accepted (agreed: `Number()` only passes integers in 60-120); `S2-1` Accepted (agreed: build report read-only, all 19 `[SEC:]` anchors present).
- Big 5 & worked numbers (Playwright on `file://`): default wake `07:00` -> 6 rows (`9:45 PM (previous day)` to `5:15 AM`), 24h (`21:45` to `05:15`), bed `23:00` (`8:15 AM (next day)` to `12:45 AM (next day)`), cycle `120` (`6:45 PM (previous day)`), blank time/decimal `90.5`/negative `-5` show validation messages, `1e309` handled, Reset & Copy summary work.
- Request log & CSP: P0 `connect-src 'none'` present; 0 external requests, 0 console/page errors, 0 `localStorage`/`sessionStorage` writes.
- Theme, keyboard & responsive: light↔dark toggle works in memory (body contrast `18.88:1` light / `18.73:1` dark); 0 horizontal overflow at `320/768/1280 px` in both themes; keyboard focus works.
- Design B "Signs": `body class="tool hue-text"`, `.keep` present, 2 closed footer `<details>`, 0 gradients, 0 box-shadows, system font stack, `[data-web-only]` hidden on `file://`.
- Rubric: CSP/0-Net PASS · Security PASS · Big 5 PASS · A11y/Theme PASS · Size PASS · Sync N/A · Redesign PASS.
- New findings: none.

Verdict: CLEAN
