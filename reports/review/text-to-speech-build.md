# Build report — text-to-speech (batch-25, Step 1 BUILDER / SELF_SMOKE, Freebuff)

- File: `src/text-to-speech.html` — 1101 lines, 58,269 bytes raw, 16,911 bytes gzip.
- Zones: Y (Zone 1 receipt, Zone 2 CSS + markup, Zone 3 pure logic, Zone 4 DOM controller). 4 zone markers as in `src/template-master.html`.
- CSP: P2 exact line from `docs/01` (`connect-src 'none'; worker-src blob:; media-src blob:` and `'wasm-unsafe-eval'`).
- Functions: 34 named functions plus 3 IIFE/handler closures (theme, web-only, keydown). JSDoc header on every named function.
- Anchors: 21 `[SEC:]` anchors (Zone 3: constants, clamp, counts, validate, chunk, player-state, snippets, filename; Zone 4: state, messages, voices, meta, controls, speak, playback-controls, copy, export, snippets-ui, events, theme, web-only). 1 anchor per block.
- File size cap: none (owner rule). No AI model; no model block needed.

## Tag table (line numbers)

| Tag | Line | Block |
|---|---:|---|
| `[LIMIT]` | 267 | `[SEC:constants]` — 10,000 chars, 180-char chunks, rate 0.5–2, pitch 0–2, 50 snippets, 60-char title, 20 s URL revoke |
| `[DECISION]` | 281 | `[SEC:constants]` — Stage 1 only (no audio download); saved snippets kept in memory only, no browser storage |
| `[DECISION]` | 559 | `[SEC:state]` — state in memory only, no browser storage, cookies or network |
| `[SECURITY]` | 676 | `[SEC:speak]` — text goes only to the browser Speech Synthesis API, nothing leaves the device |
| `[SECURITY]` | 814 | `[SEC:copy]` — clipboard write of user text, selection fallback, no network |
| `[SECURITY]` | 844 | `[SEC:export]` — local Blob download with time-stamped `.txt` name, URL revoked after 20 s |
| `[SECURITY]` | 877 | `[SEC:snippets-ui]` — snippet title/text built with createElement and textContent only |

`[ASSUME]`: none. `[TODO-REVIEW]`: none.

## Features vs the live copy (`v1-site\TextToSpeech`)

- Kept: textarea with 10,000-character cap and character / reading-time / spoken-time counters; device voice list (`getVoices`, `voiceschanged`); speed 0.5×–2× and pitch 0–2 sliders with live labels; Play / Pause / Resume / Stop; chunking (sentence, comma, space, hard cut, 180 chars); pure player state machine; Copy script with selection fallback; Save plain text `.txt` with `helpercove-script-YYYYMMDD-HHMM.txt` name; snippet add / load / delete with 50-item cap and 6-word default title; clear error messages for empty text, over-limit, no voices, no Speech Synthesis API; "audio download not available yet" note; impersonation warning; offline, zero network.
- Added (v2): Design B "Signs" shell, `hue-text` band, theme toggle in memory, skip link, Clear button, footer ledger link + 2 closed details, FAQ in closed details, time-stamped save, no ads/tracking/shared header.
- Changed: saved snippets stay in memory only and clear on reload (v2 forbids localStorage/sessionStorage); the page says so. MP3 download was not offered by the live tool, so it stays not available.
- Dropped vs live: localStorage snippet persistence, JSON-LD, ads, shared site header/settings button, old styles. Word/sentence highlighting was never offered by the live tool either.

## Self-check

- CSP meta equals P2 line; `connect-src 'none'`; no external resource in the file (the 2 `https://` strings are the footer ledger link and the Inspect link).
- Zero `innerHTML`, `outerHTML`, `document.write`, `eval(`, `new Function`, `localStorage`, `sessionStorage`.
- All ids used by `$()` exist in the markup; 0 missing. All `<details>` are closed by default (no `open`).
- `node --check` on the inline script: exit 0.
- Pure logic tests (Zone 3 extracted to a temp file outside the repo, Node): PASS — clamp rate/pitch, counts, reading/speech time, format, validate empty/too long/ok, chunk limit/merge/empty, player state play/pause/resume/stop/chunkEnd/error, snippet sanitize/50 cap/remove, filename.
- No browser run in this sandbox (speech output cannot be heard headless). Voice/playback UI is untested in a live browser; the gate and QA cover it.

## Notes

- [IMPROVE] A future local speech model could add MP3 export, but no model passed the size/speed gate.
- [DECISION] Escape clears the page only when focus is not in a text field, so a user cannot wipe typed text by accident.
