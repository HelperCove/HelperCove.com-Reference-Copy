# QA Report — board-foot-calculator (batch-21, Step 5 TESTER / RE_VERIFY, 2026-12-27)

- **Tester:** Antigravity (Gemini) | **Page:** `src/board-foot-calculator.html` | **CSP:** P0 | **Gate:** `reports/review/batch-21-gate.txt` (EXIT 0, 238/238)
- **Checks run (Playwright headless Chromium, HTTP + `file://`):**
  - Request log & CSP: 0 external requests on HTTP and `file://`, 0 console/page errors, `connect-src 'none'` present, `localStorage`/`sessionStorage` empty.
  - Worked numbers: Load example renders 24 BF base, 26.4 BF with 10% waste, $112.00 base, $123.20 total.
  - Big 5 inputs: empty, `0`, `-4`, 41-digit huge string, and `<script>alert(1)</script>` all handled safely with error states and no console errors.
  - Design B & responsive: `body.tool.hue-home`, 1 `h1`, `.band`, `.keep`, 2 closed footer `<details>`, no sideways scroll at 320/768/1280 px, theme toggle switches `light` -> `dark`, keyboard Tab focuses controls, `file://` hides all 2 `[data-web-only]` elements.
  - Size: 68,403 B raw / 18,868 B gzip (within <= 10 MB / <= 3 MB budget).
- **Findings verified (all 7 Low Accepted, reasons agreed):**
  - `L3-1`, `L3-2` (comment placement only), `L3-3` (stale build tag table; non-editable), `L3-4` (`toLocaleString("en-US")` display only), `S2-1` (anchored digit regexes + finite checks), `S2-2` (single-use literals), `S2-3` (anchor map published in fixes report).
- **New Q5 findings:** none.
- **Rubric:** CSP/0-Net PASS | Security PASS | Big 5 PASS | A11y/Theme PASS | Size PASS | Sync N/A | Redesign PASS

Verdict: CLEAN
