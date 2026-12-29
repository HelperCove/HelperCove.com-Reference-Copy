# Build report — angle-converter (batch-17, Step 1 Freebuff)

- File: `src/angle-converter.html` — 56,770 B raw / 17,068 B gzip; 1155 lines.
- Zones: Zone 1 Y, Zone 2 Y, Zone 3 Y, Zone 4 Y. Functions: 35. `[SEC:]` anchors: 21.
- CSP: exact P0 meta (`connect-src 'none'`); no network, CDN, storage, worker or wasm.
- Design B "Signs": body class `tool hue-home`; band, workspace card, `.keep`, prose, ledger footer with 2 closed details; works from file://.

## Tag table — [SEC:] anchors

| Anchor | Line | Anchor | Line |
| :--- | ---: | :--- | ---: |
| [SEC:messages] | 296 | [SEC:constants] | 331 |
| [SEC:unit-map] | 366 | [SEC:parse-input] | 383 |
| [SEC:format-number] | 405 | [SEC:compute] | 477 |
| [SEC:result-text] | 562 | [SEC:state] | 626 |
| [SEC:dom-get] | 636 | [SEC:dom-build] | 664 |
| [SEC:render-table] | 722 | [SEC:status] | 740 |
| [SEC:copy-feedback] | 754 | [SEC:copy-fallback] | 785 |
| [SEC:copy] | 818 | [SEC:render-error] | 877 |
| [SEC:render] | 927 | [SEC:events] | 977 |
| [SEC:theme-apply] | 1089 | [SEC:theme-init] | 1102 |
| [SEC:web-only] | 1133 | 

## Risk and review tags

| Tag | Line | Note |
| :--- | ---: | :--- |
| [SECURITY] | 384 | angle text checked by strict decimal regex + Number() + isFinite before any formula |
| [SECURITY] | 786 | copy fallback uses execCommand on a hidden textarea that is removed after use |
| [SECURITY] | 819 | clipboard text comes only from formatted numbers in lastCopy (plain text) |
| [SECURITY] | 878 | error text goes in the alert box through textContent; aria-invalid toggled |
| [SECURITY] | 928 | render writes result, equation, table cells and labels with textContent only |
| [LIMIT] | 334 | MAX_INPUT_CHARS = 64; longer angles are refused before Number() |
| [LIMIT] | 341 | MAX_DECIMALS = 10; most fixed decimal places accepted |
| [LIMIT] | 344 | COPY_FEEDBACK_MS = 1600; copy button label time |

[DECISION] none in code (see Notes). [ASSUME]: none. [TODO-REVIEW]: none. [PERF]: none (UNITS has 8 fixed rows; no user-sized loops).

## Features vs the live tool

- Kept: 8 units (degree, radian, turn, gradian, arcminute, arcsecond, milliradian, compass point) grouped in the From/To selects; same radian factors (`Math.PI`); precision modes Auto (10 sig. digits), 0-10 decimals and Scientific; Normalize 0-360 display wrap with raw + normalized line; Swap; Reset; Copy result; Copy all conversions; all-units table with the target row highlighted; live status line; same messages and limits.
- Added: v2 Design B shell (band, workspace card, .keep, prose, ledger footer); `role="alert"` error box with `aria-invalid`; `aria-current` on the target table row; Escape resets; [LIMIT] 64-character input cap and 10-decimal cap; copy buttons disabled when the result is blank or invalid.
- Dropped: ads, tracking, old site header/footer, breadcrumb, related links, service worker and settings panel. No storage was in the live tool; none here.

## Self-check (run on a temp copy outside the repo)

- `node --check` on the inline script: pass.
- Static scan: exact P0 CSP meta; no `innerHTML`, `outerHTML`, `document.write`, `eval`, `new Function`, `localStorage`, `sessionStorage`, `fetch`, `XMLHttpRequest`, worker or wasm; only `https://` links are the two GitHub anchors from the template; `PENDING_STAMP` present; 4 zone markers present.
- Playwright (Chromium headless, `file://`, temp copy outside the repo): 49/49 checks pass. Covers default 1 deg = 0.01745329252 rad, 180 deg = 3.141592654 rad, 90 deg = 100 gon / 0.25 turn / 324000 arcsec / 1570.796327 mrad, Reset, Swap (1 rad = 57.29577951 deg), precision 2, Scientific, Normalize (370 -> 10, 360 -> 0, -10 -> 350 deg, raw line shown), un-normalized -10 deg, Big 5 (empty shows neutral and disables copy, 0, -45, 1e400, 1,000, .5, 1.2e3, 70-char too long), Copy result and Copy all feedback, Escape reset, theme toggle, .keep hidden on file://, 0 external requests, 0 console or page errors, no sideways scroll at 320/768/1280 px, exact P0 CSP meta.
- Big 5 inputs: empty (neutral, copy off), zero (0 deg), negative (-45 deg), huge (1e400 -> out of range), malformed (1,000 and 70 chars -> clear error).

## Notes

- [DECISION] The 64-character input cap is new: the live regex accepted any length. It bounds work before Number() and gives a clear message.
- [DECISION] Escape triggers Reset (v2 template keyboard rule). The live tool had no Escape handler.
- [DECISION] Number formatting uses toPrecision/toFixed/toExponential (no thousands separators), the same as the live calc.js, so copied values paste into spreadsheets cleanly.
- [DECISION] "milliradian" is the true 0.001 rad unit; a NATO mil (1/6400 turn) is not offered, same as the live tool (text explains the difference).
- [IMPROVE] The all-units table sits in the prose section so the Design B shell order (band, workspace, .keep, prose, footer) stays exact.
