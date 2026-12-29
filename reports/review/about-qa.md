# QA review — about (batch-22 Step 5, TESTER / RE_VERIFY) — Antigravity (Gemini), 2026-12-27
Target: `../HelperCove.com-Download-Copy/dist/about.html` (11,710 B, SHA-256 `0b5b038ec91da095526cbfabdc53377d664d5180c721bb78267da3870782287a`).
Gate log: `reports/review/batch-22-gate.txt` (240 passed, GATE EXIT 0).

## Runtime & static checks (Playwright Chromium, `file://`)
- Requests / errors: 0 non-file requests, 0 console errors, 0 page errors.
- CSP: P0 exact (`default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none';`).
- Theme & keyboard: Tab focuses `.skip` link; `#themeBtn` toggles via Enter (`auto` -> `dark`, label `Light`) and click (`dark` -> `light`, label `Dark`).
- Responsive: no sideways scroll at 320, 768, or 1280 px.
- Design B "Signs": header, band with 1 H1, prose, footer outside `<main>`, 2 closed `<details>`, tokens only (no purple, gradients, shadows, tints, web fonts).
- Links: `index.html`, `about.html` (`aria-current="page"`), `privacy.html`, `contact.html`, `terms.html`, `status.html` all exist in `src/` and `dist/`; external links https/mailto with `rel="noopener noreferrer"`.
- Content checklist: all required facts present (David Roberts, WA, sole proprietor, customer service background, not licensed; local/private/free; how tools checked, no `/verify/`; AI honesty; Ko-fi/GitHub Sponsors+org/Open Collective; `hello@helpercove.com` only, no Gmail; AGPL-3.0 + MIT Open Trust Kit + name/logo exclusion; Last updated 2026-12-27).

## Finding verification
- L3-1 (Med): Confirmed Fixed — `[SEC:heading]`, `[SEC:funding-links]`, `[SEC:licence]`, `[SEC:contact]`, `[SEC:footer]`, `[SEC:theme]` all present in `src/about.html`.
- L3-2 / S2-1 (Med): Confirmed Fixed — footer "Verify privacy" scoped to this page, no universal "0 requests" claim covering AI model loads.
- L3-3 (Low): Confirmed Accepted — Status page covers size, status and SHA-256.

## Rubric (rows 1-7)
CSP/0-Net: PASS | Security: PASS | Big 5: N/A | A11y/Theme: PASS | Size: PASS | Sync: PASS | Redesign: PASS

Verdict: CLEAN
