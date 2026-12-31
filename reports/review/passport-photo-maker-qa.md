# passport-photo-maker — QA re-verify (Step 5 TESTER / RE_VERIFY, Antigravity (Gemini), 2026-12-31)

- Scope: `src/passport-photo-maker.html` (Playwright Chromium `file://`), Node pure-function checks, `build_and_stamp.py --verify`, gate log `reports/review/batch-31-gate.txt`.
- Gate & sync: `batch-31-gate.txt` 353/353 passed (GATE EXIT 0); `build_and_stamp.py --verify` OK (162 pages); `sha256_dist` `f1716d991271116d6a1f2b88802dca0138f930f06cb1b6587b351a0c0426d74f`.
- Spec & worked numbers: all 11 spec test cases pass (`parseDimension`, `computeBaseCrop` 544.44x700, `orientedSize`, `computeCropRect` 400x514.29 at y=42.86, `clampPan` 200/-200, `isLowResolution`, `buildSheetLayout` 6x 588x588 with cuts 600 & 600/1200, filenames, `backgroundFillColor`, JPG 420x540 & transparent PNG 420x540 alpha 0/255). SEO title, meta description, 2026-12-31 date note, and 3 FAQs match spec.
- Big 5 & runtime: empty file, wrong type, corrupt JPG, 250x250 low-res warning, and 3000x3000 large image all produce exact spec messages/behaviour; 0 external requests, 0 console/page errors.
- Design B & A11y/Theme: `hue-text`, `.keep`, footer ledger link + 2 closed `<details>`, `[data-web-only]` hidden on `file://`, theme toggle works, no sideways scroll at 320/768/1280 px in light and dark themes.
- Fixes verified:
  - L3-1 / S2-2 (Fixed): 63 brush strokes keep stroke 1 erased in preview, JPG (corner white, centre red) and PNG (corner alpha 0, centre alpha 255).
  - L3-2 / S2-1 (Fixed): 3000x3000 quadrant image rotated 90 deg + flipped horizontal exports 600x600 JPG matching preview quadrants.
  - L3-3, L3-4, L3-5 (Accepted): reasons agreed (fixed short status literals; nested button keyboard opens picker once; harmless hidden `#preview-empty`).
- Rubric (1-7): CSP/0-Net PASS | Security PASS | Big 5 PASS | A11y/Theme PASS | Size PASS | Sync PASS | Redesign PASS.
- Findings: none.

Verdict: CLEAN
