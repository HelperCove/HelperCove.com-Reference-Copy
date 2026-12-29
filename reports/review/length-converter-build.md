# Build report: length-converter (batch-04, Step 1 BUILDER / SELF_SMOKE)
Builder: Claude Sonnet, 2026-12-26. File: `src/length-converter.html` (973 lines).

## Size and structure
- Size: raw not measured, gzip not measured (Bash disabled in this session; router gate will stamp size). Line count 973.
- Zones: 4 of 4 present (markers copied from template). CSP: exact P0 meta line from template.
- Functions: 32 `function name()` declarations plus 3 theme/web-only IIFEs and 1 init IIFE; all carry JSDoc or a block header.
- `[SEC:]` anchors: 16 (constants, messages, units, parse-input, compute, format, ftin, state, build-ui, status, render, copy, events-actions, events-init, theme, web-only).

## Tag table (line numbers in src/length-converter.html)
| Tag | Line | Note |
|---|---|---|
| [SECURITY] | 240 | NUMBER_RE strict grammar, no nested quantifiers |
| [SECURITY] | 734 | fallbackCopy: value set via .value, helper removed at once |
| [LIMIT] | 244-246 | MAX_DP 10, MIN_SF 3, MAX_SF 10 |
| [DECISION] | 281 | exact factors; temperature via Celsius with to/from functions |
| [ASSUME] / [TODO-REVIEW] | none | |
Other named limits (no tag): MAX_INPUT 1e308, MAX_INPUT_CHARS 64, ABS_ZERO_C, COPY_FLASH_MS 1800.

## Features vs live copy (v1-site\LengthConverter)
- Kept: value input, From/To selects with optgroups (all 15 length units), exact factors, Swap, Auto/dp/sf precision, all-units table with target row, feet-and-inches readout, Copy result, Copy all, Reset, comma/letters/Infinity/overflow messages, clipboard + execCommand fallback.
- Added: Weight (8 units), Volume (11 units) and Temperature (C/F/K, absolute-zero check) categories to match the v2 title; Intl.NumberFormat for decimal-place output; 64-char input cap.
- Dropped: feet-and-inches INPUT mode (direction toggle, two extra fields); ads, tracking, service worker, shared site header, JSON-LD/FAQ markup, settings panel, palette themes (v2 shell replaces them) [DECISION: keeps the page small; readout still shown].
- Dropped: Escape-to-reset from the template (would fire inside selects) [DECISION].
- Scientific units (nm, um, AU, ly) are in the main table, not a collapsible.

## Self-check
- Done by reading and grep only: grep finds 0 uses of innerHTML, outerHTML, eval, new Function, localStorage, sessionStorage, fetch, XMLHttp, document.write. All DOM text uses textContent or .value.
- NOT run: no browser, no Node test, no gzip size, no 320/768/1280 px check, no contrast measurement (Bash/browser unavailable). Scores stay UNVERIFIED.
- Needs a real run: weight/volume factors vs NIST, 12 in = 1 ft snap, -40 F = -40 C, 1e999 rejected, dp-2 on -0.001 gives 0.00, Intl.NumberFormat at 1e300 with dp mode, layout at 320 px (fields collapse to 1 column under 480 px).

## [IMPROVE] / [DECISION] notes
- [IMPROVE] Reviewer: verify aria-live on result plus status line does not double-announce.
- [IMPROVE] Reviewer: Number(text)===0 check in formatFixed relies on Intl output having no grouping (useGrouping:false set).
- [DECISION] File name stays length-converter per live path; page title is the v2 name.
