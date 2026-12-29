# random-picker — Step 1 build report (Freebuff, batch-13, 2026-12-26)

File: `src/random-picker.html` — 1,709 lines, 87,062 B raw / 23,568 B gzip. CSP: exact P0 (`connect-src 'none'`). Design B "Signs", `body.tool.hue-text`, 4 zones.
Zones: Zone 1 metadata receipt (L1-17), Zone 2 CSS (L28-138) + markup (L142-319), Zone 3 pure logic (L322-784), Zone 4 DOM controller (L786-1706).
Functions: 47 top-level named functions, every one with a JSDoc header (plus 1 nested helper `fallback` inside `copyText`, L855). `[SEC:]` anchors: 50, all unique.

## Tag table (line numbers)
| Tag | Line | Note |
|---|---|---|
| LIMIT | 324 | Hard caps: 2 MB import, 10,000 items, 200 history rows, 2..10 teams, 100 people per team, 1,000 numbers, 20 dice, 1 coin flip |
| LIMIT | 620 | Number range size capped at `MAX_RANGE` (2^32) because `randomInt` draws one uint32; a larger range shows "That range is too large." |
| PERF | 644 | Unique pool holds at most `UNIQUE_POOL_LIMIT` (100,000) numbers |
| ASSUME | 721 | Wheel slices start at the top (-PI/2) and the pointer sits at top center, so the winner center must land under the pointer |
| DECISION | 789 | Saved presets from the live tool are dropped: v2 P0 pages store nothing on the device |
| SECURITY | 924 | Imported file text and name are untrusted: local `FileReader.readAsText`, size capped, shown with `textContent` |
| SECURITY | 929 | File text parsed as plain lines only, never as markup |
| DECISION | 1112 | Wheel colours alternate ink and background from the theme variables (no gradients, no purple) |
| LIMIT | 1113 | Above `MAX_WHEEL_DRAW_SLICES` (120) the wheel draws a plain disc with the item count |
| DECISION | 1405 | Export names fixed: `helpercove-random-picker-YYYYMMDD.txt` and `.csv` |
| DECISION | 1612 | Escape resets draws and results only (not the list) and is ignored inside text, number and select fields |

No `[TODO-REVIEW]` left open. Anchors: constants, messages, messages-fill, random-source, random-int, shuffle, parse-list, parse-csv, parse-import, draw-winners, deal-teams, parse-range, random-numbers, dice, coin, wheel-angle, wheel-target, datestamp, to-csv, result-text, state, status, copy, tabs, list-render, import, reset, draw-action, wheel-pointer, wheel-draw, wheel-note, wheel-spin, teams, numbers, dice-ui, coin-ui, download, export, events-list, events-tabs, events-picker, events-wheel, events-teams, events-more, events-export, events-keys, wheel-theme-sync, init, theme, web-only.

## Features kept vs live (`v1-site\RandomPicker`)
- Kept: Picker tab (list add/remove/clear/sample, no-repeat option, history with clear, draw one/many), Wheel tab (spin with pointer and winner highlight), Teams tab (2..10 teams, balanced deal), Numbers tab (min/max/count, unique option), Dice tab (1..20 dice, sides), Coin tab (heads/tails), TXT/CSV import (2 MB cap) and TXT/CSV export, live region status messages, keyboard operation.
- Added for v2: Design B shell (band, workspace card, `.keep`, prose, footer with ledger link + 2 closed details); Reset draws; Escape reset; fixed export names `helpercove-random-picker-YYYYMMDD.txt/.csv`; 2^32 range cap; theme toggle.
- Dropped vs live (declared `[DECISION]`/`[LIMIT]`): saved presets (browser storage), ads/tracking/shared header/footer, breadcrumb, JSON-LD and service worker; wheel drawing capped at 120 slices with a plain disc above it.

## Self-check (temp copy in `v1-site\hc-scratch\sbx-random-picker`, repo file byte-identical)
- `node --check` on the extracted script: pass. Static scan: exact P0 CSP, no `innerHTML`/`eval`/`Function`/storage/network text, 50 unique anchors, JSDoc on every top-level function, `textContent` only.
- Headless Chromium from `file://` with the network off (`test.cjs`): **86/86 checks** — load with 0 requests / 0 errors / 0 CSP violations; `.keep`, brand and category links hidden/removed on `file://`; picker draws/history/no-repeat/errors; wheel spin; teams; numbers; dice; coin; TXT/CSV export and import; 2 MB cap; XSS text stays text; Escape; theme; no sideways scroll and contrast ≥ 4.5:1 at 320/768/1280.
- Core parity vs live `assets/core.js` (`core-check.cjs`): all equal except one intended change — the 2^32 range cap returns "That range is too large." for a 9,000,000,000 range (live core had no cap).
- Not run: repo gate (`scripts/build_and_stamp.py`), real OS clipboard, screen reader, full Big 5 sweep past 10,000 lines (the 10,005-line fill run hit the turn limit).

## Open notes for review
- `[PERF]`: the list input handler takes about 1.5 s with 10,000 items (turn-limit-limited check; wheel drawing is capped at 120 slices, so this is the list render, not the wheel). The item cap is 10,000; Step 2/3 can decide if a lower cap or faster render is needed.
- `[LIMIT]` line 620: range cap 2^32 is a deliberate difference from the live core (prevents unbounded loops).
