# motion-studio — Step 5 QA (TESTER / RE_VERIFY, Antigravity (Gemini), 2027-01-02)

- **Target:** `src/motion-studio.html` (CSP P2, no-AI engine, `batch-39`), `sha256_dist`: `9af13c5b78633cf952d4b593f86b13d2d31d8662df629fb3128e21d6ddf8fd96`.
- **Gate & Sync:** `python -I scripts/build_and_stamp.py --verify` PASS (198 pages, hashes, sizes, models, licences match); `reports/review/batch-39-gate.txt` 425/425 PASS.
- **Step 2 & Step 3 Verification:**
  - Security (`motion-studio-security.md`): CLEAN, 0 findings.
  - L3-1 Fixed: `[SEC:apply-comp-settings]` verified in Chromium (`file://`) — blank Width triggers `MSG.BAD_NUMBER` ("Enter a finite number within the shown range."); 99999/-5 clamp to 4096/16.
  - L3-2 Fixed: `[SEC:handle-transform-input]` verified in source (blank/whitespace treated as NaN -> `MSG.BAD_NUMBER` and `renderProperties()`).
  - L3-3 Fixed: Zone 1 receipt Lead line updated (`findings 5 / fixed 3 / accepted 2`).
  - L3-4, L3-5 Accepted: stated reasons agreed (read-only builder report stale risk-tag lines; greppable `[SEC:]` inside JSDoc).
- **Playwright `file://` Checks (Chromium):**
  - **CSP/0-Net:** PASS — exact P2 CSP, 0 external requests, 0 page errors, 0 console errors.
  - **Big 5:** PASS — empty layer list (New), malformed `.hcmotion` rejected with clear message, huge/negative comp values clamped (4096x16), Unicode+markup text (`héllo 😀 <script>alert(1)</script>`) stored as text only (script count unchanged), blank text draws nothing; Demo loads 5 layers.
  - **A11y/Theme & Design B:** PASS — 0 px sideways scroll at 320/768/1280 px; light/dark `#themeBtn` toggles; `[data-web-only]` hidden on `file://`; 0 `.ad-slot`; 2 closed footer `<details>`; `body class="tool hue-text"`; title and meta description match spec.
  - **Size:** PASS — 158,426 B raw / 46,512 B gzip (under 10 MB / 3 MB budget).
- **Findings:** None (0 new Q5 findings).

Verdict: CLEAN
