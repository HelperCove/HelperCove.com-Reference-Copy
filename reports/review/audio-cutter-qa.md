# audio-cutter: Step 5 QA (TESTER / RE_VERIFY) — 2026-12-28
Model: Antigravity (Gemini); target: `src/audio-cutter.html` via `file://` in headless Chromium; gate log: `reports/review/batch-27-gate.txt` (284 passed, GATE EXIT 0).

Checks run:
- CSP/0-Net (PASS): P2 meta exact (`connect-src 'none'`, `worker-src blob:`, `media-src blob:`); 0 external requests, 0 console/page errors across load, preview, WAV and MP3 export.
- Security (PASS): S2-1 verified in `[SEC:file-load]` (`MAX_SOURCE_SAMPLES` 2 h stereo 44.1 kHz across all held buffers); S2-2 verified in `[SEC:playback]` (`preview.rendering` guard + stale-token discard) and rapid Preview clicks + Stop ran cleanly; L3-1..L3-3 Accepted reasons confirmed.
- Big 5 & Worked Numbers (PASS): empty state disables preview/export; bad `.txt`, 0-byte `.wav`, corrupt `.wav` rejected with clear messages; 2 synthetic WAVs (1.0 s + 1.5 s) -> `0:02.500`, trim end `0.5` -> `0:00.500`, trim start `0.9` clamped to `0.49` with hint, Reset trim -> `0:01.500`, gap `1` -> `0:03.500`; WAV download 617,444 B (`RIFF`), MP3 download 84,636 B (`fffb`).
- Fallback (PASS): no-JS load shows H1 and 4 closed `<details>`; corrupt audio shows decode-error message.
- A11y/Theme & Design B (PASS): `hue-text`, `.keep`, footer ledger link + 2 closed `<details>`, `[data-web-only]` hidden on `file://`, theme toggle light -> dark, keyboard `ArrowRight` on trim slider (`0 -> 0.05`), 0 sideways scroll at 320/768/1280 px (empty and with clips).
- Size & Sync (PASS): 234,321 B raw / 77,993 B gzip (budget <= 10 MB / <= 3 MB); `sha256_dist` matches `manifests/tools.json`.

Findings: none.
Verdict: CLEAN

## Step 6 TESTER / RE_VERIFY — round 1 (2026-12-28)
Reviewer: Codex (QA fallback; Antigravity quota).

S2-1 (Med): Accepted (owner decision 2026-12-28). Verified the written acceptance, reason, residual and follow-up in fixes round 3 and ledger Fix #21. Targeted inspection of [SEC:constants] and [SEC:file-load] confirms MAX_FILE_BYTES 100 MB, MAX_CLIPS 10, MAX_FILE_SECONDS 3600, MAX_OUTPUT_SECONDS 7200, post-decode MAX_SOURCE_SAMPLES across all retained channels, and sequential decode queue. Rejected buffers are not inserted as clips.

Full PCM allocation in decodeAudioData still precedes duration/channel checks; untrusted compressed-container metadata cannot reliably bound expansion. Accepted residual: memory spike during decode of one oversized or multichannel local user-chosen file. Follow-up: browser decode-size preflight API or trusted container header length check. No source change this round.

Static acceptance/guard recheck only; no new browser/runtime or zero-network tests. Earlier Step 5 QA coverage remains as recorded. S2-2 remains Fixed per security round 3; no unrelated recheck. Ledger Fix #23 records current S2-1 status. Step 8 PR and Step 9 final sign-off remain pending.
CLEAN
