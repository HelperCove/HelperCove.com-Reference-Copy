# Voice Changer — Step 5 QA (RE_VERIFY, Antigravity (Gemini), 2027-01-01)

- **Target:** `src/voice-changer.html` / `dist` (P0, `connect-src 'none'`, 224,558 B raw / 74,896 B gzip).
- **Build & stamp verify:** `python -I scripts/build_and_stamp.py --verify` OK (182 pages, hashes/sizes/licences match); canonical `sha256_dist` = `3853f5399bba63cdfbbd1925605cb0e920bebf9165b2ef97e7a34f6c1236f03d`. Gate log `batch-35-gate.txt` passed 393/393.
- **Worked numbers & spec (Node + Playwright, 48/48 passed):**
  - `semitonesToRatio` (0, ±5, ±12), `validateSemitones` (5, 5.5, 0.25, 13, empty, null, abc), `validateDuration` (300, 300.1, 0).
  - 440 Hz 1.0 s pitch shift (+5, +12, −5, −12): exact 44,100 frames, dominant frequency within <5%.
  - Mono→stereo duplication, 48 kHz→44.1 kHz resample (44,100 frames), robot 55 Hz ring-mod (no DC drift), `filenameFor` WAV/MP3, WAV 176,444 B, `formatDuration(65.4)` = `1:05.4`, MP3 encode >1 KB.
- **Browser (`file://`, Playwright Chromium):**
  - 0 external requests, 0 console/page errors; `[data-web-only]` hidden; P0 CSP intact.
  - Design B "Signs": `hue-text` on body, `.keep`, skip link, 3 FAQs + 2 footer details, SEO title/description, impersonation note, lamejs LGPL credit.
  - Responsive 320/768/1280 px: no horizontal overflow; theme toggle works; pitch `aria-invalid` inline error works; real 1 s WAV upload → Process WAV & MP3 → `blob:` download (`helpercove-voice-YYYYMMDD.wav|mp3`) → Clear resets state.
- **Findings re-verification:** S2-1 (Fixed), S2-2 (Fixed), L3-1 (Fixed) confirmed closed; S2-3, L3-2, L3-3 (Accepted) reasons agreed.
- **Rubric:** CSP/0-Net PASS | Security PASS | Big 5 PASS | A11y/Theme PASS | Size PASS | Sync PASS | Redesign PASS.

Verdict: CLEAN
