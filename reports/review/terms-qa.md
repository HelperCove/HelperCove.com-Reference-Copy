# QA report — terms (Step 5 TESTER / RE_VERIFY)
Date: 2026-12-27 | Model: Antigravity (Gemini) | Batch: batch-22
Target: `../HelperCove.com-Download-Copy/dist/terms.html` (13,272 B raw / 5,298 B gzip; SHA-256 `ae2083909d4d3bbd610bc7c19fc1e53a2c1c884b052f2da52753e06569439d5a`)
Gate: `reports/review/batch-22-gate.txt` exited 0 (240 passed, incl. `terms.html` online/offline).

## Checks run (Chromium Playwright, `file://` load)
- Request log / CSP: 0 non-file requests; 0 console/page errors; exact P0 CSP (`connect-src 'none'`).
- Design B & A11y/Theme: 1 `<h1>` ("Terms and disclaimer"), header/band/prose/footer, 2 closed `<details>`; skip link focuses `#main`; `#themeBtn` toggles light (`#fff`) -> dark (`#121212`, "Light") -> light via click and Enter; no horizontal overflow at 320/768/1280 px.
- Links: all 14 hrefs checked; all internal links resolve in `src/` and `dist/`; all external https/mailto links have `rel="noopener noreferrer"`.
- Content checklist: educational estimates, finance/insurance/tax disclaimer, no warranty, liability limit, unlawful use, exact licence line, operator, `hello@helpercove.com` only, "Last updated: 2026-12-27", 5 footer links + 2 closed `<details>`, no rivals/prices/ads mentions.

## Findings re-verification
- S2-1 / L3-1 (Med): public-repository sentence removed at `[SEC:licence]+119`; exact licence line intact. Confirmed Fixed.
- S2-2 / L3-3 (Low): "no ads" wording removed at `[SEC:site-links]+143-144`. Confirmed Fixed.
- L3-2 (Low): build tag table CSP line 24 vs actual 25; builder report not editable. Confirmed Accepted.
- New Q5 findings: none.

## Rubric
CSP/0-Net: PASS | Security: PASS | Big 5: N/A | A11y/Theme: PASS | Size: PASS | Sync: N/A | Redesign: PASS
Draft receipt written: `reports/terms.json`.
Verdict: CLEAN
