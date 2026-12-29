Builder: Freebuff (Step 1 BUILDER / SELF_SMOKE subagent), 2026-12-26. File: `src/retirement-calculator.html`.

## Size and shape
- Raw: 59,007 bytes; gzip: 16,207 bytes; source lines: 1,038.
- Zones: Zone 1 receipt Y; Zone 2 CSS + markup Y; Zone 3 pure engine Y; Zone 4 DOM controller Y.
- Named functions: 32 (all with JSDoc headers). `[SEC:]` anchors: 20, all unique. CSP: P0 exact (`connect-src 'none'`). `PENDING_STAMP` appears once.

## Tag table
| Line | Tag | Text |
| :-: | :--- | :--- |
| 283 | `[SEC:constants]` | DEFAULTS, FIELD_NAMES, LIMITS, COVERAGE_MAX_YEARS, GAP_ZERO_EPS, SUMMARY_FILE |
| 286 | `[LIMIT]` | Input ranges; same limits as the live tool (US estimate). |
| 288 | `[LIMIT]` | Longest draw-down loop in years after retirement (same as the live tool). |
| 290 | `[ASSUME]` | A gap smaller than one billionth of a dollar is rounding noise and reads "On target". |
| 292 | `[DECISION]` | Fixed download text name so the saved file always has the same name. |
| 296 | `[DECISION]` | Every user-facing string lives in MSG so reviewers see all wording in one place. |
| 399 | `[SECURITY]` | user text parsing: regex + finite check before any number is used. |
| 681 | `[SECURITY]` | all output uses textContent (no HTML sinks). |
| 780 | `[SECURITY]` | input -> DOM text only (textContent); one error line per field. |
| 819 | `[SECURITY]` | hidden textarea for the clipboard fallback; plain text only. |
| 874 | `[SECURITY]` | Blob + object URL for the local text file; no network. |

Anchors (line): constants 283, messages 295, format 340, parse-number 398, parse-money 440, parse-rate 467, validate 494, compute 556, coverage 598, summary 651, state 672, render 679, events-input 777, busy-ui 796, export-copy 815, export-download 869, reset 895, events-actions 914, theme 969, web-only 1018.

## Features vs the live tool
- Kept: all 11 inputs with the same ids, defaults, limits and error text; nominal nest egg, nest egg in today's dollars, first-year withdrawal, Social Security per year, total first-year income, versus desired income (Surplus / Shortfall / On target), portfolio coverage line; live update on input; Copy results text (same `buildSummary` wording, no "helpercove" in the text); Reset; the three FAQ answers and the worked-math prose.
- Changed: inputs are `type="number"` (no $ affix boxes); results sit in a second card on wide screens; added Download summary (`helpercove-retirement-calculator.txt`), Escape reset when focus is not in a field, a status line for copy/download, dark theme toggle and a 400 ms status timer.
- Dropped: ads, tracking, service worker, shared site header/footer, breadcrumb, JSON-LD and related links.

## Self-check (temp copy in `hc-scratch/sbx-retirement/`, outside the repo)
- `node --check` on the script: OK. Static checks: exact P0 CSP, one `PENDING_STAMP`, 4 zones, 20 unique anchors, JSDoc on all 32 functions, no `innerHTML`/`eval`/`new Function`/storage/network text.
- Engine parity with live `assets/calc.js`: 0 differences on the default example, the 10 live test cases and 400 random valid cases (nest egg, withdrawal, SS, total, gap, gap text, coverage text, summary); 22 bad-input cases give the same error fields.
- Node stub-DOM test: init errors, live update, range/age/negative errors, copy, download (name + text), reset, Escape.
- Headless Chromium from `file://`: 28/28 checks (defaults, errors, copy, download name and content, reset, focus, Escape, theme, no sideways scroll at 320/768/1280, 0 requests, 0 console errors).
- Not run here: the repo gate (`build_and_stamp.py` + Playwright spec); the router runs it.

## Notes
- [DECISION] The example on load shows the three required-field errors because expected return, inflation and desired income start blank (same as live). The results stay "—" until all required fields are valid.
- [IMPROVE] A `touched` flag could hide errors until the first edit; kept live behaviour for parity.
- No unanswered `[TODO-REVIEW]` items.
