# Calendar Maker — Step 5 QA Report (2027-01-01)

Tester: Antigravity (Gemini) (Step 5 TESTER / RE_VERIFY) · Batch: `batch-38` · CSP: `P0`

## Checks Run
- **Big 5 & Spec Worked Numbers (Node on Zone 3 + Playwright `file://`):** All 11 spec test cases passed (default Dec 2026 Monday start lead Nov 30 / 31 days / 5 weeks; ISO week numbers 49–53; yearly 2028 Feb 29 vs 2027 Feb 28; habit Feb 29 vs 28; US 2026 Jul 3 observed / Jul 4 actual + OPM note; UK 2026 Dec 28 substitute; 2029 US no-data warning; 60/40-char trims; Sunday start Nov 29 lead; clamps 2019→2020, 2041→2040, month 13→12, bogus→monthly; weekly/daily print titles). XSS payload `<img src=x onerror=alert(1)>` rendered literally via `textContent` with 0 `<img>` nodes.
- **Findings Re-verified:** `L3-1` (Med, Fixed) confirmed closed: weekly anchor `2027-03-01` with Year `2026` keeps 2027 events, and cross-year week `2026-12-30` keeps both years. Accepted findings `L3-2`, `L3-3`, `L3-4`, `S2-1` agreed with stated reasons.
- **Network, Storage & CSP:** 0 non-file requests, 0 console/page errors, `localStorage`/`sessionStorage` empty, CSP matches P0 (`connect-src 'none'`), no forbidden sinks.
- **Design B, Theme, Keyboard & Viewports:** `body.tool.hue-text`, `.keep`, 2 closed footer `<details>`, `[data-web-only]` hidden on `file://`, theme toggle light↔dark works with white sheet (`rgb(255, 255, 255)`), keyboard `Tab` focus works, 0 sideways scroll at 320/768/1280 px.
- **SEO, FAQs & Sync:** Title, meta description, and 3 FAQs match spec. `python -I scripts/build_and_stamp.py --verify` OK (canonical `sha256_dist` matches `manifests/tools.json`; 74,711 B raw / 19,644 B gzip).

## Rubric
CSP/0-Net: PASS · Security: PASS · Big 5: PASS · A11y/Theme: PASS · Size: PASS · Sync: PASS · Redesign: PASS

## Findings
None.

Verdict: CLEAN
