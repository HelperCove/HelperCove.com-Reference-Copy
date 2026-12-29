# countdown-timer — Step 1 build report (Freebuff, batch-13, 2026-12-26)

File: `src/countdown-timer.html` — 1,946 lines, 90,680 B raw / 23,806 B gzip. CSP: exact P0 (`connect-src 'none'`). Design B "Signs", `body.tool.hue-text`.
Zones present: Y (Zone 1 metadata receipt, Zone 2 CSS + markup, Zone 3 pure logic, Zone 4 DOM controller). Functions: 80 named functions, every one with a JSDoc header. `[SEC:]` anchors: 27, unique. One `MSG` object holds all user text; `textContent` only; no storage, no network, no worker, no wasm.

## Tag table (line numbers)
| Tag | Line | Note |
|---|---|---|
| LIMIT | 264 | Countdown fields hours 0..999, minutes 0..999, seconds 0..999; longest 999:59:59 |
| LIMIT | 265 | Label and focus task cut at 80 characters (maxlength on inputs too) |
| LIMIT | 266 | Pomodoro focus 1..180, short break 1..60, long break 1..120, long break every 2..12 rounds |
| SECURITY | 380 | Number-field text read with Number() + isFinite only; no eval, no NaN output |
| SECURITY | 405 | URL query read with URLSearchParams; label cut to 80 characters |
| DECISION | 966 | No storage: today's completed-focus count lives in memory only and resets on reload |
| DECISION | 967 | Live page's browser notification and screen wake lock dropped (extra permissions); beep + flashing title remain |
| SECURITY | 1046 | Local Web Audio oscillators only; no audio file, no network |
| SECURITY | 1094 | Clipboard write of plain text only; no markup written |
| ASSUME | 1095 | On file:// the async clipboard may be blocked, so legacyCopy (textarea + execCommand) runs |
| SECURITY | 1690 | Summary is plain text; download uses a local Blob URL, so no network request |
| DECISION | 1691 | Copy summary replaces the live Copy link (a saved file:// copy has no shareable address); ?duration= and ?label= still load |
| DECISION | 1793 | Escape resets the active tab in addition to the live Space (start/pause) and R (reset) keys |
| SECURITY | 1888 | Optional ?duration= and ?label= query read once at start; bad values fall back to 5 minutes |

No `[TODO-REVIEW]` left open. `[SEC:]` anchors: constants, messages, format-time, parse-countdown, parse-share, format-clock, format-parts, countdown-core, stopwatch-core, pomodoro-core, day-key, world-clock-core, state, helpers, audio-beep, copy, tabs, countdown-ui, stopwatch-ui, pomodoro-ui, clock-ui, summary, render-queue, keyboard, theme, web-only, init.

## Features kept vs live (`v1-site\CountdownTimer`, assets/timer.js + app.js)
- Kept: Countdown tab (presets 1/3/5/10/15/25/45/60 min, hours/minutes/seconds, optional label, Start/Pause/Resume, Reset, timestamp timing, beep x3, outline + flashing title); Stopwatch tab (ms display via performance.now, Start/Pause/Resume, Lap, laps list with Fastest/Slowest tags, Copy laps, Reset); Pomodoro tab (focus/short/long lengths, long break every N rounds, optional auto-start, Start/Pause, Reset phase, Skip phase, Reset all, focus-round counter, beep 2/1 on phase change, tab title); World Clock tab (same 10 cities via Intl.DateTimeFormat); Space / R keyboard keys with typing guard; local Web Audio two-tone beep; theme toggle; skip link and 44 px targets.
- Added for v2: Design B shell (band, workspace card, .keep, prose, footer with ledger link + 2 closed details); Copy summary and Download summary (.txt, fixed name `helpercove-countdown-timer.txt`) for the active tab; Escape resets the active tab outside fields; `[data-web-only]` hidden and own links unlinked on file://; all text in `MSG`; named limits.
- Dropped vs live (declared): ads/tracking/service worker/shared header/footer, breadcrumb, JSON-LD and FAQ schema, related links; `localStorage` for today's Pomodoro count (now memory only — resets on reload); browser Notification and Wake Lock (both need extra permissions; beep + title flash still signal the end); Copy link button (replaced by Copy summary; the `?duration=&label=` query is still read on load); unused helper `parseDurationString` and `buildShareQuery`.

## Self-check (temp copy in `v1-site\hc-scratch\sbx-countdown-timer`, repo file byte-identical)
- `node --check` on the extracted script: pass. Static scan: P0 CSP exact, 0 `innerHTML`/`eval`/`Function`/storage/network text, all inputs labeled, 27 anchors, 80 function headers.
- Engine parity vs live `assets/timer.js` in Node: **1,477 checks, 0 diffs** (parse grid + odd values, format, countdown/stopwatch/Pomodoro flows, long-break schedule, laps + ties, world clock, share query, typing guard). Two deliberate differences: the Pomodoro state no longer carries the unused `task` field, and `formatStopwatch(NaN)` returns `00:00.000` instead of the live `NaN:NaN.NaN`.
- Headless Chromium from `file://` with the network off: **124/124 checks**. Covers: load with 0 requests / 0 errors / 0 CSP violations; exact P0 CSP; file:// hides `.keep`, nav, brand and category hrefs; 2 closed footer details; light and dark contrast >= 4.5:1 on body, band, note and primary button; countdown presets, draft typing, 7 invalid-input messages, start/pause/resume, finish (beep path, status `Time is up: Tea`, flash outline, title flash), start after finish, reset; Space/R/Escape keys and typing guard; stopwatch laps, fastest/slowest tags, copy laps, pause, reset; Pomodoro clamping, task line, start, skip, reset phase, reset all, finish to short break with auto-start and today count 1, break finish; world clock 10 rows valid; Copy summary and Download summary for all four tabs (filename and text); theme toggle; no sideways scroll at 320/768/1280 px in both themes on all four tabs; no storage writes; label XSS kept as text.
- Not run: repo gate (`scripts/build_and_stamp.py`), real OS clipboard, screen reader, real audio output.
