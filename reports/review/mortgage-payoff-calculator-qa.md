# QA Report — Mortgage Payoff Calculator (`mortgage-payoff-calculator`) — 2027-01-01

- **Step:** Step 5 TESTER (`RE_VERIFY`) · **Model:** Antigravity (Gemini) · **Batch:** `batch-37` · **CSP:** `P0` (`connect-src 'none'`)
- **Scope:** Playwright (`file://`) on `src/mortgage-payoff-calculator.html`, `python -I scripts/build_and_stamp.py --verify`, and verification of all Step 2/3 findings against `C:\WEBSITES\_team\specs\build\mortgage-payoff-calculator.md`.
- **Rubric:**
  1. CSP/0-Net: PASS — `connect-src 'none'`; 0 external requests, 0 console/page errors, 0 storage writes.
  2. Security: PASS — L3-1/S2-1 (tiny rate `1e-13%` -> `$555.56` / 360 mo) and L3-2/S2-2 (`0y 6m` & `50y 1m` rejected; `1y 0m` & `50y 0m` accepted) verified closed; L3-3/S2-3 and L3-4/S2-4 accepted with valid rationale.
  3. Big 5: PASS — empty inputs, huge values (`999999999999999`, `999%`, `999y`), negative/zero values, toggle, copy, and reset all handled cleanly without errors.
  4. A11y/Theme: PASS — light/dark toggle works; `Enter` triggers calculation; 0 horizontal overflow at 320, 768, and 1280 px in both themes.
  5. Size: PASS — `45,424 B` raw / `13,564 B` gzip (well under 10 MB / 3 MB budget; confirmed in `batch-37-gate.txt`).
  6. Sync: PASS — `build_and_stamp.py --verify` OK; `sha256_dist` matches `manifests/tools.json` (`5dab6425aca7f8f31195d43cc14cac06c6abe9448430b78af3cd3ad74c6c0553`).
  7. Redesign (Design B "Signs"): PASS — `body.tool.hue-money`, `[data-web-only]` hidden on `file://`, `.keep` links and 2 closed footer `<details>` panels present.
- **Spec parity:** Cases 1–8 match (`$1,199.10` / 360 mo / `$231,676.38`; `+$200` -> 252 mo / `$151,875.87` / `$79,800.51` saved / 9 y; `0%` -> `$833.33` / 240 mo / `$0`; override `700` -> 218 mo; override `300` -> `"Payment does not cover monthly interest"`; `$10k` mo 1 -> 316 mo / `$43,624.20` saved; Mar 2026 + 360 mo -> Feb 2056; invalid inputs rejected). SEO title, meta description, and all 3 FAQs match spec.
- **Findings:** none.

Verdict: CLEAN
