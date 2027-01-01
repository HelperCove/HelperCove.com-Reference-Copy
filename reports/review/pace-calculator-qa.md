# Running Pace Calculator — Step 5 QA (RE_VERIFY, Antigravity (Gemini), 2027-01-01)

- Target: `src/pace-calculator.html` (`file://`), `manifests/tools.json`, `reports/review/batch-36-gate.txt`
- Build verify: `python -I scripts/build_and_stamp.py --verify` OK (187 pages; `sha256_dist` `be62c0b12889207634f473bb1ec98a63aefe2baf458fd7ffbb761da363930b44`; 35,415 B raw / 10,785 B gzip).
- Playwright Chromium (`file://`): 33/33 checks passed; 0 network requests, 0 console/page errors, 0 storage keys.
- Worked spec cases 1–10: default 5 km / 25:00 (5:00 /km, 8:03 /mi, 12.00 km/h, 7.46 mph); Half 5:00 -> 1:45:29; Marathon 4:30 -> 3:09:53; 12 km 4:30 -> 0:54:00; Distance 30:00 @ 6:00 -> 5.00 km; 5 mi / 40:00 -> 8:00 /mi, 4:58 /km, 12.07 km/h, 7.50 mph; 10 km -> 10 rows; 1 km / 3:59 -> 3:59 /km, 6:25 /mi, 15.06 km/h; 1.5 km / 7:30 -> 2 rows; 150 km -> 100 rows + cap note.
- Big 5 & validation: distance 0, time 0, pace 0, seconds 60, non-numeric ("abc"), and 5000-char string all rejected cleanly with spec messages; Reset restores defaults.
- Fixes verified: S2-1/L3-1 (`MAX_FIELD_CHARS` = 24 + linear decimal regex) closed; S2-2/L3-2 (`resultIsFinite()` + `MSG.tooExtreme`) closed; L3-3 (spec hub path vs brief path) Accepted.
- Design B, A11y & viewports: P0 CSP (`connect-src 'none'`), `hue-home`, `.keep`, 2 closed footer `<details>`, `[data-web-only]` hidden on `file://`, SEO title/description & 3 FAQs match spec; theme toggle & Escape guard work; no sideways scroll at 320/768/1280 px.
- Rubric: CSP/0-Net PASS | Security PASS | Big 5 PASS | A11y/Theme PASS | Size PASS | Sync PASS | Redesign PASS.
- Findings: none.
Verdict: CLEAN
