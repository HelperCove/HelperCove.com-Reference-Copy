# QA report: auto-loan-calculator (batch-05, Step 5 TESTER / RE_VERIFY, 2026-12-26)
Tester: Antigravity (Gemini), 2026-12-26. Runtime Playwright checks on `src/auto-loan-calculator.html` via `file://` plus `reports/review/batch-05-gate.txt` (`GATE EXIT 0`, 59 passed).

## Rubric (Rows 1-7)
- 1 CSP/0-Net: PASS — exact P0 meta; 0 external requests; 0 storage writes; gate OK.
- 2 Security: PASS — S2-1/L3-1 and S2-2/L3-2 verified closed at runtime; no console/page errors.
- 3 Big 5: PASS — empty, over-cap (`1000000001`), negative, malformed (`abc`/`NaN`), zero and tiny APR all handled gracefully.
- 4 A11y/Theme: PASS — light/dark toggle works; keyboard Tab focuses `#price`; presets/Copy/Reset work.
- 5 Size: PASS — 34,096 B raw / 10,892 B gzip (budget <= 10 MB / <= 3 MB).
- 6 Sync: PASS — all 15 `[SEC:]` anchors and live-tool features verified; `sha256_dist` matches `manifests/tools.json`.
- 7 Redesign: PASS — Design B shell (`body.tool.hue-money`, `.keep`, 2 closed footer `<details>`, `[data-web-only]` hidden on `file://`); no horizontal overflow at 320/768/1280 px.

## Worked Numbers & Fix Verification
- `$30,000 / 6.9% / 60 mo`: `$592.62/mo`, `$5,557.29` interest, `$35,557.29` total, Year 5 balance `$0.00`.
- `$30,000 / 0% / 60 mo`: `$500.00/mo`, `$0.00` interest, Year 5 balance `$0.00`. Extra `+$100/mo`: 50 payments, `$4,600.31` interest, `$0.00` balance.
- S2-1 / L3-1 (Fixed): `$1,000,000,000 / .000000001% / 60 mo` => `$16,666,666.67/mo`, `$0.03` interest, Year 5 balance `$0.00`. Confirmed closed.
- S2-2 / L3-2 (Fixed): `1000000001` => `"Vehicle price is too large (max $1,000,000,000)."`. Confirmed closed.
- S2-2 (literals), L3-3, L3-4 (Accepted): reasons reviewed and agreed.

## Findings
None (0 Q5 findings).

Verdict: CLEAN
