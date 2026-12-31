# document-scanner — Step 5 QA report (Antigravity (Gemini), 2026-12-31)

- Target: `src/document-scanner.html` (file:// Playwright Chromium) + `manifests/tools.json` + `reports/review/batch-31-gate.txt` (353 passed, GATE EXIT 0) + `build_and_stamp.py --verify` (OK).
- Spec worked numbers (10/10 PASS): `orderCorners`, identity & trapezoid `solveHomography` (±1e-6), `destinationSize` 2400×1800, `grayscale` 76/150/29, `bwPixel` 0/255, `validateQuad` ("Adjust the corners"), `pageSizePoints` Fit 842×421 / A4 595.28×841.89 / Letter 612×792 (24 pt margin centered), 3-page PDF `helpercove-scan.pdf`.
- Fixes re-verified:
  - L3-1 & S2-1 (Fixed): mocked `getUserMedia` + `play()` rejection stops tracks (`stopped=1`), serialized start and leave cleanup confirmed.
  - S2-2 (Fixed): 21-file upload caps at "20 of 20 pages"; `projectGen` guards reset during decode.
  - S2-3 (Fixed): transparent PNG exported to JPG has pure white background (`rgb(255,255,255)`).
  - S2-4 (Fixed): `Shift+ArrowRight` on `.crop-handle` moves corner from `4%` to `12.3333%` and retains focus.
  - L3-2 (Accepted): axis-aligned best-effort auto-detect matches spec; agreed.
- Big 5 & runtime: 0 network requests, 0 console/page errors, 0 storage writes; exact P0 CSP (`connect-src 'none'`); SEO title, meta description, and all 4 FAQs match spec.
- Design B & A11y/Theme: `body.tool.hue-text`, 2 closed footer `<details>`, `[data-web-only]` hidden on `file://`, theme toggles light↔dark, no sideways scroll at 320/768/1280 px.
- Rubric: CSP/0-Net PASS · Security PASS · Big 5 PASS · A11y/Theme PASS · Size PASS (582,624 B raw / 226,271 B gzip) · Sync PASS · Redesign PASS.
- Findings: none.
Verdict: CLEAN
