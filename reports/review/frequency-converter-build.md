# Build report — frequency-converter (batch-18, Step 1 Freebuff BUILDER / SELF_SMOKE)

- **File:** `src/frequency-converter.html` — 65,424 bytes raw (63.9 KB) / 17,819 bytes gzip (17.4 KB), 1,283 lines.
- **Zones:** Zone 1 receipt Y · Zone 2 CSS + markup Y · Zone 3 pure logic Y · Zone 4 DOM controller Y.
- **Functions:** 39 named (10 pure logic, 29 controller/theme) with JSDoc headers; 2 small template callbacks stay anonymous (theme click, forEach in hideWebOnlyOnFile), same as `template-master.html`.
- **[SEC:] anchors:** 18. **MSG object:** 1 (19 messages). **CSP:** P0 exact, `connect-src 'none'`. **Type:** plain P0, no AI, no storage, no network, works from `file://`.
- **Builder / annotator:** Freebuff (Step 1 BUILDER / SELF_SMOKE), 2026-12-27. **Live copy:** `v1-site\FrequencyConverter` (rank 110).

## Tag table (line numbers in the page)

| Tag | Line | Note |
| --- | :-: | --- |
| [DECISION] | 158 | Live ads, shared site header/footer, service worker, related links dropped (v2 rules). |
| [LIMIT] | 372 | `MAX_INPUT_CHARS = 80` (same as live `maxlength=80`). |
| [ASSUME] | 417 | Factors follow live + SI: 1 rps = 1 Hz, 1 rpm = 1/60 Hz, 1 rad/s = 1/(2π) Hz. |
| [SECURITY] | 450 | User text parsed with one linear regex + `Number()`; no eval/new Function. |
| [DECISION] | 451 | Plain text numbers (no Intl.NumberFormat grouping) keep copied values paste-safe. |
| [SECURITY] | 765 | Render block: `textContent` only, no innerHTML/outerHTML. |
| [DECISION] | 931 | Recompute on every input/select change (8 units); no debounce needed. |
| [SECURITY] | 980 | Copy block: clipboard API + hidden textarea fallback; no network or storage. |
| [TODO-REVIEW] | — | None left open. |

## [SEC:] anchors (read scope)

371 [SEC:constants] · 393 [SEC:messages] · 416 [SEC:unit-table] · 437 [SEC:unit-lookup] · 449 [SEC:parse-input] · 474 [SEC:parse-number] · 512 [SEC:format-number] · 562 [SEC:convert] · 604 [SEC:rows] · 648 [SEC:period] · 691 [SEC:copy-text] · 745 [SEC:controller-refs] · 764 [SEC:render] · 930 [SEC:compute-wire] · 979 [SEC:copy] · 1093 [SEC:events] · 1219 [SEC:theme] · 1268 [SEC:web-only]

## Features vs live copy

- **Kept:** value input (decimal text, `maxlength=80`, U+2212 minus, `1e9` notation, 80-char cap); From/To selects in the live optgroup order (Hz, kHz, MHz, GHz, THz, rpm, rps, rad/s); Swap; Precision Auto (10 sig. digits) or 0–10 decimal places; Reset; result card with unit name, equation line and period line; Copy result; Copy all; copy status line; All units table (6 main rows + closed "Optional units" panel with rps and rad/s); live messages; Safe use notice; all prose sections, common values table and 6 FAQ panels.
- **Added (v2 shell):** Design B "Signs" (`hue-home`) band, `.keep` block, prose, footer with ledger link + 2 closed panels, theme button, skip link, Escape = Reset, `role=alert` input error + `aria-invalid`, 3.0 s status clear, file:// hiding of web-only links, own-property unit lookup (`constructor`/`__proto__` are rejected).
- **Dropped:** ads (3 slots), old site header/footer/settings, breadcrumb, related links, Open Graph/JSON-LD meta, `assets/*` files, service worker, UMD wrapper. Decimal numbers are shown without grouping commas, same as the live result card.

## Self-check done (temp copy outside the repo)

- `node --check`: pass. **Node logic tests: 81/81 pass** (defaults 1 kHz = 1000 Hz, 50 Hz = 3000 rpm, 1 rpm = 0.01666666667 Hz, 1 GHz = 1000 MHz, 1 Hz = 6.283185307 rad/s, 1 rad/s = 0.1591549431 Hz, 1 rpm = 0.1047197551 rad/s, 60 Hz = 376.9911184 rad/s, period lines s/ms/µs/ns, 0 and negative period message, 1e400, 1e-400, 1e-320, 80/81 char cap, `0.00`, unknown units incl. `constructor`/`__proto__`, fixed-precision rounding and scientific fallback, all-units table rows, Copy all text).
- **Playwright `file://` smoke: 77/77 pass** — defaults, 50 Hz → rpm, invalid/empty/zero/overflow states, Reset, Escape, Swap + focus, Precision 2, rad/s, Copy result and Copy all status (success or documented failure message), theme toggle, contrast ≥ 4.5:1 in light and dark (8 key pairs), no sideways scroll at 320/768/1280 px in both themes, web-only items hidden on `file://`, 0 external requests, 0 console/page errors.
- Static check: no `innerHTML`, `outerHTML`, `document.write`, `eval(`, `new Function`, storage, fetch/XHR/WebSocket/beacon; the only `https://` lines are the template GitHub links in `.keep` and the footer.

## [IMPROVE] / [DECISION] notes

- Auto mode uses `toPrecision(10)` / `toExponential(9)` like the live copy; Intl.NumberFormat was not used so copied values have no thousands separators (live parity).
- Swap keeps focus on the Swap button; Reset and Escape move focus to the value input (live Reset focused the input too).
- The optional units panel stays closed by default (live layout); the main table rows are rebuilt on every change (8 rows, cheap).
