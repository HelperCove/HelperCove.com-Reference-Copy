# collage-maker — Step 5 QA report (Antigravity (Gemini), 2026-12-26)

Page: `src/collage-maker.html` (dist `42,790 B` raw / `13,023 B` gzip, `sha256_dist: f8024ebd72b0...`, P0).
Gate: `reports/review/batch-12-gate.txt` passed (156/156, `collage-maker.html` offline + CSP checks OK).

## Checks run (Playwright headless Chromium, `file://`, offline)
- Request log: 0 network requests, 0 console/page errors, 0 CSP violations.
- Worked numbers: 100×100 + 150×100 (gap 16) → `266 × 100 px` (Side by Side), `150 × 266 px` (Top to Bottom); + 100×120 → `316 × 346 px` (2-Column Grid).
- Big 5 & hostile inputs: `.txt` skipped with message; `<img src=x onerror=alert(1)>.png` rendered as text (0 injected `img[onerror]`); Escape clears and shows `Cleared.`.
- Design B & responsive: `body.hue-text`, `.keep`, `#themeBtn`, 2 closed footer `<details>`, `[data-web-only]` hidden on `file://`; no horizontal scroll at 320/768/1280 px; theme toggles light ↔ dark.

## Fix & acceptance verification
- S2-1 (Med, Fixed): Verified in browser — 10001×10001 PNG (>100 MP) rejected with `too large to hold in memory`, list remains `No images loaded`.
- S2-2 (Low, Accepted): Agreed — `<first>-joined.png` is documented live behavior, sanitized, download attribute only.
- L3-1 (Low, Fixed): Verified in `[SEC:layout]` — `Object.prototype.hasOwnProperty.call(LAYOUTS, opts.layout)`.
- L3-2 (Low, Fixed): Verified in `[SEC:name]` — `[SECURITY]` comment matches `sanitizeBaseName`.

## Rubric (Step 5 TESTER / RE_VERIFY)
CSP/0-Net: PASS · Security: PASS · Big 5: PASS · A11y/Theme: PASS · Size: PASS · Sync: N/A · Redesign: PASS

Verdict: CLEAN
