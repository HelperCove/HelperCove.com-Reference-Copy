# QA Review: 401k-calculator (batch-07, Step 5 TESTER / RE_VERIFY) — 2026-12-26

Tester: Antigravity (Gemini), 2026-12-26. Tested `src/401k-calculator.html` via `file://` in headless Chromium; gate log `reports/review/batch-07-gate.txt` (`GATE EXIT 0`, 69/69 passed, `58,745 B raw / 16,216 B gzip`).

## Fixes & Accepted Findings Verification
- **S2-1 / L3-1 (Med, Fixed):** Verified in browser. Tiny positive return `0.000000000000001` yields `$78,000` projected balance and `$0` growth (was `$0` / `-$78,000`). Default (`7%`, 20 yr) yields `$159,882`; `0%` yields `$78,000`; `30%` / 60 yr yields `$89,236,890,246` (60 rows, finite). Closed.
- **L3-2 (Low, Fixed):** Verified in `src/401k-calculator.html` line 463; single string literal, same text. Closed.
- **L3-3 (Low, Accepted):** Agreed; `expm1`/`log1p` eliminates cancellation and any residual is sub-half-cent.

## Checks Run
- **Worked numbers:** Default `$65,000` / `3%` / `100%` up to `4%` / 6-yr graded @ `2` yrs -> `$1,950` captured, `$650` missed, `20%` vested, `$390` vested match, `$159,882` projected. `4%` contrib -> `$2,600` captured, `$0` missed. 6-yr graded @ `5.99` yrs -> `80%`, `6` yrs -> `100%`. Custom vesting hides years field; `150%` shows error.
- **Big 5 inputs:** Empty, negative (`-500`), 40-char huge (`9`x40), and XSS (`<script>alert(1)</script>`) all show validation errors with 0 page errors. Escape resets to defaults.
- **Network / CSP / Export:** 0 external requests, 0 storage keys, exact P0 CSP. Download `.txt` emits fixed filename `helpercove-401k-calculator-summary.txt`.
- **Design B / Theme / Layout:** `body.tool.hue-money`, `.keep` present, 2 closed footer `<details>`, `[data-web-only]` hidden on `file://`. No sideways scroll at `320`, `768`, `1280` px. Light/dark theme toggle works; text contrast `18.88:1` (light) / `18.73:1` (dark).

## Rubric (Rows 1-7)
CSP/0-Net: PASS | Security: PASS | Big 5: PASS | A11y/Theme: PASS | Size: PASS | Sync: PASS | Redesign: PASS

## Findings
None.

Verdict: CLEAN
