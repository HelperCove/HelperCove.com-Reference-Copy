# Build report: force-converter (batch-17, Step 1 BUILDER / SELF_SMOKE)
Builder: Freebuff Desktop (Step 1 builder subagent), 2026-12-27. File: `src/force-converter.html` (1029 lines).
Live copy: `v1-site\ForceConverter` (`index.html`, `assets/force.js`, `assets/app.js`).

## Size and structure
- Size: 56,280 B raw / 16,055 B gzip (src measure).
- Zones: 4 of 4 present (markers from `src/template-master.html`). CSP: exact P0 meta (`connect-src 'none'`).
- Functions: 28 named `function name()` declarations plus `$` shorthand and one anonymous `MSG.prompt` function; all have JSDoc or a block header.
- `[SEC:]` anchors: 20, all unique (constants, units, messages, parse-number, format-number, convert-value, convert-all, compute-outcome, state, dom-get, build-table, status, render-prompt, render-error, render-result, copy-fallback, copy-action, theme-apply, theme-init, web-only).

## Tag table (line numbers in src/force-converter.html)
| Tag | Line | Note |
|---|---|---|
| [SECURITY] | 380 | NUMBER_RE strict decimal/scientific grammar, linear time, no nested quantifiers |
| [SECURITY] | 427 | parse-number reads with Number() + finite checks, never eval |
| [SECURITY] | 846 | legacyCopy fallback sets textarea .value (never markup), helper removed at once |
| [LIMIT] | 374 | MAX_INPUT_CHARS 64 (also maxlength on the input) |
| [LIMIT] | 376 | MAX_FIXED_DP 10 decimal places |
| [DECISION] | 378 | Auto uses 12 significant digits (10 would break the exact example vectors); hint says 12 |
| [DECISION] | 386 | UNITS: exact N per unit; order/labels match the two pre-rendered select lists |
| [DECISION] | 616 | no storage (P0): form controls hold state; copy timers memory only |
| [ASSUME] / [TODO-REVIEW] / [PERF] | none | |
Other named limits (no tag): COPY_FLASH_MS 2000 (line 617), DEFAULTS (line 382).

## Features vs live copy (v1-site\ForceConverter)
- Kept: all 10 force units with exact factors in spec order and optgroups (SI, Metric force, US / Imperial, CGS); Value field accepts decimals, signs and scientific notation; From / To / Swap; Precision Auto, 0-10 decimals, Scientific; live result + equation; all-units table with from/to row marks; Copy result, Copy all conversions, Reset; mass-vs-force note; status line; clipboard with execCommand fallback; error texts for malformed, large, small and result-too-small; no 0 for nonzero underflow.
- Added: `[SEC:]` anchors, JSDoc, single MSG table, aria-invalid on bad input, Enter blurs the field (enterkeyhint=done), table built from UNITS in JS (static rows kept as no-JS fallback), v2 Design B shell (hue-home).
- Dropped: ads and ad slots, tracking, service worker, shared site header/settings, JSON-LD meta, related-links block, multiple palettes/themes; the 64-char input cap stays via maxlength.
- [DECISION] Escape does not reset the form (the live tool has no Escape shortcut, and fields are type-into); Reset button and DEFAULTS restore 1 lbf to N.

## Self-check
- Static grep of src/force-converter.html: exact P0 CSP; 0 uses of innerHTML, outerHTML, document.write, eval, new Function, fetch, XMLHttpRequest, localStorage, sessionStorage, Worker, WebAssembly; 0 inline event handlers; only external URLs are the two GitHub links (ledger and Inspect Annotated Source).
- Node pure-logic check of Zone 3 (`hc-scratch/sbx-force-converter/test-logic.js`, vectors from ForceConverter/tests/force.test.js): PASS 120/120.
- Playwright headless on a temp copy via `file://` (`hc-scratch/sbx-force-converter/smoke.js`): 0 network requests, 0 console/page errors. Default `1 lbf =` / `4.44822161526 N`; 10 rows, lbf `is-from`, n `is-to`; typing 10 -> `44.4822161526 N`; 1 kN -> lbf `224.8089431 lbf`; Swap works; precision 2 -> `4.45 N`; sci -> `4.44822161526e+0 N`; blank shows the prompt and disables copy; abc -> malformed + aria-invalid; 1e999 -> out of range; 1e-320 dyn -> result too small, no aria-invalid; 1e304 lbf -> n works and dyn row shows `Out of range`; Reset restores 1 lbf to N and focuses the field; Enter blurs; Copy result shows `Copied!`, editing clears the flash; theme toggle light/dark works; `.keep` hidden on file://; 320/768/1280 px no sideways scroll.
- Checked in browser only: JS table build, events, copy fallback, theme. Not measured: contrast ratio numbers (tokens from the shared template are unchanged), gzip served size.

## [IMPROVE] / [DECISION] notes
- [IMPROVE] Reviewer: check that `aria-live` on `#resultBox` plus `role="status"` on `#statusLine` does not double-announce on every keystroke (same pattern as length-converter).
- [IMPROVE] Reviewer: verify `.units tr.is-to td` box-shadow uses the hue token only and keeps 4.5:1 contrast in light and dark.
- [DECISION] Copy buttons stay disabled until a valid result exists; your result text keeps the exact typed input form (plus sign removed) in the equation line, like the live tool.
