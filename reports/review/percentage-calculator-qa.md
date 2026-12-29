# Step 5 QA — percentage-calculator (TESTER / RE_VERIFY, Antigravity (Gemini), 2026-12-26)

Scope: Browser QA on `src/percentage-calculator.html` (`file://`), gate log `reports/review/batch-08-gate.txt` (74/74 Playwright tests OK, stamp & manifest OK), and re-verification of S2-1 and L3-1..L3-3.

## Re-verification
- **S2-1 (Med, Fixed):** Confirmed closed. Browser probes on `% Change` (`A=1e-305, B=1` and `A=1e-320, B=1`) and `Margin` (`cost=1, price=1e-320` and `cost=1e-320, price=1`) all reject overflow cleanly (`—` output, `aria-invalid="true"` on the offending field, no `∞%`).
- **L3-1 (Low, Accepted):** Agreed; scientific notation (`1e5`) is intended and documented.
- **L3-2 (Low, Accepted):** Agreed; focus shift in textarea copy fallback is minor and status message announces result.
- **L3-3 (Low, Accepted):** Agreed; percent output is now bounded by `MAX_RESULT_PCT`.

## Checks & Rubric (1–7)
1. **CSP/0-Net:** PASS — exact P0 CSP (`connect-src 'none'`), 0 network requests, 0 storage (`localStorage`/`sessionStorage`/cookies), gate OK.
2. **Security:** PASS — S2-1 closed, L3-1..3 accepted, 0 console/page errors, XSS text rejected by `type="number"`.
3. **Big 5:** PASS — empty, XSS/invalid, huge (`1e13`), over-length (35 chars), tiny-denominator overflow, and worked defaults (`100→125 = +25.00%`, `$80 / 25% = $60.00`, `$60 / $100 = 40.00% margin / 66.67% markup`).
4. **A11y/Theme:** PASS — light/dark toggle works, ArrowRight switches tabs, Escape resets active tab, `aria-invalid` updates, 0 overflow at 320/768/1280 px.
5. **Size:** PASS — 46,839 B raw / 13,207 B gzip (within 10 MB / 3 MB budget).
6. **Sync:** PASS — `batch-08-gate.txt` passed 74/74 tests and stamped `d4105c384335…`.
7. **Redesign (Design B):** PASS — `hue-money` on body, skip link, band, `.keep`, 2 closed footer `<details>`, `[data-web-only]` hidden under `file://`, 0 sideways scroll at 320/768/1280 px in both themes.

New findings: none.
Verdict: CLEAN
