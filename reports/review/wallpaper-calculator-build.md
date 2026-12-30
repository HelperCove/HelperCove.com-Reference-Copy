# Build report — wallpaper-calculator (Step 1 BUILDER / SELF_SMOKE, Freebuff)

- **Date:** 2026-12-29 · **Batch:** batch-28 · **Spec:** `_team/specs/build/wallpaper-calculator.md` (no live copy)
- **File:** `src/wallpaper-calculator.html` — 856 lines, 44,768 B raw, 13,457 B gzip (44.8 KB / 13.5 KB)
- **Zones:** Y / Y / Y / Y — Zone 1 receipt, Zone 2 CSS + markup, Zone 3 pure logic, Zone 4 controller + theme/web-only (template code kept verbatim)
- **Functions:** 33 named functions + 3 IIFEs; JSDoc header on every function; 41 JSDoc blocks
- **Anchors (9, unique):** `[SEC:constants]` 257, `[SEC:parse-input]` 306, `[SEC:cut-length]` 325, `[SEC:compute]` 339, `[SEC:format-number]` 394, `[SEC:summary]` 433, `[SEC:controller]` 457, `[SEC:theme]` 792, `[SEC:web-only]` 841

## Risk tag table

| Tag | Line | Note |
|---|---|---|
| `[LIMIT]` | 258 | Fixed ranges: width 1–2,000 ft (0.3–600 m), height 1–20 ft (0.3–6 m), roll width 1–60 in (2–150 cm), roll length 1–100 ft (0.3–30 m), repeat 0–48 in (0–120 cm). |
| `[SECURITY]` | 307 | Input text is checked against a strict decimal pattern; no markup, no code, no network. |
| `[ASSUME]` | 340 | Every drop is cut to the full wall height; all walls are the same height; doors and windows are already subtracted from the width. |
| `[DECISION]` | 341 | No extra waste is added; rounding drops and rolls up already covers edges and matching. |
| `[SECURITY]` | 458 | Every value shown from input is set with `textContent`; no markup is built from user text. |
| `[DECISION]` | 459 | Price is cleared on Reset and on unit switch (defaults table has price blank). |
| `[DECISION]` | 137 (HTML) | Body hue is `hue-home` (Home and health, hub home-and-project); the batch-28 build prompt template text said `hue-text`. |
| `[TODO-REVIEW]` | — | none left open. |

## Built vs the spec

- Purpose: drops and rolls of wallpaper from total wall width, wall height, roll width, roll length and pattern repeat.
- Inputs: unit toggle Feet/inches (default) and Metres/cm; defaults imperial 40 ft, 8 ft, 20.5 in, 33 ft, 0 in; metric 12 m, 2.5 m, 52 cm, 10 m, 0 cm; optional price per roll; hint line; all limits above.
- Outputs: drops needed, cut length per drop, drops per roll, rolls needed, wall area (2 dp, ft² or m²), estimated cost when a price is entered, formula line, summary box, Copy summary, Reset, inline field errors.
- Rules: same as spec — inches / centimetres; `drops = ceil(width / rollWidth − 1e-9)`; `cut = repeat > 0 ? ceil(height / repeat − 1e-9) × repeat : height`; `dropsPerRoll = floor(rollLength / cut + 1e-9)`; `rolls = ceil(drops / dropsPerRoll − 1e-9)`; roll shorter than one drop gives the spec message (cut length shown in in or cm) and no result; unit switch resets to that system's defaults and clears the result.
- SEO title / meta description / 3 FAQs: copied from the spec (HTML-escaped `&` in the title).
- No feature dropped. No library, no network, no storage, no AI.

## Self-check (temp copy outside the repo: `C:/Users/kinde/AppData/Local/Temp/wc-ui/`)

- **Node (Zone 3 pure logic, 35 checks):** spec test cases 1–9 all match (T1 24/96/4/6, T2 100/3/8, T3 108/3/8, T4 18/4/5, T5 18/100/3/6, T6 $210.00, T7 24/250/4/6 + 30.00 m², T8 270/3/8, T9 "cut length 144 in" error); test 10 and limits/edges pass (0, negative, text, over limit, repeat 49, price −5, price text, empty, blank price, bounds 0.3 and 600 m, repeat 8 → cut 96 exact, repeat 3.5 → cut 98).
- **Big 5 style inputs:** empty, huge (100 digits), negative, text, unicode digits `٤٠`, emoji, spaces (trimmed, accepted), comma, exponent, `Infinity` — all handled, none reach NaN/Infinity in the UI.
- **Chromium headless (`@playwright/test` 1.66, `file://` copy):** 26 checks pass — default run shows 6 rolls, metric switch resets defaults and labels, metric 6 rolls + 30.00 m², repeat 30 → 8 rolls, width 0 inline error and hidden result, empty box error, roll 10 ft with 12 ft wall → spec message, Enter runs, cost $210.00, summary filled, Copy shows Copied or blocked message, Escape resets, theme toggles, no sideways scroll at 320/768/1280, zero console/page errors, zero network requests.
- **CSP:** exact P0 meta line copied from `src/template-master.html`; no other network allowance; no wasm/worker/storage references; `node --check` on the inline script OK.
- **Not run here (router runs the gate):** `scripts/build_and_stamp.py`, `--verify`, minified dist, Playwright gate logs. The minified dist has not been checked.

## [DECISION] / [IMPROVE]

- **Hue:** used `hue-home`, category link `index.html#home`, category name "Home and health" because the tool belongs to the home hub. The climb build-prompt template said `hue-text`; the climb hue map in `make_batch.py` probably keys on the URL hub text while `climb-72.tsv` has the display name "Home & Project" — router should check the map for the other climb batches.
- Cut length in the error message and formula uses the small unit (in or cm); wall area uses ft² or m².
- [IMPROVE] Template-master has no prose block; `prose` was placed after the `.keep` block and before the fun-fact line, as the batch prompt lists it.
