# Time Zone Converter — Step 5 QA Report (batch-37) — 2027-01-01

Tester: Antigravity (Gemini), Step 5 TESTER / RE_VERIFY.
Scope: Playwright (Chromium, `file://`), `build_and_stamp.py --verify`, spec cases 1–11, Big 5, Design B, prior findings.

## Rubric (rows 1–7)
- CSP/0-Net: PASS — exact P0 CSP (`connect-src 'none'`), 0 non-file requests, 0 console/page errors, 0 storage writes.
- Security: PASS — prior findings verified: S2-1/L3-1 (report gap) Accepted, S2-2 (fixed-width regex bounds) Accepted, L3-2 (spec decision) Accepted, L3-3 (onSourceChange JSDoc) Fixed.
- Big 5: PASS — invalid dates (`1969-12-31`, `2026-02-30`) and time (`24:00`) fall back to defaults without errors; unknown zone refused; 9th city refused.
- A11y/Theme: PASS — light/dark theme toggle works; 0 sideways scroll at 320, 768, and 1280 px.
- Size: PASS — `62,119 B raw / 17,720 B gzip` (within <= 10 MB / <= 3 MB budget).
- Sync: PASS — `python -I scripts/build_and_stamp.py --verify` passes (192 pages, canonical `sha256_dist` `a2d3aba8324c...` matches `manifests/tools.json`); `batch-37-gate.txt` 413/413 passed.
- Redesign (Design B): PASS — `body.tool.hue-text`, `.keep` (Download + Inspect Annotated Source), prose + 3 spec FAQs, footer ledger link + 2 closed panels, `[data-web-only]` hidden on `file://`.

## Spec verification
- Cases 1–7, 11: NY/London/Berlin/Tokyo, Sydney next-day, winter offsets, Kolkata UTC+5:30 / Kathmandu UTC+5:45, NY & Berlin DST gaps/overlaps, 12-hour format all match spec.
- Cases 8–9: Planner shows no good overlap with Tokyo or on weekend `2026-06-14`.
- SEO: `<title>`, `<meta name="description">`, and all 3 FAQs match spec.

Findings: none.
Verdict: CLEAN
