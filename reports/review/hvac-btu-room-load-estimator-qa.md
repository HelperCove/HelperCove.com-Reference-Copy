# hvac-btu-room-load-estimator — Step 5 QA (RE_VERIFY), Antigravity (Gemini), 2026-12-30

- Scope: `src/hvac-btu-room-load-estimator.html` (file:// Playwright), `manifests/tools.json`, `reports/review/batch-29-gate.txt` (326/326 OK), `python -I scripts/build_and_stamp.py --verify` (OK).
- Spec & worked numbers: Cases 1–9 all match (300 ft²/6,000 BTU/h/0.50 ton/1.76 kW; sunny 6,600; 10 ft 7,500; sunny+poor 7,300; 4 people 7,200; kitchen 10,000; garage 12,700; metric 27.00 m²/290.63 ft²/5,800 BTU/h/1.70 kW; 30×30 27,000 BTU/h/7.91 kW). Case 10 invalid inputs (L=0, H=5, people=2.5) show inline errors and hide result. Over-60,000 branch shows multi-unit message.
- SEO, disclaimer & FAQs: title, meta description, disclaimer and 3 FAQs match spec.
- Prior findings:
  - S2-1 (Low, Fixed): confirmed in `[SEC:messages]`, `[SEC:result-format]`, `[SEC:controller]`, `[SEC:copy]` and at runtime (over-60,000, red-field status, copy-no-result status all show). Closed.
  - L3-1 (Low, Accepted): Escape resets form; documented in build/events comment, no data leaves page. Agreed.
  - L3-2 (Low, Accepted): empty-note wording after unit switch; status line already prompts Calculate. Agreed.
- Runtime & Design B: 0 network requests, 0 page/console errors, 0 storage; `hue-home` on body; `file://` hides `[data-web-only]`; `<details>` start closed; theme toggle works; Escape resets; no horizontal overflow at 320, 768, 1280 px.
- Rubric: CSP/0-Net PASS · Security PASS · Big 5 PASS · A11y/Theme PASS · Size PASS (33,628 B raw / 10,856 B gzip) · Sync PASS (`sha256_dist` verified) · Redesign PASS.
- Findings: none.
Verdict: CLEAN
