# QA report: audio-to-text (Step 5, TESTER / RE_VERIFY, Antigravity (Gemini), 2026-12-25)
Target: `../HelperCove.com-Download-Copy/dist/audio-to-text.html` (48,888 B raw / 15,982 B gzip; sha256 `feddd474082a8db2504569d9a15066388f9e4b267650588db6152e7fb9c47cff`; gate `batch-01-gate.txt` 49/49 EXIT 0).
Verdict: CLEAN (0 new Q5 findings; all 4 prior Fixed findings verified closed in browser; 0 Accepted findings).

Rubric (rows 1-7)
- 1 CSP/0-Net: PASS — Exact P1 CSP meta; 0 external requests; load made 1 HTML request; model download requested only the exact 12 manifest files under `/models/whisper-tiny-en-q8-v1/` (+ 1 local `blob:` worker URL); 0 requests during transcription; 0 storage (`localStorage`/`sessionStorage`/cookies/IndexedDB).
- 2 Security: PASS — All 12 model/runtime/licence files + `LICENSE.txt` match `manifests/models.json` bytes/SHA-256 on disk and in injected `MODEL_TABLE`; hostile filename & transcript (`<script>`, `<img onerror>`, emoji, reserved chars) rendered safely via `textContent` and sanitized on download.
- 3 Big 5: PASS — Empty (no model/no audio/no text/0-byte WAV), over-limit (>100 MB drop, 31-min WAV), corrupt/wrong-type (fake `.mp3`, `.txt`), hostile filename/edit, real speech (`speech-en.wav` -> `[0:00]`/`[0:03]` text, 15 words, 0.41x speed, Copy, `.txt`/`.srt`), silent 3 s WAV (`No speech was recognised`), Cancel transcription + recovery, Reset; 0 page/console errors.
- 4 A11y/Theme: PASS — Light/dark toggle via `#themeBtn` (0 storage); contrast >= 6.82:1 across all checked text/status/button/band pairs (disabled >= 10.36:1); 0 horizontal overflow at 320/768/1280 px in both themes; keyboard Tab to `.skip`, Enter on `#themeBtn`, `#dropzone` and footer `<summary>`.
- 5 Size: PASS — 48,888 B raw / 15,982 B gzip (budget <= 10 MB / <= 3 MB); 63,134,026 B (60.2 MB) models, MIT licence, 1024 MB min RAM.
- 6 Sync: PASS — `dist/audio-to-text.html`, `src/audio-to-text.html`, `manifests/tools.json`, `manifests/models.json` and `batch-01-gate.txt` all match post-Step-3 build.
- 7 Redesign (Design B "Signs"): PASS — Shell order exact, `body.hue-av`, tokens only, 0 gradients/shadows/web fonts, 2 closed footer `<details>`, Audit Ledger link, `.keep` offers no-AI twin (`audio-to-text-no-ai.html`), `local AI` tag on H1, `file://` verified.

Fallback tests: PASS
- Missing model file (404): shows `MSG.LOAD_FAIL` ("no-AI version"), `#fallback-link` points to existing `audio-to-text-no-ai.html`, run refuses (`MSG.NOT_LOADED`).
- One flipped byte: SHA-256 rejects with `MSG.HASH_FAIL` ("checksum"), run refuses (`MSG.NOT_LOADED`).
- Manifest-only requests: exact 12 manifest files requested, 0 extra HTTP requests, 0 outside site.

Prior findings verification
- F1 (`S2-1 / L3-1`, High, `[SEC:web-only]`): Closed — On `file://`, `[data-web-only]` hidden, nav/brand/band `href` stripped, `#fallback-link` + 2 prose twin links point to `https://helpercove.com/audio-to-text-no-ai.html`, clicking Download model shows `MSG.LOAD_FAIL` with 0 errors and 0 external requests.
- F2 (`S2-2 / L3-2`, Med, `[SEC:model-cancel]`/`[SEC:model-load]`): Closed — Verified Cancel during fetch, during 12th SHA-256 digest (0 workers started), and during `"Starting the AI engine"` (worker terminated, model stayed unloaded past deferred ready, run refused); subsequent retry loaded cleanly.
- F3 (`L3-3`, Low, `[SEC:reset]`): Closed — Single `setStatus` call in `src/` and `dist/`; Reset verified before and after model load.
- F4 (`L3-4`, Low, page text): Closed — Speed text reads "about 4 seconds for 10 seconds of clear speech (about 0.4 times real time)" (matches 0.41x measured).
