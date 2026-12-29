# gcf-calculator — Step 5 QA (batch-18, Antigravity (Gemini), 2026-12-27)

- Scope: Playwright headless Chromium (`file://`) on `src/gcf-calculator.html`, plus `batch-18-gate.txt` and `manifests/tools.json`.
- Prior findings verified:
  - L3-1 (Low, `[SEC:parse-list]` L388): confirmed Fixed (stray `[]` removed from JSDoc WHY line).
  - L3-2 (Low, `[SEC:gcd-big]` L335): confirmed Accepted (unused pure helper is harmless and documented).
  - S2-x: none (Step 2 CLEAN).
- Worked numbers: default `24, 36, 60` = `12`; `12, 18` = `6`; `1071, 462` = `21`; `17, 5` = `1`; `0, 5` = `5`; `48, 180, 36` = `12`; `1e12, 5e11` = `500,000,000,000`. Reset restores `12`.
- Big 5 inputs: empty, all-zeros (`0, 0`), negative (`-12, 18`), huge (`1000000000001, 5`), malformed (`abc`, `12.5`, `0x10`, `1e3`) all show `#errorBox` and hide `#results`.
- Request log: 0 external network requests, 0 console errors, 0 page errors.
- Theme / keyboard / viewports: light & dark toggle works; contrast 18.88/16.48 (light) and 18.73/17.14 (dark); 0 sideways scroll at 320/768/1280 px in both themes; Escape clears `#calcStatus` without deleting `#gcfValue`.
- Design B: `body.tool.hue-text`, `[data-web-only]` hidden on `file://`, footer has audit ledger link and 2 closed `<details>` panels.
- Rubric (1-7): CSP/0-Net PASS | Security PASS | Big 5 PASS | A11y/Theme PASS | Size PASS (28,150 B raw / 9,704 B gzip) | Sync N/A | Redesign PASS.
- New findings: none.

Verdict: CLEAN
