# topsoil-calculator — Step 1 build report (batch-28, climb-200 #133)

- Builder: Freebuff subagent (Step 1 BUILDER / SELF_SMOKE), 2026-12-29.
- Source: `src/topsoil-calculator.html` — 1,042 lines; 56,418 bytes raw / 16,133 bytes gzip.
- Spec: `C:\WEBSITES\_team\specs\build\topsoil-calculator.md` (no live copy).
- Zones: 1 Y, 2 Y (CSS + markup), 3 Y, 4 Y. Named functions: 35, all with JSDoc. `[SEC:]` anchors: 18, unique.
- CSP: exact P0 meta line from `src/template-master.html` (`connect-src 'none'`). No library, no network, no storage, no external resources.
- Page shell: `body class="tool hue-home"`, category link `index.html#home` ("Home and health"), title `Topsoil Calculator - HelperCove (Private, Offline)`, meta description from the spec.

## Features vs spec

- Units toggle (Feet / inches default, Metres / cm) and bed shape (Rectangle default, Circle). Each switch resets the numeric fields to that combination's defaults and clears the result: imperial rectangle 20 × 10 ft, depth 6 in, bag 1 cu ft; imperial circle D 10 ft; metric rectangle 6 × 3 m, depth 15 cm, bag 25 L; metric circle D 3 m.
- Limits: dimensions 0.5–2,000 ft / 0.15–600 m; depth 0.5–36 in / 1–90 cm; bag volume 0.1–10 cu ft / 1–100 L (read and checked only when "Also show bags" is on).
- Outputs: bed area; volume in ft³, cu yd (headline) and m³; litres (metric only, 1 dp); bag count when bags are on; formula line; Copy summary; Reset. Display rounding is half-up to 2 dp (1 dp litres). Bags = `ceil(volumeInBagUnit / bagVolume − 1e-9)` from the unrounded volume.
- Errors: inline message under the field (`MSG` object) with `role="alert"`; on error the result block is hidden and Copy is disabled; status line with `role="status"`.
- No compaction factor. Prose and FAQ state "soil settles a little; add up to 10% for a loose fill" and that bulk soil is sold by the cubic yard / cubic metre.
- Keyboard/a11y: Enter in a text field calculates, Escape resets; chips use `aria-pressed`; skip link; theme button; saved `file://` copies hide web-only links.

## Risk and decision tag table (line numbers in the source)

| Line | Tag | Text |
|---|---|---|
| 310 | `[DECISION]` | `hue-home` and the "Home and health" band link (`index.html#home`) match the other home-and-project pages; the generated batch-28 prompt line said `hue-text`, which points at no section in `index.html`. |
| 321–333 | `[LIMIT]` | 13 named input limits: dimensions, depth and bag volume (ft/m, in/cm, cu ft/L) plus the 24-character field cap. |
| 344 | `[SECURITY]` | Strict decimal regex on user text; `Number()` would also accept `1e9` and `0x10`. |
| 867 | `[SECURITY]` | Plain-text clipboard write only after the user clicks Copy. |
| 884 | `[SECURITY]` | `execCommand` fallback for saved `file://` copies; the temporary textarea is always removed. |

No `[TODO-REVIEW]` and no `[ASSUME]` in the source.

## Self-check (what ran)

- Node, Zone 3 logic extracted from the page: **70/70 checks passed** — all 10 spec test cases (200.00 ft² / 100.00 ft³ / 3.70 cu yd / 2.83 m³ and 100 bags; 134 bags; 25.00 ft² / 4.17 ft³ / 0.15 cu yd; 78.54 ft² / 39.27 ft³ / 1.45 cu yd; 24.00 m² / 3.60 m³ / 127.13 ft³ / 4.71 cu yd / 3,600.0 L / 144 bags; 28.27 m² / 2.83 m³ / 99.85 ft³ / 3.70 cu yd; 67 bags), limit accept/reject at every boundary, empty/negative/Unicode/exponent/comma/over-length parsing, half-up rounding (2.675 → 2.68, 1.005 → 1.01), formula line and summary text.
- Playwright Chromium on `file:///C:/HelperCoveV2/HelperCove.com-Reference-Copy/src/topsoil-calculator.html`: **58/58 checks passed** — load, defaults, Calculate, bags toggle and 1.5 cu ft bags, metric 6 × 4 m case, circle 6 m case, invalid inputs, Reset, unit/shape switches, theme toggle, Copy click (no crash), no sideways scroll at 320/768/1280 px, zero console/page errors, zero network requests.
- Static checks: exact P0 CSP meta; no `innerHTML`, `outerHTML`, `document.write`, `eval`, `new Function`, `fetch`, XHR, WebSocket, worker, WASM or storage hits; 2 external links only (Inspect Annotated Source, View Audit Ledger).

## Not covered / notes

- `[IMPROVE]` Beds are rectangle or circle only (per spec). L-shaped beds: the page hint suggests adding each rectangle's area.
- The gate (`build_and_stamp.py` + Playwright suite) was not run here; the router runs it.
- Firefox and WebKit were not tested in this step.
