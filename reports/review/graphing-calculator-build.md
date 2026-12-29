# Graphing Calculator — build report (Step 1 BUILDER / SELF_SMOKE)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE) — 2026-12-27
File: `src/graphing-calculator.html` — 130,495 B raw / 34,596 B gzip — 2,727 lines
Zones: Y (Zone 1 receipt with `PENDING_STAMP`, Zone 2 CSS + markup, Zone 3 pure logic, Zone 4 DOM controller; all markers present)
Functions: 75 `function` declarations (plus arrow callbacks); anchors: 55 `[SEC:]` anchors, all unique
CSP: exact P0 string from `src/template-master.html` (compared by script: equal). No `wasm-unsafe-eval`.

## Tag table (line numbers)
| Tag | Line | Meaning |
| --- | ---: | --- |
| `[SECURITY]` | 571 | Tokenizer reads untrusted expression text; recursive descent only, no code generation. |
| `[SECURITY]` | 1495 | Share hash is untrusted input: strict JSON parse, length caps, every expression re-parsed. |
| `[SECURITY]` | 1545 | All dynamic text reaches the page through `textContent` or input values only. |
| `[SECURITY]` | 2551 | Print view built with `textContent` only; image is a data URL made on this device. |
| `[LIMIT]` | 387–393 | MAX_FUNCTIONS 4, HISTORY_MAX 50, TABLE_MAX_ROWS 1000, WINDOW_LIMIT 1e9, MIN_WINDOW_SPAN 1e-9, FACTORIAL_MAX 170, ROOT_MAX 20. |
| `[LIMIT]` | 395–396 | ROOT_SAMPLES_MIN 40, ROOT_SAMPLES_MAX 2000. |
| `[LIMIT]` | 400–401 | CURVE_WIDTH_MIN 50, CURVE_WIDTH_MAX 4000 sampling px. |
| `[LIMIT]` | 404 | TRACE_MAX_DIST 48 px hit distance. |
| `[LIMIT]` | 406–407 | MAX_EXPR_LEN 200, MAX_RESULT_LEN 80. |
| `[DECISION]` | 423 | Canvas palette is fixed light so PNG export and print stay readable on white in both themes. |
| `[DECISION]` | 1544 | No browser storage: history, memory, functions, window stay in memory and reset on reload. |
| `[DECISION]` | 2542 | Copy share link copies the URL into a read-only box; address bar and state are not rewritten. |
| `[PERF]` | 408, 2139 | Canvas device pixel ratio capped at 2. |
| `[PERF]` | 1249, 1352, 1414 | Sample caps: curves 2 per pixel (max 8000), root scan 2000 samples x 80 bisection steps, table 1000 rows. |
| `[TODO-REVIEW]` | — | none |
| `[ASSUME]` | — | none |

## Features kept vs live (`v1-site\GraphingCalculator`)
- Kept: own expression parser and numeric evaluator (precedence, pi/e, factorial 0–170, percent, DEG/RAD, 17 functions, plain error messages); live preview; history (last 50, click to load, clear); memory MC/MR/M+/M− with readout; full keypad; Clear/Backspace/=/Escape; 4 function slots with swatches, Show toggles and inline errors; canvas graph with grid, axes, tick labels, asymptote-safe curves; zoom in/out, reset view, typed window + apply, drag pan, wheel zoom; pointer trace readout and marker; table of values (start/end/step, up to 1000 rows, undefined cells); Copy table CSV; root scan (sign change + bisection, at most 20, asymptote guard); PNG export 1200x800; print graph and table with disclaimer; share link `#graph=` restore; help tab with notation help and example buttons.
- Added: tab keyboard navigation (Left/Right/Home/End, roving tab index); visible Expression label; read-only Share link box so the copy fallback is visible; footer with the three plain funding links; 2 closed footer details + ledger link; `.keep` block.
- Changed / dropped: localStorage persistence and its failure notice -> memory only; address bar rewrite (`history.replaceState`) -> read-only box + copy; ad slots, Google ad script, shared site header/footer/theme script/styles, offline manifest -> removed; design B "Signs" tokens and shell replace the old styles.

## Self-check (temp copy outside the repo; scripts since deleted)
- Static: CSP equals template P0; no `innerHTML`, `outerHTML`, `document.write`, `eval(`, `new Function`, `localStorage`, `sessionStorage`, `fetch(`, `XMLHttpRequest`, `WebSocket`, `sendBeacon`, `wasm`, external `src=`/`url()`; 0 duplicate ids; all `for`/`aria-controls`/`aria-labelledby`/`aria-describedby` targets exist; 1 H1; 2 `<details>`, both closed; all external links have `rel="noopener noreferrer"`.
- `node --check` on the extracted script: OK.
- Playwright Chromium on the `file://` URL: 58 checks, 0 fail — core 49: preview (14, -4, 512, 20, 120), divide by zero, implicit-multiplication error, HTML/XSS input shown as text with no `<img>` added, history add/text/load, memory M+/MR/MC, keypad insert, Escape clear, RAD preview, tab ArrowRight, canvas pixels drawn, function error shown/cleared, table 11 rows, undefined cell, >1000-row error, roots -2 and 2, zoom in, reset view, invalid window message, trace readout, PNG download `graph-YYYYMMDD.png`, share link, print called + print view content, theme toggle, web-only hidden on `file://`, share restore in a new page, help example, no sideways scroll at 1280/768/320 px on all 3 tabs, 0 outside requests, 0 console errors; extra 9: drag pan, wheel zoom, trace at x=0 y=0, pointer-leave hint reset, clear history, CSV copy status, graph example, dark theme, 0 errors.
- Not run: gate (`build_and_stamp.py`), screenshots, contrast measurement, print dialog, Firefox/Safari.

## Notes
- [DECISION] Trace is pointer-only, as in the live tool; zoom, pan, reset and window fields are keyboard usable buttons/fields.
- [DECISION] Root scan is numeric only and can miss a root that only touches the axis; the page says so.
- [IMPROVE] A `y=` or `f(x)=` prefix is stripped from function boxes; implicit multiplication still gives a clear error, as in the live tool.
