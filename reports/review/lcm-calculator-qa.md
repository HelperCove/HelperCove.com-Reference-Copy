# QA Report — LCM Calculator (`lcm-calculator`) — 2026-12-27

- **Step:** Step 5 TESTER (`RE_VERIFY`) · **Model:** Antigravity (Gemini) · **Batch:** batch-20
- **Gate:** `reports/review/batch-20-gate.txt` — `GATE EXIT 0` (236 passed), `lcm-calculator` `[OK]` (31,317 B raw / 10,517 B gzip, `sha256_dist` `76cab423bbd9c7dd70c196f833f2fb583b74429b84e1bc9d65a2c2d3974d9f7c`).
- **Worked numbers (Playwright, offline `file://`):** default `4, 6` -> `12` (`LCM(4, 6) = 12`); `12, 18` -> `36`; `5, 7, 9` -> `315`; `8, 12, 16` -> `48`; `1000000, 999999` -> `999,999,000,000`; `1000000000000, 999999999999` -> `999,999,999,999,000,000,000,000` with large-number note visible.
- **Big 5 inputs:** empty, single number, negative, decimal, zero, 21 numbers, `>1e12`, `>1,000` chars, XSS payload (`<img src=x onerror=alert(1)>, 6` -> 0 `<img>` nodes, plain text echo), unicode (`🎉, 6`) all show plain error, hide `#results`, disable `#copyBtn`.
- **Controls & keyboard:** `#showSteps` toggles `#stepsPanel`; `Escape` resets to `4, 6`; `#themeBtn` toggles `data-theme` (`light`/`dark`).
- **Layout & Design B:** `body.tool.hue-text`, exact P0 CSP, `.keep` has Download + Inspect Annotated Source, 2 closed footer `<details>`, `[data-web-only]` hidden on `file://`, 0 horizontal overflow at 320/768/1280 px in light and dark themes.
- **Network / Storage / Errors:** 0 external requests, 0 console errors, 0 page errors, 0 `localStorage`/`sessionStorage` entries.
- **Prior findings:** S2-* none (CLEAN); L3-1 (Low, Escape reset) and L3-2 (Low, CSSOM off-screen textarea) confirmed Accepted.
- **Rubric 1–7:** CSP/0-Net PASS · Security PASS · Big 5 PASS · A11y/Theme PASS · Size PASS · Sync N/A · Redesign PASS.
- **Findings:** none.

Verdict: CLEAN
