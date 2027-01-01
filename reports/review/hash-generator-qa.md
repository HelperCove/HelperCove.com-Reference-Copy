# Step 5 QA (RE_VERIFY) — hash-generator (2027-01-01)

- Model: Antigravity (Gemini) · Batch: batch-34 · CSP: P0 · Dist SHA-256: `1aed797a8797de3dc59564717e0be8ea82f05ce122aaf03194a5cd6856b4b3b8`
- Gate log: `reports/review/batch-34-gate.txt` (383/383 passed, exit 0); `python -I scripts/build_and_stamp.py --verify` OK (177 pages).
- Playwright runtime suite (`file://`, Chromium): 28/28 PASS, 0 FAIL, 0 network requests, 0 console/page errors, 0 storage writes.
- Spec test cases (TC1–TC10): `abc` & `""` for SHA-256/MD5/SHA-1, `abc` SHA-512, UTF-8 `é` SHA-256, file bytes `abc` SHA-256, uppercase compare Match, SHA-384 default off — all PASS.
- Big 5 inputs: empty text, 200 KB text, XSS `<img src=x onerror=alert(1)>`, UTF-8 `é`, oversized file (>100 MB) — all PASS.
- Theme & responsive: theme toggle works; no sideways scroll at 320/768/1280 px; Design B "Signs" shell (`hue-text`, `.keep`, 2 closed footer `<details>`, `[data-web-only]` hidden on `file://`); SEO title & meta description match spec.
- S2-1 (Med, Fixed): verified in Chromium with a deferred slow file read followed by a 104,857,601-byte file drop — status shows "File is over 100 MB" and `#results` stays empty after slow read resolves. Closed.
- S2-2 / L3-2 (Low, Accepted): build report tag table omits `[SEC:format]`; not a source defect. Agreed.
- L3-1 (Low, Accepted): file mode re-reads file on compare keystroke/toggle; output is correct, polish only. Agreed.
- Rubric: CSP/0-Net PASS · Security PASS · Big 5 PASS · A11y/Theme PASS · Size PASS · Sync PASS · Redesign PASS.

Verdict: CLEAN
