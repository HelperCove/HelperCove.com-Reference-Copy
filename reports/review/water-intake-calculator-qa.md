# QA Report — Water Intake Calculator (`water-intake-calculator`) — 2026-12-26

- **Step / Role / Model:** Step 5 TESTER (RE_VERIFY), `Antigravity (Gemini)`, batch-10, P0 plain.
- **Gate log:** `reports/review/batch-10-gate.txt` — build, stamp, and offline Playwright spec passed (84 passed, GATE EXIT 0); dist 33,063 B raw / 10,361 B gzip.
- **Big 5 & worked numbers (`file://`, Chromium):**
  - Empty state: no sex selected, stage `none`, `#resultsCard` hidden.
  - Female + None: 2.0 L, 2,000 mL, 8.5 cups, 67.6 fl oz; NASEM 2.7 L / 2.2 L.
  - Female + Pregnant: 2.3 L, 2,300 mL, 9.7 cups, 77.8 fl oz; NASEM general adult label.
  - Female + Breastfeeding: 2.7 L, 2,700 mL, 11.4 cups, 91.3 fl oz; NASEM general adult label.
  - Male (from Breastfeeding): 2.5 L, 2,500 mL, 10.6 cups, 84.5 fl oz; NASEM 3.7 L / 3.0 L; pregnant/breastfeeding disabled, stage reset to `none`.
  - Download: `helpercove-water-intake-calculator.txt`; Escape resets form and hides results.
- **Network / Storage / Errors:** 1 request (`file://` only), 0 console/page errors, `localStorage`/`sessionStorage` length 0; CSP P0 exact.
- **Theme / Keyboard / Responsive:** Light and dark themes toggle in memory; 0 horizontal overflow at 320, 768, and 1280 px in both themes; Escape reset works.
- **Design B:** `body.tool.hue-text`, skip link, `.keep`, footer ledger link, 2 closed `<details>`, `[data-web-only]` hidden on `file://`.
- **Prior findings:** L3-1 to L3-4 (all Low, Accepted) reviewed and agreed; 0 security findings; 0 new QA findings.
- **Rubric:** CSP/0-Net PASS | Security PASS | Big 5 PASS | A11y/Theme PASS | Size PASS | Sync N/A | Redesign PASS.
- **Artifacts:** Drafted `reports/water-intake-calculator.json` (`final_signoff: PENDING`) and updated `audit/water-intake-calculator/AUDIT.md` (Pass #5 / Entry #5).

Verdict: CLEAN
