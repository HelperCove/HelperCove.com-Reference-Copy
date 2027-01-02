# QA Review — label-maker (batch-38, Step 5 TESTER / RE_VERIFY)

- Tester: Antigravity (Gemini), 2027-01-01.
- Scope: `src/label-maker.html`, `reports/review/label-maker-{build,lead,fixes,security}.md`, `reports/review/batch-38-gate.txt`, spec `C:\WEBSITES\_team\specs\build\label-maker.md`.
- Build & stamp: `python -I scripts/build_and_stamp.py --verify` OK (`sha256_dist` `3e2990580a6111ce327bf67e71f81f977f3d7d2d8d24a021947b89536bb26362`, 594,578 B raw / 228,681 B gzip).
- Engine & worked numbers (Node, temp script deleted): spec cases 1–11 verified (Letter 3×2 capacity 6, neededW 178.4 / neededH 226.2; 4-col overflow 232.2 > 215.9 exact message; A4 round 3×5; startAt 0/4 paging; 13 labels = 3 pages; CSV comma/semicolon/unclosed quote; text shrink/warnings; `pdfSafe` `Café €5`/0 and `??`/2; invalid project JSON errors).
- Fixes verified:
  - S2-1 (Fixed): `return` preset keeps `66.675` mm in engine (`gridH` 136.35) and UI `#labelH`.
  - S2-2 (Fixed): `detectDelimiter` handles quoted and multiline headers (`"a,b,c";d`, `"a\nb,c,d";e` -> `;`).
  - S2-3 (Fixed): 150-column CSV maps columns 149/120/101 without cap.
  - S2-4 (Fixed): `MAX_CSV_FILE_BYTES` (800,000) and `MAX_PROJECT_FILE_BYTES` (4,194,304) reject oversized uploads in Playwright file-picker (`#csvFile`, `#loadFile`) with named messages.
- Accepted findings agreed: L3-1 (hub link check deferred to Step 9), L3-2 (round label PDF square text layout inside 16% inset per `[DECISION]`).
- Browser checks (Playwright Chromium, `file://`, temp script deleted): 0 network requests, 0 console/page errors, 0 `localStorage`/`sessionStorage`; Big 5 XSS/Unicode safe; SEO title, meta description and 3 FAQs match spec; Design B shell, hue, `.keep`, 2 closed footer panels, `[data-web-only]` hidden on `file://`; no sideways scroll at 320/768/1280 px; theme toggle and keyboard Tab work.
- Rubric: CSP/0-Net PASS · Security PASS · Big 5 PASS · A11y/Theme PASS · Size 594,578 B raw / 228,681 B gzip · Sync PASS · Redesign PASS.
- Findings: none.

Verdict: CLEAN
