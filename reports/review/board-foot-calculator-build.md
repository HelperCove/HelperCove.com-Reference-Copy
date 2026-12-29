# Build report — board-foot-calculator (batch-21, Step 1)

- Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE subagent), 2026-12-27
- File: `src/board-foot-calculator.html`
- Size: 107,476 bytes raw / 27,770 bytes gzip; 1,995 lines
- Zones: Zone 1 Y, Zone 2 CSS Y, Zone 2 Markup Y, Zone 3 Y, Zone 4 Y
- Functions: 68 (all with JSDoc headers)
- `[SEC:]` anchors: 34 (all unique)
- CSP: exact P0 meta line from `src/template-master.html` (`connect-src 'none'`)
- Live copy ported: `v1-site\BoardFootCalculator` (`index.html`, `assets\calc.js`, `assets\app.js`, `TODO.md`)

## Tag table

| Line | Tag |
|---|---|
| 326 | `[ASSUME]` Length is always entered in feet (same as live v1); the inches-length formula is in the prose only |
| 327 | `[PERF]` Rows capped at MAX_ROWS (100) and numeric text at MAX_INPUT_LEN (40) so every parse and total is bounded |
| 330 | `[LIMIT]` MAX_ROWS = 100 board rows per project |
| 331 | `[LIMIT]` MAX_INPUT_LEN = 40 characters for numeric text |
| 332 | `[LIMIT]` MAX_LABEL_LEN = 60 characters per board label (matches input maxlength) |
| 333 | `[LIMIT]` WARN thresholds: thickness 12 in, width 48 in, length 200 ft, qty 1000, row 10000 BF |
| 334 | `[DECISION]` Currency is a display label only (no exchange-rate conversion) |
| 479 | `[SECURITY]` parseNumber: user text parsed with bounded regexes only, never runs as code |
| 535 | `[LIMIT]` input length checked before any regex |
| 564 | `[SECURITY]` evaluateRow: user text becomes numbers only; nothing inserted into the DOM here |
| 565 | `[DECISION]` Measured thickness is reference display only; never changes totals or cost |
| 728 | `[SECURITY]` buildCopyText: plain text output only; labels stay text |
| 1002 | `[SECURITY]` el(): text goes in through textContent only, never as markup |
| 1065 | `[SECURITY]` buildField(): attributes and textContent only |
| 1198 | `[SECURITY]` buildRowNode(): label and values are user text; createElement and textContent only |
| 1255 | `[SECURITY]` writeClipboard(): local plain-text copy only; no network |
| 1926 | `[DECISION]` Print/Save-as-PDF from v1 not ported (Copy summary gives the same text) |
| 1927 | `[DECISION]` No Escape-to-reset shortcut (live tool had none; Escape must not wipe a board list) |

`[TODO-REVIEW]`: none.

## Features vs live v1

- **Kept:** project price per BF + currency select (USD/EUR/GBP/CAD/AUD labels), waste allowance 0-100 (blank = 0), multi-row boards (label, qty, billing thickness, width in, length ft, price per BF, measured thickness as reference), 4/4-8/4 thickness presets (billing thickness only), Add/Remove board, Load example (24 BF base, 26.4 BF with 10%, $112 / $123.20), Reset project, Clear sample, sample banner, field errors and fraction hints, unit warnings, row breakdown, partial/unpriced cost labels, Copy summary with manual-copy fallback, guide prose + hardwood table + worked example + disclaimer.
- **Added:** v2 Design B "Signs" shell and P0 CSP; MAX_ROWS 100 cap; numeric input length cap; rows built with createElement/textContent only; theme switch; saved-copy (`file://`) hiding of web-only links.
- **Dropped:** v1 "Save as PDF" print button and print-only area; FAQ JSON-LD; ads, site header and settings panel. Escape-to-reset was not added.

## Self-check (temp copy outside repo: `v1-site\hc-scratch\sbx-board-foot-calculator\tmpcheck\`)

- Static checks (`static_check.py`): **ALL PASS** — no duplicate ids, all label/aria targets exist, all buttons `type="button"`, no inline handlers, CSP exact P0, one h1, one inline script and style, no external resources, no innerHTML/outerHTML/document.write/eval/new Function/storage/network calls, SHA line `PENDING_STAMP`, every `$()` id exists.
- Playwright (`check.cjs`): **108/108 PASS** — sample totals (24 BF / 26.4 BF / $123.20, base $112.00); zero console/page errors; zero external requests on `file://` and a local `http` copy; no sideways scroll at 320/768/1280 px; add/remove row and focus; 100-row cap; reset; presets; fractions and hints; Big 5 style inputs (empty, zero, negative, huge, malformed) show clear errors; measured thickness never changes totals; blank price is not $0; project default price; subtotal for priced rows; currency label only; copy normal and blocked fallback; theme toggle; label markup stays text; localStorage/sessionStorage empty; hosted copy shows `.keep` and nav; contrast >= 4.5 for tokens, band and main button in light and dark.
- Not run: `scripts/build_and_stamp.py` (the router runs the gate after Step 1).

## Notes

- `[IMPROVE]` v1 built rows from escaped HTML strings; v2 builds rows with createElement and textContent only.
- `[DECISION]` Currency select stays a label only (no exchange rates), same as the live tool.
