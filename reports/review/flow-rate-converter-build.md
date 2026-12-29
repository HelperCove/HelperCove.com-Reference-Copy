# Build report — flow-rate-converter (batch-18, Step 1 Freebuff)

- File: src/flow-rate-converter.html — 59,797 B raw / 16,426 B gzip, 1080 lines.
- Zones: Zone 1 receipt Y, Zone 2 CSS + markup Y, Zone 3 pure logic Y, Zone 4 DOM controller Y.
- Functions: 34 named functions, 36 JSDoc blocks; 17 [SEC:] anchors; 13 flow units in one table (Metric 7, US liquid 3, UK / Imperial 1, US / Imperial gas 2).
- CSP profile: P0, exact meta line from src/template-master.html (connect-src 'none'). No storage, no network, no worker/wasm. Body class "tool hue-home".
- Theme: light + dark via shared tokens; 320/768/1280 px checked for no sideways scroll.

## Tag table (line numbers in src/flow-rate-converter.html)

| Tag | Line | Note |
| --- | ---: | --- |
| [ZONE 1] | 3 | metadata and audit receipt |
| [ZONE 2 CSS] | 28–129 | template CSS + page CSS (result box, table) |
| [ZONE 2 Markup] | 133–342 | header, band, workspace, all-units table, prose, keep, footer |
| [SEC:constants] | 346 | unit factors, limits, precision thresholds, timers |
| [LIMIT] | 347 | MAX_INPUT_LENGTH = 64 characters |
| [DECISION] | 348 | Auto digits 12/10, scientific limits, no thousands separators |
| [SEC:messages] | 365 | one MSG object with all user text |
| [SEC:units] | 386 | UNITS list and UNIT_MAP |
| [ASSUME] | 387 | exact factors taken from the live copy |
| [SEC:parse-input] | 406 | parseNumber |
| [SECURITY] | 407 | input trimmed, capped and pattern-checked before Number() |
| [SEC:convert] | 430 | convertValue through m3/s |
| [SEC:format] | 460 | trimDecimalZeros, trimExponential, expandExponential, formatAuto, fixedDecimals, formatNumber |
| [SEC:convert-all] | 574 | convertAll table rows |
| [SEC:copy-text] | 599 | buildAllCopyText |
| [SEC:state] | 627 | computeOutcome |
| [SEC:dom-refs] | 655 | element refs, copy timer and sequence |
| [SEC:render] | 690 | status, setCopyControls, updateTable, render |
| [SEC:copy-status] | 774 | clearCopyTimer, hideCopyStatus, clearCopyStatus, setCopyStatus |
| [SEC:clipboard-fallback] | 824 | fallbackCopy textarea + execCommand |
| [SEC:copy] | 854 | copyAction with stale-async guard |
| [SEC:events] | 919 | input, select, swap, reset, copy, keydown handlers |
| [SEC:theme] | 1016 | applyTheme, initTheme |
| [SEC:web-only] | 1065 | hideWebOnlyOnFile |
| [ZONE 3] | 345–652 | pure logic engine |
| [ZONE 4] | 654–1077 | DOM controller |

No `[TODO-REVIEW]` lines are open.

## Features kept / added / dropped vs live copy

- Kept: 13 flow units through m3/s with exact liter, US gallon, UK gallon and cubic foot factors; defaults 1 US gpm to L/min (3.785411784); live result as you type; grouped From/To selects; Swap; Reset; precision Auto / 0–10 decimals / Scientific; Copy result; Copy all conversions (heading, From line, grouped rows); copy feedback with textarea fallback, failure message and stale-async guard; all-units table grouped by system; US/UK gallon note; scope note; guide; common conversions table; 6 FAQs; disclaimer text.
- Added: v2 Design B "Signs" shell (band, workspace card, .keep Download + Inspect, footer ledger link + 2 closed panels); Escape key = Reset; 64-character input cap constant; `aria-invalid` on bad input; copy buttons disabled when there is no valid result.
- Dropped: ads and ad slots, shared site header/settings gear, theme persistence (site.js), breadcrumbs, related links, JSON-LD and meta/OG tags, `/assets` scripts and styles.

## Self-check

- CSP meta equals P0; static grep: 0 innerHTML/outerHTML/document.write/eval/new Function/localStorage/sessionStorage/fetch/XMLHttpRequest/WebSocket/sendBeacon.
- `node --check` on the inline script: pass.
- Node logic test (Zone 3 in vm, no DOM): 56/56 pass — spec vectors, zero/negative, scientific and fixed precision, tiny-value direct ratio, overflow/underflow, parse rejects (blank, letters, comma, hex, NaN, Infinity, 1e400, 1e-400, 65 chars), table words, copy-all text.
- Playwright headless Chromium on a temp file:// copy: 41/41 pass — default result 3.785411784 L/min, 100 CFM to m3/h 169.9010796, swap, fixed 2 decimals, reset, blank prompt naming From unit, invalid/overflow/underflow messages with aria-invalid, negative value, Escape reset, copy status, theme toggle, saved copy hides [data-web-only] and brand href, no sideways scroll at 320/768/1280 px, 0 non-file requests, 0 console/page errors.
- Full repo gate was not run (router runs it after Step 1).

## Notes

- [DECISION] Auto precision needs 12 significant digits below 100 (so 16.6666666667, 15.8503231415 and 1.69901079552 show) and 10 at 100 or more (so 100 CFM -> 169.9010796 m3/h matches the live engine).
- [ASSUME] Liter, US gallon, UK gallon and cubic foot factors are exact as stated in the live copy; MGD uses 1,000,000 US gallons per day over 86,400 s.
