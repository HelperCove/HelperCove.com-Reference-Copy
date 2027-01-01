# QA Re-verify — qr-code-scanner (batch-32, Step 5 TESTER / RE_VERIFY)

- Date: 2026-12-31 | Model: Antigravity (Gemini) | Target: `src/qr-code-scanner.html`, `dist/` (`python -I scripts/build_and_stamp.py --verify` OK, `sha256_dist`: `c786c281884b617d3d8bdebe923691e1446c62adbe4903076c2ff2c7b3f0eaaf`).
- Gate log (`reports/review/batch-32-gate.txt`): 363 passed, GATE EXIT 0.
- Fixed findings verified in headless Chromium (`file://`):
  - **S2-1 / L3-1 (High/Med):** Confirmed Fixed. Deferred `getUserMedia` cancelled on tab switch; stale stream track stopped (`stoppedTracks === 1`), `video.srcObject === null`, `video.hidden === true`.
  - **S2-2 (Med):** Confirmed Fixed. With stub `BarcodeDetector` and inverted codes off, native detector is bypassed (`nativeCalled === 0`) and inverted QR reports "No QR code found."
- Accepted findings reviewed and agreed:
  - **L3-2 (Low):** Agreed (rare canvas/decode throw only).
  - **L3-3 (Low):** Agreed (builder report anchor range note only; builder report not edited).
- Spec & Big 5 (Playwright, `file://`): TC1 `Hello World` (Text), TC2 `https://helpercove.com` (URL + host confirm panel), TC3 WIFI (`TestNet`/`WPA`/`secret`), TC4 vCard (`Ada Lovelace`, `ada@example.com`), TC5 `mailto:` & `tel:`, TC6 blank white image (exact spec message), TC7 inverted QR on/off, TC8 `VEVENT` parse, TC9 malformed `WIFI:not-a-ssid` (Text + note), TC10 non-image & >20 MB rejected; `javascript:alert(1)` stays Text.
- Network / Errors / Dialogs: 0 external requests, 0 console/page errors, 0 browser dialogs.
- Design B & A11y/Theme: `body.hue-text`, `.keep`, 2 closed footer `<details>`, `[data-web-only]` hidden on `file://`, light/dark theme toggle works, 0 horizontal overflow at 320/768/1280 px in both themes; SEO title, meta description, 4 FAQs and "Scanned locally" line match spec.
- Rubric (1-7): CSP/0-Net `PASS` | Security `PASS` | Big 5 `PASS` | A11y/Theme `PASS` | Size `PASS` (309,749 B raw / 73,020 B gzip) | Sync `PASS` | Redesign `PASS`.
- Findings: none.

Verdict: CLEAN
