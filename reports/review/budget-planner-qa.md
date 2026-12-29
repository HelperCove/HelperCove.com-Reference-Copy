# budget-planner — QA report (batch-14, Step 5 TESTER / RE_VERIFY, Antigravity (Gemini), 2026-12-27)

- Target: `src/budget-planner.html` (gate log `reports/review/batch-14-gate.txt`: build OK, 94,804 B raw / 26,523 B gzip, `verify_offline` PASS; `manifests/tools.json` sha256 `4c6fceca61c772c7125b15faf22b22a9819eae5eb5172ed7000693e778c3a552`).
- Checks run: 32/32 passed (Node VM Zone 3 unit tests + Playwright Chromium on `file://`).
- Fix re-verification (all 6 Step 3 fixes confirmed closed):
  - S2-1: `validateGoal` rejects `null` `currentCents`; UI rejects `saved = "abc"` and accepts blank as `0`.
  - S2-2: `MAX_MONEY_CENTS` is `9e10`; `900000000.01` rejected in Zone 3 and UI; `900000000.00` accepted.
  - S2-3: `parseCSV` rejects >8 MB input with error and 0 rows; 150-column header capped at `<= 100`.
  - S2-4 / L3-2: `parseBackup` rejects 100,001 nested `income` rows.
  - S2-5 / L3-1 / L3-3: `parseBackup` rejects `version: 999`, negative `planned`, and invalid date `2026-99-99`.
  - S2-6: `csvCell` prefixes `\t=1+1` and `  =1+1` with `'`.
- Big 5 inputs: empty, zero, negative, huge (`900000001`), malformed (`abc`), and XSS (`<img src=x onerror=...>`) handled safely.
- Worked numbers: starter categories + $5,000.00 income + $1,250.50 expense -> Dashboard shows `$5,000.00`, `$1,250.50`, leftover `$3,749.50`.
- Theme/keyboard/viewports: dark/light toggle works; ArrowRight moves tab focus; Escape blurs active field without deleting data; 0 sideways scroll at 320/768/1280 px in both themes.
- Design B & 0-Net: `hue-money` on body, `[data-web-only]` hidden on `file://`, 2 closed footer `<details>`, CSP P0 `connect-src 'none'`, 0 external requests, 0 console/page errors.
- Rubric: CSP/0-Net PASS | Security PASS | Big 5 PASS | A11y/Theme PASS | Size PASS | Sync N/A | Redesign PASS.
- Findings: none.
Verdict: CLEAN
