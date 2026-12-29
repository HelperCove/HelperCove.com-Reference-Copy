# Build report — audio-to-text-no-ai (P0, typing aid; no transcription)

Wave 1 relabel, 2026-12-29, Freebuff Desktop. Source: `src/audio-to-text-no-ai.html` (1146 lines); main AI page is `audio-to-text.html`.

## Size and shape (temp harness build with scripts/build_and_stamp.py)
- Dist: **70,916 B raw / 20,894 B gzip** (budget 10 MB / 3 MB).
- Zones present: Y (all 4 zones and markers). Functions: 40 declarations, each with a JSDoc header; 15 `[SEC:]` anchors; `@include _shared/image-io.js` inlined.
- CSP profile: P0, exact string (`connect-src 'none'`); no models, no hc-models meta.

## Changes
- Relabelled clearly as a **typing aid with an audio player and NO speech recognition / NO transcription** in the Zone 1 name, title, meta description, h1, band text, drop hint, initial status, READY message, keep box and prose ("What this tool does not do" now opens "This page is a typing aid, not transcription").
- Prominent link to the AI version `/audio-to-text.html` in the band ("Open the AI version for automatic speech-to-text"), keep box and prose; the AI version is described as the main Audio to Text page.
- Kept all player features (play/pause, speed, jump back, A-B loop, timestamps), TXT/SRT downloads, 100 MB / 1 h limits, keyboard shortcuts, theme button, saved-copy hook and footer ledger link (`audit/audio-to-text-no-ai/AUDIT.md`).
- No behavioural removal; the page still never loads a model and makes no network requests.

## Tags (line numbers in src/audio-to-text-no-ai.html)
| Tag | Lines |
|---|---|
| [LIMIT] | 263, 265, 437, 753, 812 |
| [SECURITY] | 422, 538, 753, 882, 1104 |
| [DECISION] | 486, 525, 577 |
| [TODO-REVIEW] | none |
| [ASSUME] | none |

## Self-check
- `node --check` on extracted script with the shared include: OK.
- Browser (built/minified page, temp harness): h1 shows "Audio to Text - Type a Transcript (No AI)"; no page/console errors; 2 links to `audio-to-text.html`; file load of `scripts/fixtures/speech-en.wav` → "Audio ready. Typing aid only: this page does not transcribe speech…"; file:// offline load: no request, error or CSP violation; no network requests after load; only local request is the page itself. Empty download click → "There is no transcript text yet…" (no NaN/undefined).

**Updated figures (2026-12-29, after the wave review fixes):** src 66,835 B / 1,160 lines; dist 72,500 B raw / 21,162 B gzip.
