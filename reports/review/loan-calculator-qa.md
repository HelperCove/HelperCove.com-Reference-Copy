# Loan Calculator — Step 5 QA (TESTER / RE_VERIFY, Antigravity (Gemini), 2026-12-31)

- **Spec & worked numbers:** 12/12 spec test cases + zero-principal loan verified in Node against extracted Zone 3; all limits, rounding, 13 validation messages, SEO title/description, 3 FAQs and educational-estimate note match `C:\WEBSITES\_team\specs\build\loan-calculator.md`.
- **Fix verification:**
  - `L3-1 / S2-1` (Med, Fixed): confirmed `MAX_INPUT_CHARS = 40` and linear regex `^[+-]?(\d+(\.\d*)?|\.\d+)$` in `[SEC:parse-number]`; 20,000-digit + `x` input rejected in 0 ms (Node) and 85 ms (Chromium). Closed.
  - `L3-2` (Low, Accepted): agreed — build report wording note only; page behaviour is spec-compliant.
- **Browser checks (`file://`, Chromium):**
  - Request log: 0 non-file requests, 0 console errors, 0 page errors; P0 CSP verified in `batch-32-gate.txt` (363/363 passed).
  - Big 5 inputs: empty, malformed/XSS/unicode (`<script>alert(1)</script>🚀`), huge (20,000 digits) handled cleanly with inline `MSG` errors.
  - Theme & keyboard: light/dark toggle (`#themeBtn` → `data-theme="dark"`), Enter calculates (60 rows with extra 0), Escape outside input resets to defaults.
  - Design B & viewports: `body.tool.hue-money`, `.keep`, 3 FAQs, footer ledger link + 2 closed `<details>`, `[data-web-only]` hidden on `file://`, 0 sideways overflow at 320 / 768 / 1280 px in both themes.
- **Build & sync:** `python -I scripts/build_and_stamp.py --verify` OK (167 pages); canonical `sha256_dist` `b06f12bba01d667ea8ae9979dd902a2a6c5e60d24a533340ebcd803d46e58a14`; size 30,462 B raw / 9,702 B gzip.
- **Rubric:** CSP/0-Net PASS · Security PASS · Big 5 PASS · A11y/Theme PASS · Size PASS · Sync PASS · Redesign PASS.
- **New findings:** none.

Verdict: CLEAN
