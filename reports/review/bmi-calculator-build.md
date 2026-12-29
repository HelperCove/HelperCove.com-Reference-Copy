# bmi-calculator build report (Step 1 BUILDER / SELF_SMOKE, Claude Sonnet, 2026-12-26)

## Size and shape
- File: src/bmi-calculator.html. Raw size and gzip size NOT measured (no shell in this session); router gate will report them.
- Zones present: 1, 2 (CSS + markup), 3, 4 = Y/Y/Y/Y.
- Functions with JSDoc headers: parseNum, isBlank, validateInputs, computeBmi, fmt, diffText, summaryText, render, applyUnits, copyText, wireEvents, applyTheme, initTheme (+ followSystem), hideWebOnlyOnFile = 14.
- [SEC:] anchors: 13 (constants, messages, parse-number, parse-validate, compute, format, state, render, units-ui, copy, events-main, theme, web-only).

## Tag table (line numbers in src/bmi-calculator.html)
| Tag | Line | Note |
|---|---|---|
| [LIMIT] | 240 | LIMITS: kg 10-500, lb 22-1102, cm 50-250, in 20-98, age 0-120 |
| [DECISION] | 256 | category uses the unrounded BMI (as live tool) |
| [SECURITY] | 300 | parseNum: regex + Number + isFinite, length cap 40 |
| [SECURITY] | 443 | render: user text reaches DOM via textContent only |
| [SECURITY] | 502 | copyText: fixed-format text, temp textarea uses .value |
| [ASSUME] / [TODO-REVIEW] | none | |

## Features vs live copy
- Kept: metric/imperial toggle, weight, height (cm or ft+in), optional age, live update, BMI, WHO/CDC category, healthy range (18.5-24.9), distance from range, pediatric note under age 20, copy results, reset, same ranges and exact NIST factors.
- Added: Escape resets, Intl.NumberFormat display, category table in prose, theme toggle, disabled Copy until a valid result.
- Changed: blank fields show the empty hint instead of "required" errors; copied text is a fixed multi-line format (title line "BMI Calculator (HelperCove)").
- Dropped: ads, JSON-LD, FAQ schema, shared site header/footer, tracking, service worker, breadcrumb. No file download of results (none in live tool).

## Self-check
- NOT run: node syntax check, browser smoke, gzip, grep of CSP (this session had no shell; only file read/write/grep tools).
- Done by reading and grep: CSP meta copied exactly from template; no innerHTML/outerHTML/document.write/eval/new Function; no fetch/XHR/storage/worker; all text via textContent; tag and anchor counts by grep.
- Hand-traced: 70 kg / 175 cm gives 22.9 Healthy; 154 lb / 5 ft 9 in gives about 22.7 Healthy.

## Notes
- [IMPROVE] Contrast, 320 px layout and keyboard order are unverified visually; QA step should check.
- [DECISION] Ranges stay in MSG as literal strings; they must match LIMITS if either changes.
- [IMPROVE] fmt() does a regex strip of "-0.0"; reviewer may simplify.
