# QA report: force-converter (batch-17 Step 5 TESTER / RE_VERIFY, Antigravity (Gemini), 2026-12-27)
Target: `src/force-converter.html` via headless Playwright (`file://`); gate log `reports/review/batch-17-gate.txt` (`dist` raw 38,164 B / gzip 11,784 B, sha `f82c2536a67f`).

## Checks
- **CSP / 0-Net (PASS):** 0 non-file network requests, 0 console errors, 0 page errors; P0 gate OK.
- **Security (PASS):** Step 2 CLEAN; no findings reopened.
- **Big 5 & worked numbers (PASS):** default `1 lbf = 4.44822161526 N`; `10` -> `44.4822161526 N`; `1 kN -> lbf` `224.8089431 lbf`; Swap -> `0.00444822161526 kN`; Reset restores `1 lbf` to `N` and focuses `#amountInput`; Precision `2` -> `4.45 N`, `sci` -> `4.44822161526e+0 N`; blank prompts and disables copy buttons; `0` -> `0 N`; `-2` -> `-8.89644323052 N`; `1e999` -> out of range (`aria-invalid="true"`); `abc`, `1,000`, `1 lbf` -> malformed (`aria-invalid="true"`); `1e-320 dyn -> MN` -> too small (`aria-invalid` unset); `1e304 lbf` -> `dyn` row `Out of range`.
- **A11y / Theme / Keyboard (PASS):** Enter blurs `#amountInput`; `#themeBtn` toggles light/dark; `#statusLine` stays constant on valid edits (no double announce with `#resultBox` `aria-live="polite"`); `.units tr.is-to td` contrast ~18.8:1 light (`rgb(17,17,17)` on `#fff`) and ~18.6:1 dark (`#fff` on `rgb(18,18,18)`).
- **Size (PASS):** 38,164 B raw / 11,784 B gzip (from gate log).
- **Sync (N/A):** plain P0 tool, no AI twin.
- **Redesign / Design B (PASS):** `hue-home` on `body`, `[data-web-only]` hidden on `file://`, 2 closed footer `<details>`, ledger link present, 0 sideways scroll at 320/768/1280 px (`320/320`, `768/768`, `1280/1280`).

## Accepted findings review
- `L3-1` (Low, `[SEC:copy-action]` L931) & `L3-2` (Low, `[SEC:copy-fallback]` L860): both accepted reasons verified and agreed. No Q5 findings.

Verdict: CLEAN
