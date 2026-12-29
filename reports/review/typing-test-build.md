# Build report — typing-test (batch-10, Step 1 BUILDER / SELF_SMOKE)
Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE subagent), 2026-12-26. File: `src/typing-test.html`, 1,212 lines, 61,030 B raw / 18,133 B gzip.
Live copy ported: `v1-site\TypingTest` (index.html, assets/typing-core.js, assets/passages.js, assets/app.js, assets/styles.css, TODO.md).
Zones: all 4 present (Zone 1 receipt line 1; Zone 2 CSS 28-128, markup 132-272; Zone 3 engine 275-539; Zone 4 controller 541-1208).
Functions: 43 named functions, each with a JSDoc header; `[SEC:]` anchors: 30, all unique.
No `[DECISION]`, `[ASSUME]` or `[TODO-REVIEW]` tags; 11 `[SECURITY]` tags (engine) and 6 `[LIMIT]` tags.

## Tag table
| Line | Tag | Where |
|---|---|---|
| 280 | LIMIT | `DURATIONS` [15, 30, 60, 120] seconds |
| 282 | LIMIT | `TICK_MS` 100 ms timer step |
| 283 | LIMIT | `MAX_TYPED_CHARS` 2000 (input cap) |
| 284 | LIMIT | `MAX_PASSAGE_CHARS` 1200 (span guard) |
| 285-286 | LIMIT | `NOTICE_MS` 3500, `COPY_MS` 4000 |
| 349 | SECURITY | round1 |
| 363 | SECURITY | wpm |
| 379 | SECURITY | accuracy |
| 394 | SECURITY | computeResults (clamps) |
| 415 | SECURITY | scoreTyped |
| 436 | SECURITY | validateDuration |
| 453 | SECURITY | normalizeTyped (flatten + cap) |
| 468 | SECURITY | pickPassage (wraps index, caps text) |
| 485 | SECURITY | timerState |
| 501 | SECURITY | formatTime |
| 515 | SECURITY | buildSummary (text layout) |
Controller anchors: state 542, tick 583, render-passage 608, render-highlight 632, render-live 660, status 693, copy 731, download 789, render-summary 815, busy-ui 834, events-input 851, events-buttons 1002, events-keys 1055, theme 1081, web-only 1131, controller 1144.

## Features vs live copy
Kept: durations 15/30/60 (default)/120 s; five original passages (text unchanged, IDs harbor/library/bread/garden/skill); timer starts on first keystroke; live gross WPM, accuracy, typed, correct; letter highlight (correct dark, wrong red wavy, current outlined); progress bar; Finish / Enter / time out / end of passage; summary (gross WPM, net WPM, accuracy, typed, correct, incorrect, time used, passage); Restart; New passage; Copy results; paste and drop block with notice; textContent only; same formula (1 word = 5 chars).
Added: Design B "Signs" shell (band, workspace card, .keep, prose, FAQ closed details, footer); Download summary as `helpercove-typing-test.txt`; Escape resets the test; named input cap 2,000 chars; named notice/status timers; `setPhaseUi` for button states.
Dropped (old site parts): ads, tracking, service worker, shared header/footer, breadcrumb, JSON-LD/FAQ schema, related links, Save-as-PDF-free (none on live); no storage, no history, no leaderboard (same as live).

## Self-check (temp copy outside the repo: hc-scratch/sbx-typing)
- Static: P0 CSP exact; 0 `http://`/`fetch(`; no innerHTML/outerHTML/document.write/eval/new Function/localStorage/sessionStorage; 4 zone markers; 30 unique anchors; `PENDING_STAMP` once; JSDoc header before every function.
- `node --check` on the inline script: OK.
- Headless Chromium (Playwright 1.66.1) from `file://`: 49/49 checks passed. Engine parity against live `assets/typing-core.js`: 11 wpm, 9 accuracy, 5 computeResults, 8 scoreTyped cases + duration, normalize, pickPassage, timer, time format, summary text and 5 passages all equal. UI: default render; live typing 13 correct + 1 wrong (92.9%); paste notice; Escape reset + focus; duration chips; Finish summary and button states; Copy status; Download `helpercove-typing-test.txt` with the right text; New passage; Enter finish; 15 s countdown auto-finish; theme toggle; `.keep` hidden on `file://`; no sideways scroll at 320/768/1280 px; 0 requests; 0 console errors.
- Not run: the repo gate (the router runs it) and a real clipboard write (status message only).
- Notes: with real elapsed time a very quick finish shows a high WPM (same as live); Backspace edits the textarea and live counts update from the full text (same as live); the 15 s auto-finish test waited 15 s.
