# QA review — prime-number-calculator (batch-18, Step 5, Antigravity (Gemini), 2026-12-27)

- **Gate log (`reports/review/batch-18-gate.txt`):** `[OK] prime-number-calculator P0 raw=26890B models=0B sha=e55058d7ff0d`; `verify_offline.spec.js` (tests 167–168) passed; 216 passed.
- **Browser QA (`src/prime-number-calculator.html` via `file://`, Playwright Chromium):**
  - **Requests / Errors:** 0 external requests, 0 console errors, 0 page errors.
  - **Worked numbers:** 97 (init prime), 0 (not prime, next 2), 1 (neither, next 2), 2 (prime, next 3), 561 (composite, smallest factor 3, 557/563), `1,000,003` (prime, 999,983 / 1,000,033), `10^12` (factor 2), `10^12+1` (factor not shown), `2^53-1` (`9007199254740991`, composite, 9,007,199,254,740,881 / 9,007,199,254,740,997).
  - **Big 5:** `2^53` (`9007199254740992`), empty, `-7`, `2.5`, `abc`, `<img src=x onerror=alert(1)>`, 50×`9` all show inline error and disable Copy.
  - **Theme / Keyboard / Viewports:** theme toggles `light` ↔ `dark`; Escape resets to `97`; 0 sideways overflow at 320, 768, 1280 px.
  - **Design B (`file://`):** `body.tool.hue-text`, band + main + footer with 2 closed `<details>`, `[data-web-only]` hidden.
- **Prior findings re-verified:**
  - `L3-1` (Low, Accepted): 50-char paste truncates at `maxlength="40"` and still shows over-limit error. Confirmed Accepted.
  - `L3-2` (Low, Accepted): Escape resets to `97` as documented. Confirmed Accepted.
  - Step 2 Security: CLEAN (no findings).
- **Rubric:** CSP/0-Net PASS · Security PASS · Big 5 PASS · A11y/Theme PASS · Size PASS · Sync N/A · Redesign PASS.
- **Draft receipt:** `reports/prime-number-calculator.json` written (`final_signoff: PENDING`).

Verdict: CLEAN
