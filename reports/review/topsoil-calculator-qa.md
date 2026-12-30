# topsoil-calculator — Step 5 QA (RE_VERIFY) — 2026-12-29

- Model: Antigravity (Gemini) · Batch: batch-28 · CSP: P0 (`connect-src 'none'`)
- Prior findings verified:
  - `L3-1 / S2-1` (Med): Closed — `<title>` is `Topsoil Calculator — Cubic Yards, Feet & Bags` (verified in source line 26 and live DOM).
  - `S2-2 / L3-2` (Low): Accepted — build report tag table omits `[SEC:]` anchors; all 18 anchors are present in source; docs-only gap, agreed.
- Checks run (Playwright Chromium on `file://` + `python -I scripts/build_and_stamp.py --verify`):
  - Spec test cases 1–10: all 10 passed (rect/circle, imperial/metric, bags 1/1.5 ft³ and 25 L, half-up 2 dp, litres 1 dp).
  - Big 5 inputs: empty, `0`, exponent `1e9`, XSS string rejected with inline `role="alert"` and Copy disabled; `file://` hides `[data-web-only]`.
  - Theme/Keyboard/Viewports: `#themeBtn` toggles theme; Enter calculates, Escape resets; no sideways scroll at 320 / 768 / 1280 px.
  - Design B & SEO: `hue-home`, skip link, `.keep`, 2 closed `<details>`, exact SEO title/description, FAQs 1–3, 10% settle note.
  - Privacy/Sync: 0 network requests, 0 console/page errors, 0 storage keys; `build_and_stamp.py --verify` OK; `sha256_dist` matches `manifests/tools.json`.
- Rubric:
  1. CSP/0-Net: PASS
  2. Security: PASS
  3. Big 5: PASS
  4. A11y/Theme: PASS
  5. Size: PASS (35,532 B raw / 10,957 B gzip)
  6. Sync: PASS
  7. Redesign: PASS
- New findings: none.

Verdict: CLEAN
