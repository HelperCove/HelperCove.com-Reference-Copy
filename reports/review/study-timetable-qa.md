# study-timetable — Step 5 QA report (TESTER / RE_VERIFY, Antigravity (Gemini), 2027-01-01)

- **Page:** `src/study-timetable.html` (P0 CSP, `610,890 B` raw / `231,508 B` gzip, `sha256_dist`: `4d19360fe7870385a2d513fdb1333c205c92ddc748d15fcf20ce7529b9347b99`).
- **Build & sync:** `python -I scripts/build_and_stamp.py --verify` PASS (203 pages, hashes, sizes, models and licences match); gate log `reports/review/batch-40-gate.txt` 435 passed.
- **Fixes verified:**
  - `S2-1` (Fixed): Node `importJson` replaces `__proto__`/`constructor` IDs with `sub1`/`sub2` and keeps names `toString`/`valueOf`.
  - `S2-2` (Fixed): Node `importJson` keeps `restDay: 3` while falling back `bufferDays: 99` to `1` and `sessionMinutes: 5` to `50` with warning.
  - `S2-3` (Fixed): `MAX_SESSIONS` (20000) and `MAX_IMPORT_BYTES` (5000000) enforced; Chromium `file://` rejected >5 MB upload on `#load-json-input` with too-large message.
  - `L3-1` (Fixed): `<title>` matches spec (`Study Timetable Maker — Exam Revision Planner with PDF Timetable, Offline`).
  - `L3-2` (Accepted): Agreed — per-slot `todayCount` reset is required for spec test case 4 worked numbers.
- **Spec & Big 5:** Node tests match spec (TC1 dates, TC2 times, TC4 45 sessions / Math 23 / 1150 min / History 22 / 1100 min); meta description and all 3 FAQs match spec.
- **Browser (`file://` Chromium):** 0 external requests, 0 console/page errors, 0 storage keys; theme toggle (`#themeBtn`) switches `light` -> `dark`; 0 sideways scroll at 320 / 768 / 1280 px.
- **Design B "Signs":** `body class="tool hue-text"`, header, `.band`, `.keep`, footer with 2 closed `<details>`, 5 `[data-web-only]` nodes hidden on `file://`.
- **Rubric (rows 1–7):** CSP/0-Net PASS · Security PASS · Big 5 PASS · A11y/Theme PASS · Size PASS · Sync PASS · Redesign PASS.
- **Findings:** none.

Verdict: CLEAN
