# cooking-converter — Step 1 build report (Freebuff)

- **Size:** 63,874 B raw / 17,527 B gzip (src, gzip -9); 1,163 lines. 25 functions, all with JSDoc headers; 17 unique `[SEC:]` anchors.
- **Zones:** Zone 1 receipt Y · Zone 2 CSS Y · Zone 2 Markup Y · Zone 3 Pure Logic Y · Zone 4 DOM Controller Y.
- **Shape:** P0 CSP meta line copied exactly from `src/template-master.html` (`connect-src 'none'`); Design B "Signs" (`body class="tool hue-home"`); light/dark themes; 320/768/1280 px; `textContent`/DOM nodes only.
- **Built vs spec:** three modes (Volume ↔ Volume, Weight ↔ Weight, Volume ↔ Weight); amount parser (decimal, scientific, simple fraction, mixed number with space or hyphen); From/To grouped selects (7 US, 5 metric, 1 AU, 2 UK, 4 weight); Swap and Reset (per-mode defaults); ingredient select (12 named + Custom) with editable grams-per-US-cup; Auto (10 significant digits) and 0–10 decimal precision; exact volume/weight factors; approximate ingredient bridge ratio = grams per US cup ÷ 236.5882365 mL; result card with value, equation (`=` or `≈ ... (Approximate)`), Approximate badge, ingredient note, unit hint; "All units at a glance" (Volume 15 rows and/or Weight 4 rows, ingredient rows carry ` (Approximate)`); Copy result and Copy all units with clipboard + textarea fallback and `role="status"` lines; exact MSG texts from the spec; SEO title/description; 3 FAQ `<details>` plus the 2 footer details.
- **Tag table (line numbers):**

| Tag | Lines |
| :--- | :--- |
| `[SECURITY]` | 434 (parse-amount regex only), 781 (textContent/DOM render), 933 (clipboard + textarea fallback) |
| `[LIMIT]` | 343 (`MAX_AMOUNT_CHARS` 80), 346 (`MAX_DENSITY_CHARS` 40), 350 (`AUTO_SIG_DIGITS` 10, decimals 0–10, sci limits) |
| `[DECISION]` | 353 (mismatch messages for volume/weight modes not given by the spec), 380 (ingredient measuring notes are builder text; grams values from the spec) |
| `[ASSUME]` | none |
| `[TODO-REVIEW]` | none |
| `[PERF]` | none (max 19 table rows per render) |

- **`[SEC:]` anchors:** constants 321, unit-tables 354, parse-amount 433, parse-density 484, format-number 505, convert 558, tables 603, equation 639, copy-text 660, controller 716, options 730, render 780, copy 932, events 999, init 1091, theme 1099, web-only 1148.
- **Self-check (all on temp files outside the repo):**
  - `node --check` on the full inline script: OK.
  - Node harness on extracted Zone 3: 78/78 checks pass, covering spec cases 1–11 (1 US cup = 236.5882365 mL; 16 US tbsp; 4.226752838; 1.056688209; 118.2941182; 28.34952313 / 28.349523125 at 9 decimals; 125 g ≈; 113.5 g; 125 g → 1 US cup; all 5 error texts plus density error texts; 0 and 2 1/2 = 591.4705912), plus scientific/fixed formatting, table counts (15/4/19 rows), mismatch errors and copy builders.
  - Playwright Chromium on the page via `file://` at 375 px and 320 px: 38/38 checks pass — initial result, mode switches, errors, copy buttons disabled on error, copy status, swap, reset, Convert, 0 network requests, 0 console/page errors, controls ≥ 24 px, no sideways scroll at 320 px.
  - Static scan: exact P0 CSP (1 meta), no `innerHTML`/`outerHTML`/`document.write`/`eval`/`new Function`/`localStorage`/`sessionStorage`/`fetch`/`XMLHttpRequest`.
- **Notes:** the ingredient note appends ` Not for medical, dietary, allergen or sodium-restricted dosing.` to the spec format as the safe-use reminder; `formatNumber` auto mode normalizes `toPrecision` output when rounding crosses 1e12 (e.g. `999999999999` → `1e12`). Browser/contrast were checked only at 375 and 320 px in Chromium; 768/1280 px and dark theme contrast are UNVERIFIED and left to review.
