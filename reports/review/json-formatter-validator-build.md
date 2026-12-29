# Build report: json-formatter-validator (batch-05, Step 1)
Builder: Claude Sonnet (BUILDER / SELF_SMOKE), 2026-12-26. File: `src/json-formatter-validator.html`, 956 lines.

- Size raw/gzip: NOT MEASURED (shell disabled in this session; estimate ~45 KB raw). Gate will report.
- Zones: 1 (receipt, SHA `PENDING_STAMP`), 2 (CSS + markup), 3, 4: all present with exact markers.
- Functions: 24 named (14 in Zone 3, 10 in Zone 4) plus theme/web-only IIFEs, all with JSDoc.
- [SEC:] anchors: 20 (constants, messages, text-helpers, parse-locate, parse-hints, parse-json, compute, state, render, events-actions, copy, export, events-input, events-wire, theme, web-only; no file-load needed).
- CSP: exact P0 meta from template. No network, storage, worker, wasm, eval, innerHTML.

## Tag table (line numbers)
| Tag | Lines |
|---|---|
| [SECURITY] | 351, 470, 606, 682, 705, 784, 825 |
| [LIMIT] | 198 (MAX_INPUT_CHARS 5,000,000), 200 (MAX_SNIPPET_WIDTH 96) |
| [DECISION] | 207 (fixed download name/MIME) |
| [ASSUME] | none |
| [TODO-REVIEW] | none |

## Features vs live tool
- Kept: Prettify 2/4 spaces, Minify, Validate (type + counts), Copy (Clipboard API + execCommand fallback, "Copied" 1.5 s), Clear (now Reset), error panel (message, line/column, caret snippet, hint), stale-output guard, BOM strip, local error locator for engines without position, hint detection (comments, trailing comma, single quotes, unquoted keys, smart quotes, Python literals, NaN/Infinity/undefined).
- Added: Download output (fixed name `helpercove-json-output.json`), input cap, Intl.NumberFormat counts, deep-nesting RangeError handling, theme button.
- Dropped: ads, tracking, service worker/offline manifest, shared site header/settings/palettes, JSON-LD/SEO, FAQ block, ad slots, print CSS.
- Not applicable: number inputs, unit factors, rounding (no numeric inputs in this tool).

## Self-check
- Done: read-through of all handlers, ids/labels vs script, CSP line, grep of banned APIs (none written).
- NOT run: browser smoke, Node logic test, contrast/320 px check (no shell in this session). Marked UNVERIFIED in AUDIT.md.

## Notes
- [IMPROVE] Output box is a `<pre role=region>` (not labelable by `<label>`), so a `.lab` div + aria-labelledby is used.
- [IMPROVE] Escape-to-reset from the template was not wired: it would wipe pasted JSON by accident in a textarea.
- [DECISION] Validity always comes from native JSON.parse; the local scanner only places the caret.
- [DECISION] Hints are heuristics; duplicate keys keep the last value (documented on page).
