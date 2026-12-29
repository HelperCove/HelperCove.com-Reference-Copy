# body-fat-calculator — Step 5 QA (TESTER / RE_VERIFY, Antigravity (Gemini)) — 2026-12-26

- Target: `src/body-fat-calculator.html` via `file://` (Playwright Chromium); gate log `reports/review/batch-09-gate.txt` (79/79 pass, `sha256_dist` `4260529648867cf7e849e9c630261e2483e9148b7edc99c16bebcfde3fbb6a68`, raw 37,297 B / gzip 11,818 B).
- Fixed findings re-verified:
  - S2-1 (Med): 16,000 digits + `"a"` rejected in ~24 ms, weight error shown, results cleared. Closed.
  - S2-2 (Med): `1e308` rejected as invalid; 24-digit weight stays finite (`round1` skips x10 at `>= 1e15`), no `Infinity`/`NaN`. Closed.
  - S2-3 (Med): `ft=5, in=24` and `ft=5.5` both show height error, clear results, set `aria-invalid="true"`. Closed.
- Accepted findings reviewed: L3-1 (`kgToLb` parity), L3-2 (lean mass in user's unit), L3-3 (imperial no cap + finite guard) — all reasons agreed.
- Big 5 & worked numbers:
  - Default/empty: graceful dashes, Copy/Download disabled.
  - Male Imperial (30y, 175 lb, 5'10", neck 15", waist 34"): Navy 17.5% (Fitness), BMI 25.1, Deurenberg 20.8%, lean 144.4 lb.
  - Female Metric (28y, 62 kg, 165 cm, neck 32 cm, waist 72 cm, hip 96 cm): Navy 26.7% (Average), BMI 22.8, Deurenberg 28.4%, lean 45.5 kg.
  - XSS string (`<script>alert(1)</script>`): rejected with weight error, no execution.
  - Escape key: resets to Imperial, age 30, blank measures, no sex, dashes.
- Design B & runtime: `body.tool.hue-text`, 2 closed `<details>` in footer, `[data-web-only]` hidden on `file://`, `.keep` & skip link present, theme toggles `light`→`dark`, 0 horizontal overflow at 320/768/1280 px, 0 network requests, 0 console/page errors.
- Rubric: CSP/0-Net PASS · Security PASS · Big 5 PASS · A11y/Theme PASS · Size PASS · Sync N/A · Redesign PASS.
- Draft receipt written: `reports/body-fat-calculator.json`.

Verdict: CLEAN
