# Build report — acceleration-converter (batch-17, Step 1 Freebuff builder)

- File: `src/acceleration-converter.html` — 64,928 B raw / 17,530 B gzip; 1201 lines.
- Zones: Zone 1 receipt YES, Zone 2 CSS+markup YES, Zone 3 pure logic YES, Zone 4 DOM controller YES.
- Functions: 34 named + 1 anonymous handler (35 total). `[SEC:]` anchors: 17.
- CSP: exact P0 meta (`default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none';`).
- SHA-256 (dist): `PENDING_STAMP`.
- Builder/annotator: Freebuff Desktop (Step 1 subagent), 2026-12-27.

## Tag table ([SEC:] anchors and line numbers)

| Block | Line | Block | Line |
| :--- | ---: | :--- | ---: |
| [SEC:constants] | 414 | [SEC:parse-number] | 440 |
| [SEC:format-number] | 464 | [SEC:convert] | 564 |
| [SEC:helper-logic] | 608 | [SEC:messages] | 655 |
| [SEC:constants-ui] | 688 | [SEC:state] | 697 |
| [SEC:dom-refs] | 704 | [SEC:render-utils] | 737 |
| [SEC:render-table] | 777 | [SEC:render-main] | 804 |
| [SEC:copy] | 889 | [SEC:helper-render] | 972 |
| [SEC:events] | 1083 | [SEC:theme] | 1134 |
| [SEC:web-only] | 1184 | | |

## Risk and review tags

| Tag | Line | Note |
| :--- | ---: | :--- |
| [LIMIT] | 419 | MAX_FIXED_DIGITS = 10: highest fixed decimal count in Precision |
| [LIMIT] | 420 | AUTO_DECIMALS_MAX = 10: Auto mode decimal cap |
| [LIMIT] | 421 | AUTO_SIGNIFICANT_DIGITS = 15: digits kept in Auto mode before trimming |
| [SECURITY] | 441 | `parseNumber`: regex gate + `Number()` + finite check on user text (maxlength 40/30) |
| [SECURITY] | 904 | `legacyCopy`: textarea value only, `execCommand("copy")` in try/catch, node removed after use |

No `[DECISION]`, `[ASSUME]`, `[TODO-REVIEW]` or `[PERF]` tags in the file; decisions and limits are noted below.

## Features vs the live tool (v1-site/AccelerationConverter)

- Kept: 7 units (m/s², cm/s², Gal, ft/s², g, km/h/s, mph/s) grouped as live; default 1 g → m/s²; value box (maxlength 40, decimals/sign/scientific); From/To selects; Swap; Precision Auto/0-10/Scientific; result equation + line; Gal (Galileo) note; all-units table (7 rows); Copy result; Copy all conversions; Reset; optional average-acceleration helper (mph/km/h, start speed, end speed, time > 0, negative = average deceleration, maxlength 30); all live messages and limits; factors and worked examples prose; 8 FAQ items.
- Added: v2 Design B "Signs" shell (band, workspace card, `.keep`, prose, footer with ledger link + 2 closed details); `aria-live` result boxes kept; copy buttons disabled when no valid result; `aria-invalid` on the field at fault; table cells use textContent only.
- Dropped: ad slot and adsbygoogle script, old site header/footer/settings panel, JSON-LD and meta/OG tags, `/assets` scripts and styles, "Related converters" links (they point to live-only URLs), old service worker/manifest. No storage or network existed in the live tool; none here.

## Self-check (run outside the repo)

- `node --check` on the inline script: pass.
- Pure-logic test in Node (zone 3 extracted): 54/54 pass. Covers parse (blank, malformed, "1e400" large, "1e-400" small, "+2", "-0"), format (auto, fixed 0-10, sci, 1e-7 and 1e11 auto→scientific, negative zero, thousands commas), all 7 units, 1 g = 9.80665 m/s², 1 g = 32.1740485564 ft/s², 100 km/h/s = 27.7777777778 m/s², 1 g = 980.665 Gal, helper 0→60 mph in 6.5 s = 4.1265230769 m/s² (0.4207882485 g), negative speed, zero time, overflow, unknown unit, prototype-safe UNIT_MAP.
- Playwright (Chromium headless, `file://`): 54/54 pass. Covers default render, table rows, input/select/precision changes, blank prompt, malformed/huge/tiny errors with `aria-invalid`, negative value, Gal note, Swap, Reset, Copy result (status line), helper accel/decel/zero-time/negative/partial/kmh/Reset, theme toggle, `.keep` and nav hidden on `file://`, no sideways scroll at 320/768/1280 px (light and dark), 0 external requests, 0 console or page errors.
- Static scan: exact P0 CSP; no `innerHTML`, `outerHTML`, `document.write`, `eval`, `new Function`, `localStorage`, `sessionStorage`, `fetch`, `XMLHttpRequest`, worker, wasm, or external resource.

## Notes

- Sources: standard gravity g0 = 9.80665 m/s² (BIPM SI Brochure, exact); ft/s² = 0.3048 m/s², mph = 0.44704 m/s, km/h = 1000/3600 m/s (NIST SP 811).
- [DECISION] Unit `<option>` groups are static in the markup (same ids and values as the live selects); the live tool built them in JS. No behavior change.
- [DECISION] Helper result shows Auto precision in m/s² and g, as the live tool does.
- `parseNumber` limit: the two input boxes cap text at 40 and 30 characters (maxlength), so the anchored regex runs on short text only.
- The two `https://` links (Inspect Annotated Source, View Audit Ledger) are plain anchors like the template; no resource loads from them.
