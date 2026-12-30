# stair-calculator — QA report (Step 5 TESTER / RE_VERIFY, Antigravity (Gemini), 2026-12-30)

- Target: `src/stair-calculator.html` (file:// Playwright) + `python -I scripts/build_and_stamp.py --verify` (`[OK] stair-calculator.html`, sha `dceac42c8626cd4994c5b6275f40ec6038c2b7cec50e1fdbe5fa111e1d434893`) + `reports/review/batch-29-gate.txt` (`326 passed`, `GATE EXIT 0`).
- Prior findings re-verified:
  - `S2-1` (Med, Fixed): Confirmed closed in browser — invalid max riser (0) hides `#result-block`, writes `#err-riser`, sets `aria-invalid="true"` on `#in-maxRiser`.
  - `S2-2` (Low, Accepted), `L3-1` (Med, Accepted), `L3-2` (Low, Accepted), `L3-3` (Low, Accepted): Agreed with stated reasons; no new Q5 findings.
- Spec & worked numbers: Cases 1–6, 8–10 match spec; Case 7 metric (270/19.7/25) gives 14 risers, 19.29 cm, 13 treads, 325.00 cm, 37.65°, comfort 63.57 cm outside 61–63.5 cm (per accepted `L3-1`). Unit switch resets to metric defaults (244/19.7/25/0) and hides result; Reset restores defaults. SEO title/description, 3 FAQs, and "guide, not a code check" match spec.
- Big 5 & Security: Empty inputs, huge numbers (999999999), XSS string (`<script>alert(1)</script>`), scientific notation (`1e2`), and out-of-range values all show inline errors and hide result. Zero external requests, zero console/page errors, zero storage. Exact P0 CSP verified.
- A11y / Theme / Design B: Light→dark theme toggle works; 0 px horizontal overflow at 320, 768, 1280 px; `tool hue-home`, `[data-web-only]` hidden on `file://`, `.keep`, skip link, 2 closed footer `<details>`, 3 FAQ `<details>`.
- Rubric: CSP/0-Net PASS · Security PASS · Big 5 PASS · A11y/Theme PASS · Size PASS (32,396 B raw / 10,465 B gzip) · Sync PASS · Redesign PASS.
- Findings: none.

Verdict: CLEAN
