# certificate-maker — Step 5 QA (batch-40, TESTER / RE_VERIFY, Antigravity (Gemini), 2027-01-01)

- **Scope:** `src/certificate-maker.html`, `dist/certificate-maker.html` (verified via `build_and_stamp.py --verify`), spec `_team/specs/build/certificate-maker.md`, build/security/lead/fixes reports, `batch-40-gate.txt` (435 passed, exit 0).
- **Fixes verified:**
  - L3-1 (Med, Fixed): Verified in real `file://` Chromium dark theme — `#sig-pad` surface is white (`rgb(255, 255, 255)`), drawn stroke renders dark (`#111111`), and preview SVG embeds `<image>`.
  - L3-2 (Med, Fixed): Verified in Chromium — editing `#f-date` mid-batch PDF run kept the snapshotted filename `helpercove-certificate-batch-20261231.pdf`.
  - L3-3 (Low, Fixed): Verified in Chromium — PNG signature upload reports `Signature added.` from `MSG`.
  - L3-4, L3-5 (Low, Accepted): Agreed with stated reasons (blank pad click cleared by Remove signature; `Date.UTC` year 0-99 unreachable via date input).
- **Spec & Big 5:** Node checks PASS for TC1-TC9, TC11, TC14 (formatDate, A4/Letter 1x/2x pagePixels, pdfPoints, 5 required-field labels, default state, parseBatch 3 & 205->200 cap, exportName, 120-char truncation, SVG XML escaping, 6 templates, 5 seals). Browser checks PASS for empty required fields (`aria-invalid="true"` + alert), Reset, bad file upload rejection, 0 external requests, 0 console/page errors, 0 storage.
- **Design B / A11y / Theme:** `body.tool.hue-text`, footer 2 closed `<details>`, `file://` hides `[data-web-only]`, dark theme toggles cleanly, 0 sideways scroll at 320 / 768 / 1280 px.
- **Sync & Size:** `build_and_stamp.py --verify` OK (625,074 B raw / 240,621 B gzip; `sha256_dist` `9e7a6138fefcbe86b87b27d36cf3646925087efb5a0c605938a25c37e145c94f`).
- **Rubric:** CSP/0-Net PASS · Security PASS · Big 5 PASS · A11y/Theme PASS · Size PASS · Sync PASS · Redesign PASS.
- **Findings:** None.

Verdict: CLEAN
