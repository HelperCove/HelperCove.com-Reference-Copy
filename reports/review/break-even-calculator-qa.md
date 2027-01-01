# Step 5 QA (RE_VERIFY) — break-even-calculator — Antigravity (Gemini) — 2027-01-01

- **Scope:** Verified `src/break-even-calculator.html` (Playwright `file://`), `reports/review/batch-37-gate.txt` (413 passed, exit 0), `scripts/build_and_stamp.py --verify` (192 pages match), and `manifests/tools.json` (`sha256_dist` `e2bf6c7f7935361f19d11ef1292b551ed6f9fc272584eb7fd46f3a542b55fbd2`, 36,893 B raw / 10,954 B gzip).
- **Fixes & Accepted Findings:**
  - `L3-1 / S2-1` (Med, Fixed): Confirmed closed in Playwright (`F=999999999999, p=100000000000, v=99999999999, T=0` renders `999,999,999,999.00` units and `$99,999,999,999,900,000,000,000.00` revenue, `aria-invalid` count 0).
  - `L3-2` (Low, Accepted): Agreed — spec fixes `Math.ceil(U - 1e-9)`.
  - `L3-3` (Low, Accepted): Agreed — brief routing (`money-and-insurance`, `hue-money`) is current.
  - `S2-2 / L3-4` (Low, Accepted): Agreed — build report is not edited in Step 3; page has all 20 `[SEC:]` anchors.
- **Big 5 & Spec Checks:** `runSelfTests()` 10/10 passed (cases 1-10); Case 6 UI renders `1,111.11`, `1,112`, `$23,333.33`, `$23,352.00`; currency `none` renders plain numbers; `p <= v` shows exact spec error with `aria-invalid="true"`; Reset restores defaults; blank, negative, 13-digit, 40-char, XSS (`<script>`) and prototype currency inputs handled safely.
- **CSP / 0-Net:** Exact P0 CSP (`connect-src 'none'`); 0 external requests, 0 console/page errors, 0 storage writes on `file://`.
- **A11y / Theme / Design B:** No horizontal overflow at 320/768/1280 px; `#themeBtn` toggles light/dark; `body.tool.hue-money`, `.keep`, 2 closed footer `<details>`, 3 FAQ `<details>`, `[data-web-only]` hidden on `file://`, `data-selftest="pass"`, exact spec SEO title/description and disclaimers present.
- **Rubric:** CSP/0-Net PASS · Security PASS · Big 5 PASS · A11y/Theme PASS · Size PASS · Sync PASS · Redesign PASS.
- **Findings:** none.

Verdict: CLEAN
