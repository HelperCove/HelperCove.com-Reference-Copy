# QA Report — math-worksheet-maker (Step 5 TESTER / RE_VERIFY, 2027-01-01)

- **Reviewer:** `Antigravity (Gemini)` · **Page:** `src/math-worksheet-maker.html` · **CSP:** P0 (`connect-src 'none'`)
- **Build verify:** `python -I scripts/build_and_stamp.py --verify` PASS (203 pages, hashes/sizes/licences match); `sha256_dist`: `c3dadefeec80a615a67907ef693e50f038ab538608f16d0a415d5429ee0767e4`. Gate log (`batch-40-gate.txt`): 435/435 Playwright tests passed.
- **Spec worked numbers (Node on Zone 3):** Cases 1–15 all PASS (defaults, default `hc1.` code round-trip, clamps count=60/columns=1, addition 6+0/5+5, rounding 66→70/11→10, percentages 10/25, money `$14.10`, elapsed `35 min`/`20 min`, fractions `3/2`/`1/4` + `formatFraction(4,8)`=`1/2`, decimals `4.5`/`2.9`, long division `2 R 6`/`4 R 6` + whole mode no `R`, order of operations `3`/`6`, subtraction negative off/on, multiple-choice validation, bad code error + filename `helpercove-math-worksheet-20261231.pdf`).
- **Browser QA (Chromium `file://`):** 0 external requests, 0 console/page errors; Design B shell (`body.tool.hue-text`, `[data-web-only]` hidden, 2 closed footer `<details>`, skip link); SEO title & meta description match spec; no sideways scroll at 320/768/1280 px; theme toggles `light -> dark`; keyboard Tab focuses controls; Big 5 inputs (bad code inline error, XSS title safe, count clamp, valid `%PDF-` download `helpercove-math-worksheet-20270101.pdf`).
- **Findings re-verification:** L3-1 (Low, Accepted: ASCII `-` kept for WinAnsi PDF parity) agreed; Security S2 CLEAN (0 findings). No new Q5 findings.

| Rubric | Result | Notes |
|---|---|---|
| 1. CSP / 0-Net | PASS | P0 exact; 0 external requests on `file://` |
| 2. Security | PASS | XSS title safe; bad code handled; S2 CLEAN |
| 3. Big 5 | PASS | Bad code, XSS, clamps, MC, PDF download, spec C1–C15 |
| 4. A11y / Theme | PASS | Light/dark toggle, Tab focus, 320/768/1280 no overflow |
| 5. Size | PASS | 637,186 B raw / 241,994 B gzip (within budget) |
| 6. Sync | PASS | `build_and_stamp.py --verify` PASS |
| 7. Redesign | PASS | Design B shell, `hue-text`, `[data-web-only]` hidden |

Verdict: CLEAN
