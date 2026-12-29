# Build report: 401k-calculator (batch-07, Step 1)

Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE), 2026-12-26. File: `src/401k-calculator.html`, 1,379 lines, 81,770 B raw / 21,754 B gzip.

## Size and shape
- Size raw/gzip: 81,770 B / 21,754 B (source file; the gate reports the stamped dist size).
- Zones: 1 (receipt), 2 (CSS + markup), 3 (pure logic), 4 (DOM controller) present; exact P0 CSP meta line.
- Functions: 35 named functions (12 in Zone 3, 23 in Zone 4) plus 2 nested handlers; every named function has a JSDoc header.
- `[SEC:]` anchors: 25 (constants, messages, parse-number, format, vesting, compute-match, compute-projection, compute, advice, summary, dom-refs, theme, web-only, state, render-errors, render-empty, render-advice, render-projection, render-results, status, copy, export, events-actions, events-input, boot).
- Logic lives in Zone 3; all display text is in one `MSG` object; all text is set with `textContent` / `createElement`.

## Tag table (line numbers in src/401k-calculator.html)
| Tag | Line | Note |
|---|---|---|
| [LIMIT] | 443 | hard input caps: salary $10,000,000; percent 100; match rate 200; service 60 yrs; return 30; horizon 1-60; number text 32 chars |
| [LIMIT] | 448 | amounts below half a cent count as zero (`POSITIVE`) |
| [DECISION] | 450 | fixed download file name `helpercove-401k-calculator-summary.txt` (never takes user text) |
| [SECURITY] | 538 | raw number text is clipped to 32 characters before the strict numeric regex |
| [SECURITY] | 1293 | fixed download name; Blob URL revoked right after the click |
| [ASSUME] | 687 | yearly contributions at the end of each year; salary, rate and match formula stay fixed; no fees, taxes or pay raises |
| [TODO-REVIEW] | none | |

## Features vs live copy
- Kept: annual salary, contribution %, match rate %, match cap % of salary, 7 vesting schedules (immediate, 2/3-year cliff, 4/5/6-year graded, custom vested %), years of service, expected annual return, investment horizon; live recalculation on every input; match captured, match missed, projected balance tiles; this-year breakdown (your contribution, employer match, total added, maximum match possible, unclaimed match); vesting percent, meter, rule text, vested / not-yet-vested match; projected balance with contributions / match / growth split; year-by-year projection table; plain-language advice; Copy summary (clipboard API + textarea fallback); Reset; 2026 IRS limit note ($24,500 deferral; catch-up $8,000 at 50+, $11,250 at 60-63; IRS Notice 2025-67); formulas, worked example, FAQ text and 6-question FAQ.
- Verified numbers from the live copy: $65,000 salary, 3% contribution, 100% match up to 4% -> $1,950 captured, $650 unclaimed, 20% vested at 2 years (6-year graded), $390 vested match, $159,882 projected at 7% for 20 years.
- Added: Download .txt summary (fixed name, Blob URL revoked at once); Escape resets like Reset; `aria-valuetext` on the vesting meter; screen-reader live summary; 32-character cap on number text.
- Dropped: AdSense/ads and reserved ad slots, shared site header/footer and breadcrumb, JSON-LD/FAQ schema, related links, service worker, separate CSS/JS files, tests folder.

## Self-check (temp copy outside the repo: `v1-site/hc-scratch/sbx-401k/`)
- `node --check` on the inline script: pass.
- 78 Node assertions on the Zone 3 engine: pass. Covers the defaults example, 4% full-match case, 50%-up-to-6% example, all 7 vesting schedules and custom clamping, zero salary, zero match rate, IRS deferral note above $24,500, 18 error cases (empty, negative, huge, letters, exponent, bounds, non-integer years, unknown schedule), number parsing (`$65,000`, `7%`, `.5`, 40-char text, Infinity), money/percent formatting, advice and summary text, and max inputs (finite, 60 rows).
- Static checks: exact P0 CSP meta line; `PENDING_STAMP` present; 4 zone markers; 25 unique `[SEC:]` anchors; every DOM id used by the script exists in the HTML; 9 error paragraphs; no banned text (`innerHTML`, `outerHTML`, `document.write`, `eval(`, `new Function`, `localStorage`, `sessionStorage`, `fetch(`, `XMLHttpRequest`, `WebSocket`, `sendBeacon`, `Worker(`, `WebAssembly`).
- Not run here: the repo gate, Playwright/browser checks, contrast sampling, 320 px layout check (the router runs the gate; QA runs the browser checks). All rubric scores stay UNVERIFIED.

## Notes
- [IMPROVE] Gate/QA should try in a browser: the default example, 4% contribution (full match), custom 150% error, 6-year graded at 5.99 and 6 years, 60-year horizon table, 320 px layout, and copy + Download .txt from `file://`.
- [IMPROVE] The 2026 IRS limits block (`IRS_LIMITS_2026`, line 418) and the "2026 IRS 401(k) limits" prose must be updated each year from the current IRS notice.
- [DECISION] Match formula follows the live tool and spec: max match = salary x cap% x rate%; actual match = min(contribution, salary x cap%) x rate%; a contribution above the cap captures no extra match.
- [DECISION] Choosing "Custom vested percent" hides years of service and fills the vested percent with the last shown vesting percent (live behavior).
- [ASSUME] The projection uses end-of-year contributions compounded once a year at the expected return, and assumes the saver stays until fully vested (same as the live tool).
