# Image Watermark — Step 5 QA (TESTER / RE_VERIFY, Antigravity (Gemini), 2027-01-01)

Checked: `src/image-watermark.html` (Zone 3 in Node + Playwright Chromium on `file://`), `python -I scripts/build_and_stamp.py --verify` (OK, 172 pages), `reports/review/batch-33-gate.txt` (373 passed, GATE EXIT 0).

## Verified fixes & accepted findings
- L3-2 / S2-2 (Med, Fixed): confirmed in Node — 4000x3000 with 120-char label shrinks to 47.43 px (at both 6% and 18%) and fits; regressions 640x480 (28.8 px), 120x80 (8 px), 1x1 (8 px) pass.
- S2-1 (Med, Fixed): confirmed — `addFiles` wraps decode loop in `setBusy(true)` / `finally { setBusy(false); }`; multi-file mixed drop completes cleanly.
- L3-1 (Med, Fixed): confirmed — `renderPreview` computes plan at `noteDimensions()` and scales context to preview; 120x80 PNG shows 8 px plan at `(117, 77)`.
- L3-3 (Low, Accepted): agreed — `fill` chain only inserts numbers and fixed corner names; no defect.

## Runtime, Spec & Design B checks
- CSP/0-Net: PASS — 0 remote requests, 0 console/page errors, `[data-web-only]` hidden on `file://`.
- Security: PASS — all Med findings closed; no innerHTML/eval/storage/network.
- Big 5 & Spec: PASS — defaults, tiled -30 deg (17 tiles, opacity resets 80->30->80), 120-char truncation, empty-text note, clamping (5-100%, `#ffffff` fallback), mixed drop errors (`.txt` + damaged `broken.jpg` + 3 valid PNGs), single (`small-watermarked.png`) and ZIP (`watermarked-images.zip`) downloads, duplicate names (`photo-watermarked-2.png`), SEO title/description and 3 FAQs match spec.
- A11y/Theme: PASS — `#themeBtn` toggles light/dark; `Tab` focuses `#wm-text`; footer `<details>` closed.
- Size: PASS — 47,705 B raw / 14,539 B gzip (budget <= 10 MB / <= 3 MB).
- Sync: PASS — `build_and_stamp.py --verify` OK; `sha256_dist` matches `manifests/tools.json`.
- Redesign (Design B): PASS — `body.hue-text`, no sideways scroll at 320/768/1280 px (`scrollWidth === clientWidth`).

Verdict: CLEAN
