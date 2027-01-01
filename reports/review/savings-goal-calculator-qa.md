# QA report — savings-goal-calculator (batch-37, Step 5 TESTER / RE_VERIFY)

- **Tester:** Antigravity (Gemini) | **Date:** 2027-01-01 | **CSP:** P0 (`connect-src 'none'`)
- **Build verify:** `python -I scripts/build_and_stamp.py --verify` -> OK (192 pages, hashes/sizes/licences match; `sha256_dist`: `7fcd4507e486474bddb2c014ad357559e697fb0f54e600d79fc2af58f6f935bb`).
- **Playwright (`file://`, Chromium, 36/36 PASS):**
  - **CSP/0-Net (PASS):** P0 CSP exact, 0 external network requests, 0 console/page errors.
  - **Security (PASS):** XSS payload rejected as invalid dollar amount, rendered via `textContent`; no storage or network.
  - **Big 5 & Spec Cases (PASS):** T1–T7 and T10 worked numbers match spec exactly (T1 `$134,391.64` / `3.88%` / `$670.68` / 10 rows; T2 covered `$0.00` + `$500.00` surplus; T3 `$833.34`; T4 `$100.00`; T5 `-1.96%`; T6 `$180,611.12` / `$553.68`; T7 `$79.75`; T10 `$24.10` / `$1,000.37`). T8 & T9 validation messages match spec word-for-word.
  - **A11y/Theme (PASS):** Theme toggle switches `data-theme`; no sideways scroll at 320/768/1280 px; Reset, Print (no HelperCove branding in print area), and Copy summary work.
  - **Size (PASS):** 41,234 B raw / 12,039 B gzip (budget <= 10 MB / <= 3 MB).
  - **Sync (PASS):** `build_and_stamp.py --verify` OK; gate log `reports/review/batch-37-gate.txt` OK.
  - **Redesign (PASS):** Design B "Signs" (`body.tool.hue-money`, `.keep`, footer with 2 closed `<details>`, `[data-web-only]` hidden on `file://`, exact SEO title/description and 3 FAQs).
- **Prior findings check:** S2-1, L3-1, L3-2 (all Low, Accepted in Step 3) — reasons agreed; no open or reopened findings.
- **New findings:** none.

Verdict: CLEAN
