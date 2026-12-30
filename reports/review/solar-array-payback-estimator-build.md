# solar-array-payback-estimator — build report (Step 1 BUILDER / SELF_SMOKE, Freebuff, 2026-12-30)

- File: `src/solar-array-payback-estimator.html` — 1,008 lines, 56,036 B raw / 16,212 B gzip.
- Zones: Zone 1 Y · Zone 2 Y (CSS lines 30–126, markup 130–307) · Zone 3 Y (310–668) · Zone 4 Y (670–1006).
- Size: 24 `[SEC:]` anchors, 29 function declarations (one nested `check`), 3 named IIFEs (`wireEvents`, `initTheme`, `hideWebOnlyOnFile`), 7 risk tags.
- CSP: exact P0 meta line from template-master.html. Body class `tool hue-home`. `hue-home` kept (hub is home-and-project).
- SEO: title `Solar Panel Calculator — Array Size, Cost & Payback`; meta description from spec; one WebApplication JSON-LD block (no FAQPage JSON-LD).

## Tag table (line numbers in src/solar-array-payback-estimator.html)
| Line | Tag | Note |
|---:|---|---|
| 311 | [LIMIT] | Caps: 40-year payback loop, panel tolerance 1e-9, 30.44 days/month, 365 days/year |
| 328 | [DECISION] | Roof unit switch resets only roof area (400/37) and panel area (18/1.7) and clears the result |
| 397 | [SECURITY] | User text to number: anchored linear decimal regex, finite check only |
| 508 | [LIMIT] | Spec ranges for all 10 number fields per roof unit |
| 556 | [ASSUME] | Array offsets average monthly use; no export credit, time-of-use or shading model |
| 731 | [SECURITY] | Every output uses textContent; user numbers never become HTML |
| 877 | [SECURITY] | Clipboard write of fixed summary text only; textarea fallback removed after use |

## Built vs spec
- Inputs (defaults): monthly use 900 kWh (1–100000), price $0.16 (0–5), sun 4.5 h (1–10), panel 400 W (100–800), loss 14% (0–30), cost $2.80/W (0.5–10), incentive 0% (0–60), escalation 0%/yr (0–10), roof unit sq ft/m², roof area 400 sq ft / 37 m², panel area 18 sq ft / 1.7 m². Hints for sun hours, incentive, loss, escalation, cost and price as in spec.
- Outputs: daily use (2 dp), array size kW DC (2 dp), panels (ceil with 1e-9), footprint (1 dp, chosen unit), system cost, net cost, year-one generation (1 dp), year-one savings, simple payback ("n/a" when price $0), rising-price payback row only when escalation > 0 ("40+ years" past 40 years, "n/a" when price $0), roof warning ("Needs X; N over the roof area you entered." in the chosen unit), formula line, disclaimer, Copy summary, Reset, inline field errors with aria-invalid and focus on the first bad field.
- Unit switch resets only roof area + panel area to that unit's defaults, clears errors and result. Reset and Escape restore all defaults (sq ft). Changing nothing else.
- Validation messages in one `MSG.errors` object; every field fails with its range message; no result block on error.
- Dropped vs spec: none. Extra: WebApplication JSON-LD (not asked, harmless), `Enter` on a field submits the form (same as Calculate), Copy summary adds MSG.copyFirst when no result yet.

## Test cases run (Node on extracted Zone 3 + browser smoke on a temp copy via file://, offline context)
| # | Expected (spec) | Got |
|---|---|---|
| 1 | 29.57 kWh; 7.64 kW; 20; 360.0; $21,391.68; $21,391.68; 10,791.7; $1,726.68; 12.39 | same |
| 2 | 30% incentive: $14,974.18; 8.67 | same |
| 3 | 1,200 kWh: 39.42; 10.19; 26; 468.0; warning "Needs 468 sq ft; 68 sq ft over…"; $28,522.24; 14,389.0; $2,302.23; 12.39 | same |
| 4 | sun 5.5: 6.25; 16; 288.0; $17,502.29; 10.14 | same |
| 5 | 500 W: 16; 288.0; cost and payback unchanged | same |
| 6 | roof 300: "Needs 360 sq ft; 60 sq ft over…" | same |
| 7 | loss 20: 8.21; 21; 378.0; $22,996.06; 13.32 | same |
| 8 | esc 3%: rising 10.69; simple 12.39 | same |
| 9 | $3.50/W + 30%: $26,739.60; $18,717.72; 10.84 | same |
| 10 | zero / out-of-range fields: field errors, no result; price $0: $0.00, n/a | same (rising also n/a with price $0) |

## Self-check
- CSP meta equals P0. No innerHTML/outerHTML/document.write/eval/new Function/localStorage/sessionStorage/indexedDB/fetch/XHR/WebSocket/sendBeacon in the file (grep clean).
- Browser smoke (`playwright`, Chromium, offline context, file://): default Calculate, esc 3 row, roof 300 warning, price 0 (savings/simple/rising), invalid fields (errors, results hidden, aria-invalid, focus), Reset, unit switch to m² (labels, defaults, 34.0 m², metric range error), Copy summary ("Summary copied."), Escape, theme toggle. 0 requests, 0 CSP violations, 0 page errors. 320 px viewport: scrollWidth 320 = clientWidth 320.
- Text check: numbers use Intl `en-US`; rounding is half-up via decimal string shift (`roundDp`); results computed from unrounded values.
- [DECISION] `roundDp` falls back to plain scaling only when String(v) carries an exponent (outputs here are plain decimals).
- [DECISION] `FT2_PER_M2` is named per spec; metric comparisons stay in m² (spec allows comparing in the chosen unit), so no conversion is needed in a formula.
- [IMPROVE] `hue-home` contrast: band text uses `--on-home` (#ffffff on #005d66 ≈ 8.5:1; dark #000000 on #63d6e0 ≈ 12.6:1).
- [TODO-REVIEW] none.
