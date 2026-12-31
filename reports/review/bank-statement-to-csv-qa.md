# bank-statement-to-csv — Step 5 QA (TESTER / RE_VERIFY, Antigravity (Gemini), 2026-12-31)

- Scope: Playwright headless Chromium on `file://` (`src/bank-statement-to-csv.html`), `python -I scripts/build_and_stamp.py --verify`, gate log (`reports/review/batch-31-gate.txt`), and spec `bank-statement-to-csv.md`.
- CSP/0-Net: PASS. Exact P0 CSP (`connect-src 'none'`); 0 external requests, 0 console errors, 0 page errors.
- Security: PASS. S2-1/L3-1 verified (`=`, `+`, `@` prefixed with `'` in CSV/TSV; amounts untouched). S2-2 verified (imported `02/30/2026` sets `aria-invalid`, disables Download/Copy). S2-3 Accepted reason agreed (spec sets only 25 MB cap; 76-row PDF parsed in ~4 ms).
- Big 5: PASS. Empty file, `.txt` wrong type, damaged PDF, >25 MB file, and scanned PDF all show exact spec messages.
- Spec & worked numbers: PASS. Spec test cases 1–5, 7–11 pass; sample statement parses 8 rows (4,362.50 in / -1,430.10 out / 2,932.40 net, 0 flagged). SEO title, meta description, and 3 FAQs match spec.
- A11y/Theme: PASS. Light/dark theme toggle works (`data-theme`); 0 px horizontal overflow at 320, 768, and 1280 px.
- Size: PASS. 1,588,042 B raw / 432,807 B gzip (within 10 MB / 3 MB budget).
- Sync: PASS. `build_and_stamp.py --verify` OK; `sha256_dist` matches `manifests/tools.json`.
- Redesign (Design B): PASS. `tool hue-text`, band, `.keep`, 2 closed footer `<details>`, `[data-web-only]` hidden on `file://`.
- Findings: none.

Verdict: CLEAN
