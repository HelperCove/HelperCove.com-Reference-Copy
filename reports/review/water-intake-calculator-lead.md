# Lead review — water-intake-calculator (batch-10, Step 3 REVIEWER / BLIND_AUDIT, Claude Sonnet, 2026-12-26)

Scope: src/water-intake-calculator.html lines 26-255 (CSS, markup) and 256-1044 (script, all 21 [SEC:] anchors). Read before the security report. Static read only; no browser run, no contrast measurement.

Checks
- Tag table: 21 anchors from Grep match the build report line numbers; the 6 tags match the code lines.
- CSP line is P0 exact; no network, storage, innerHTML, eval, new Function, gradients, shadows, web fonts. Only external hrefs are the GitHub source and ledger links (plain anchors).
- Inputs: radios only, read as strings and checked against fixed lists (validateSex, normalizeStatus). No Number() input, so no NaN or range path. Constants are named; MSG holds all strings; download name is the fixed MSG.exportFile.
- Formulas: round1, cup factor 236.5882365, fl oz 33.8140, Intl.NumberFormat en-US one decimal and whole numbers. 2.0 L gives 8.5 cups and 67.6 fl oz as the JSDoc claims.
- Design B: shell order (skip, header, main, band, workspace, .keep, prose, footer with ledger link and 2 closed details), hue-text body class, tokens only, light and dark token sets, 44 px targets, keyboard radios and Escape reset, `[data-web-only]` hidden on file://.
- JSDoc present on every function read; EDGE and WHY lines agree with the code.

Findings
| ID | Sev | Where | Problem | Fix | Status |
| :-- | :-- | :-- | :-- | :-- | :-- |
| L3-1 | Low | [SEC:events-buttons] 1023 | init() returns before initTheme and hideWebOnlyOnFile if #resultsCard is missing | Partial copy only; markup is fixed in this file | Accepted |
| L3-2 | Low | prose 223-237 | Reference numbers are written in the prose as well as in the constants, so they can drift on an edit | Verified equal today (2.0/2.5/2.3/2.7, 2.7/3.7, 2.2/3.0); no code fix | Accepted |
| L3-3 | Low | prose 235 vs MSG.disclaimer 289 | Disclaimer sentence appears in the prose and in the workspace note | Same wording on purpose; keep both | Accepted |
| L3-4 | Low | .status 105 | Unused `.status` rules from the shared template (page uses .wi-status) | Harmless CSS; left to avoid a template diff | Accepted |

High: 0. Medium: 0. Low: 4 (all Accepted).
Not verified: rendered contrast ratios, 320/768/1280 px layout, file:// run (build report says run by the builder; I did not repeat it).
