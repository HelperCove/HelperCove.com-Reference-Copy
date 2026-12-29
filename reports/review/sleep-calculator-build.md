# Build Report — Sleep Calculator (sleep-calculator), batch-19

- Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE), 2026-12-27
- File: src/sleep-calculator.html — 898 lines, 47,799 bytes raw, 14,566 bytes gzip
- Zones: 1 receipt Y · 2 CSS + Markup Y · 3 Pure Logic Engine Y · 4 DOM Controller Y
- Functions: 32 (all with JSDoc headers) · [SEC:] anchors: 19 · MSG objects: 1
- CSP: P0 exact line from src/template-master.html (connect-src 'none')
- Tool: Sleep Calculator, live path /file-and-text/sleep-calculator/, rank 116, body class tool hue-text

## Tag table (line numbers)

| Tag | Lines | Notes |
| --- | --- | --- |
| [SECURITY] | 269 | anchored TIME_RE, linear clock pattern (no ReDoS) |
| [LIMIT] | 255, 256, 257, 261, 262, 266 | cycles 6..1; cycle 60-120 min; latency 0-45 min; debounce 150 ms |
| [DECISION] | 260, 414, 674, 869 | live ranges, no health labels; whole-minute inputs only; execCommand copy fallback; hide site-only links on file:// |
| [ASSUME] | 258 | 90-minute cycle is a planner convention, not a medical standard |
| [TODO-REVIEW] | none | no open builder questions |

## Features vs live copy

- Kept: wake-up / bedtime modes with separate remembered times (07:00, 23:00); time input; 12/24-hour clock; Advanced cycle (60-120) and fall-asleep time (0-45); six rows 6 -> 1 cycles with "previous day"/"next day" labels; headline + detail text; Copy summary plain text with disclaimer; Reset to defaults; debounced live recompute; all four validation messages.
- Added: v2 Signs shell (skip link, band, cards, prose table, keep block, two footer details), theme toggle (memory only), 44 px targets, file:// hiding of site-only controls, aria live status lines.
- Changed: whole-minute cycle/latency only (decimal values rejected with the range message) so clock text never shows fractional minutes; the status line joins all errors with a space.
- Dropped: ads and ad slots, shared site header/settings button, tracking/analytics, service worker, print area, related-tools links, FAQ section (how-to, limits and defaults table stay in prose).

## Self-check (temp copy outside repo: v1-site/hc-scratch/sbx-sleep-calculator/page-test.html)

- Node smoke test (`node smoke.js`, DOM stub): 39 passed, 0 failed — default 07:00 wake rows (6 cycles 9:45 PM previous day to 1 cycle 5:15 AM), 24-hour format, bed 23:00 (6 cycles 8:15 AM next day), cycle 120 (6 cycles 6:45 PM previous day), bed 23:50 latency 0 (8:50 AM next day), blank defaults, invalid time/cycle/mode errors, decimal cycle, huge 1e309, negative latency, unicode and HTML time strings, summary text 8 lines, copy fallback status, reset values/mode/rows, theme toggle.
- Static scan: exact P0 CSP meta; 4 zone markers; 19 unique [SEC:] anchors; 32 named functions each with JSDoc above; no innerHTML/outerHTML/document.write/eval/new Function/localStorage/sessionStorage/fetch/XHR/WebSocket/Worker/wasm; no external script or link tags.
- Not run: browser rendering at 320/768/1280 px and real clipboard/theme visual checks — left for Steps 2-5 and 9.

## [IMPROVE] / [DECISION] notes

- [DECISION] Whole-minute inputs only: rejects 90.5 with the live range message; avoids "07.5" clock text from fractional modulo minutes.
- [DECISION] Escape does not reset the form; `type="time"` uses Escape to close the native picker, so Reset stays a button.
- [IMPROVE] None open.
