# brick-calculator — Step 1 BUILD / SELF_SMOKE report (Freebuff, 2026-12-30)

- Batch: batch-29 · Spec: `C:/WEBSITES/_team/specs/build/brick-calculator.md` · Hub: Home & Project (`tool hue-home`) · Live copy: none
- Size: 47,594 B raw / 14,305 B gzip · 898 lines · one file, no library, no external asset.
- Zones: 4/4 (Zone 1 receipt with `PENDING_STAMP`; Zone 2 CSS + markup; Zone 3 pure logic; Zone 4 DOM controller). Markers exact.
- Functions: 25 named (plus 6 inline event callbacks). Every function has a JSDoc header.
- Anchors: 30 `[SEC:]` anchors, all unique.

## Tag table
| Tag | Line | Note |
|---|---:|---|
| `[SECURITY]` | 384 | `parseDecimal`: linear decimal regex + `Number()`, no eval |
| `[SECURITY]` | 575 | `showErrors`: text only from `MSG`, written with `textContent` |
| `[SECURITY]` | 620 | `renderResult`: text built from numbers only, `textContent` |
| `[LIMIT]` | 267 | allowed ranges per unit system (L, H, brick, joint, waste) |
| `[LIMIT]` | 272 | unit text for labels and messages |
| `[DECISION]` | 264 | `MM_PER_IN = 25.4` kept as the standard inch for reviewers; arithmetic in each unit path uses only its own factors (`IN_PER_FT`, `MM_PER_M`) |
| `[DECISION]` | 277 | switching units resets fields to that unit's defaults and clears the result |

No `[ASSUME]`, `[TODO-REVIEW]` or `[PERF]` lines. Risk tags by anchor: `[SEC:parse-input]` 383, `[SEC:compute]` 401, `[SEC:rounding]` 320, `[SEC:render-result]` 619.

## What was built vs the spec
- All inputs and defaults from the spec: Imperial (L 20 ft, H 8 ft, brick 7.625 × 2.25 in, joint 0.375 in) / Metric (L 6 m, H 2.5 m, brick 215 × 65 mm, joint 10 mm); openings 0; waste 5; price blank. Unit switch resets to that unit's defaults and clears the result.
- Limits: L 1–200 ft / 0.3–60 m; H 0.5–30 ft / 0.15–10 m; brick sides 1–24 in / 25–400 mm; joint 0.125–1 in / 3–25 mm; openings 0 up to the gross wall area; waste 0–20 %; price ≥ 0 when entered.
- Outputs: net and gross wall area (2 dp), openings, bricks per ft² / m² (2 dp), bricks (integer), optional cost (2 dp), formula line, Copy summary, inline field errors per field. The panel hides and clears on any error.
- Formula: `cell = (brickL + joint) × (brickH + joint)`; `bricks = max(0, ceil(netArea × (1 + waste/100) / cell − 1e-9))`; `bricks per ft² = 144 / cell` (or `1,000,000 / cell` in mm²); cost = bricks × price. Counts come from unrounded values; display rounding is half-up to 2 dp via a BigInt decimal-string `round2` (large values keep the cents).
- Extras kept simple: Enter in any field submits the form (Calculate), Escape resets, Copy summary uses `navigator.clipboard.writeText` with a plain message when it is unavailable. Initial load shows the default estimate; Reset and a unit switch clear the result.
- SEO title and meta description and the 3 FAQs are word-for-word from the spec. Prose has 3 sections (how it works, what is not included, questions).
- [DECISION] Price guard: a price that makes bricks × price non-finite (or non-finite text) returns a field error on price instead of a wrong cost. [DECISION] A brick count of 0 (openings equal to the wall area) shows "0 bricks". [DECISION] Copy has no select-text fallback; it shows the spec-style message instead.

## Self-check done
- Extracted Zone 3 and ran it in Node (Windows, temp folder outside the repo): spec test cases 1–10 all pass — t1 1,098 bricks / 160 ft² / cell 21 in²; t2 1,152; t3 140 ft² / 1,008; t4 65 ft² / cell 21.984375 / 426; t5 cost $713.70; t6 1,207; t7 6.86 per ft²; t8 934 bricks / cell 16,875 mm²; t9 889; t10 field errors for L 0, H 0, waste 25, joint 0, brick 0 and openings 200 ft².
- Extra Node checks: openings = gross → 0 bricks; negative openings; letters; price −2, price 0 and a 400-digit price error; metric openings over the wall error; `round2` on 1.005, 2.675, 0.005 and 999999999999999.9.
- `node --check` on the extracted script: OK. Static checks: CSP meta is the exact P0 line; no `innerHTML`/`eval`/`new Function`/`document.write`/`fetch`/`XMLHttpRequest`/storage APIs; only the two GitHub links (source, ledger) plus site-relative links; one `<h1>`; 5 closed `<details>`; every `id`, `for` and `aria-describedby` reference resolves; no sideways overflow rules; 320 px single column.
- Not run by the builder: the router gate (`build_and_stamp.py`, Playwright) and any browser session.
