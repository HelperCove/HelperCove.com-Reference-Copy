# kinetic-typography-studio — Step 1 build report (Freebuff, 2026-12-30)

- File: `src/kinetic-typography-studio.html` — 52,734 B raw / 15,711 B gzip, 1,033 lines.
- Zones: Zone 1 receipt Y · Zone 2 CSS + markup Y · Zone 3 pure logic Y (lines 262–610) · Zone 4 DOM Y (612–1030).
- Functions: 35 `function` definitions (15 pure helpers in Zone 3, 20 controller/theme helpers and handlers).
- Anchors: 15 `[SEC:]` anchors: constants 263, math 304, ease 325, time 353, preset 354, text 403, split 418, layout 443, render 538, export 575, controller 614, events-controls 901, events-actions 938, theme 969, web-only 1018.
- CSP: exact P0 meta line copied from `src/template-master.html` (`connect-src 'none'`). P0, no AI, no network, no storage, no external files. Uses Canvas 2D, `MediaRecorder` and `canvas.captureStream` (no worker, no wasm, no library).
- Body class `tool hue-text` (File & Text hub). Design B shell from the template (band, workspace card, keep, fun-fact, support-note, prose, footer with ledger link and 2 closed details).

## Tag table

| Tag | Line | Note |
|---|---:|---|
| `[LIMIT]` | 264 | text 120 code points; duration 1–10 s; 30 fps; stagger 0–0.60 s; size 24–240 px |
| `[ASSUME]` | 281 | frame sizes and preset numbers are taken from the spec |
| `[DECISION]` | 962 | first view shows a finished frame at 0.8 s so the page never opens blank; Reset returns to t = 0 per spec |
| `[SECURITY]` | — | none used; risky blocks are marked with `[SEC:...]` anchors |

No `[TODO-REVIEW]` left.

## Built vs the spec

- Inputs: text area (default `HELLO` / `WORLD`, 120 code point cut with note "Text cut at 120 characters"; no `maxlength` so the cut note can show), preset (6), split (line/word/char, reset by preset), stagger 0–0.60 s, duration 1–10 s, aspect (vertical 1080×1920 default, landscape 1920×1080, square 1080×1080), size 24–240 px, text colour `#ffffff`, background `#05070d`. Buttons: Play/Pause, Restart, Export WebM video, Save PNG frame, Reset. Readout `t.t s / D.D s`.
- Presets: exact table from the spec (split, stagger, unitDur, easing, motion, scaleFrom). Easing: `easeOutExpo`, `easeOutBack`, `easeLinear`; Pulse Wave uses `sin(πu)` and `min(1, u/0.2)`.
- Outputs: `renderFrame(ctx, state, t)` shared by preview and export; export uses `canvas.captureStream(30)` + `MediaRecorder` with MIME order vp9 / vp8 / webm and downloads `kinetic-typography.webm`; PNG through `canvas.toBlob("image/png")` as `kinetic-typography.png`; unsupported browser shows "Video export is not supported in this browser — use Save PNG frame".
- Rules: unit progress with `snap9` (float noise snapped to 9 decimals so the worked test cases are exact), global fade over the last 0.4 s, pad = round(0.08 × short side), `fitSize` with optional 4th `shortSide` argument (defaults to W so `fitSize(W, S, M)` matches the test rows), line height 1.15 × size, block centred, char split keeps space advances, spaces are never units.
- Limits: 120 code points, 1–10 s, 30 fps, no audio, no font upload, system fonts only, no storage, no network.
- Prose: How to use (3 steps), Limits and notes, 3 closed FAQ `<details>` from the spec. Footer has the ledger link and the 2 closed details from the template.
- SEO: title `Kinetic Typography Studio — Animated Text Video, Free and Private`; meta description exactly as the spec.

## [DECISION] and [IMPROVE] notes

- `[DECISION]` `PREVIEW_START = 0.8`: page load draws a finished default frame (0.75 s schedule) instead of a blank canvas; Reset still stops at t = 0.
- `[DECISION]` `snap9`: progress and fade are rounded to 9 decimals so `unitProgress(0.45, 1, 0.15, 0.6)` is exactly 0.5 and `globalFade(3.7, 4)` is exactly 0.75.
- `[DECISION]` `fitSize(W, S, M, shortSide)`: 4th argument optional (default W) to satisfy the 3-argument test rows and the landscape pad rule.
- `[DECISION]` Recording stops at t = D and saves the final faded frame; no audio track (spec).
- `[IMPROVE]` None needed for this page. The fuller local studio (audio, custom fonts, JSON projects, MP4) is out of scope per spec.

## Self-check run (temp copies outside the repo)

- Node on the extracted Zone 3: test rows 1–12 pass (easing values, progress, fade, presets incl. Pulse Wave and Whip Rotate, fitSize 120/90, line/word/char splits, 120/121 cut, emoji code points, recording text, file names). Exit 0.
- Node with a fake canvas context: `buildLayout` + `renderFrame` — word line centres 891/1029 px, auto-fit shrink 240 → 90, char split space advance 20 vs 40 px, empty text safe, t = 0 draws no text, t = 1 draws 2 units, Typewriter at 0.06 s draws A then B only. Exit 0.
- Playwright (Chromium headless, `file://`): load shows 36,021 non-background pixels at 1080×1920 and readout `0.8 s / 4.0 s`; Play/Pause label toggles; preset switch resets Split/Stagger (slam: line 0.20; typewriter: char 0.05); 121 chars shows the cut note and clears it; Reset restores `HELLO\nWORLD` at `0.0 s / 4.0 s`; Save PNG downloads `kinetic-typography.png`; Export (1 s) downloads `kinetic-typography.webm` (94,974 bytes) and restores buttons; 0 horizontal overflow at 320 px; 0 network requests; 0 console/page errors.
- Static: CSP meta equals template P0; no `innerHTML`, `outerHTML`, `document.write`, `eval(`, `new Function`, `fetch(`, XHR, WebSocket, sendBeacon, localStorage, sessionStorage, indexedDB, cookie, or `http://` in the file; only two https links (GitHub source and ledger).
- Dark theme, 768 px and real download folder not visually checked (gate covers the rest).
