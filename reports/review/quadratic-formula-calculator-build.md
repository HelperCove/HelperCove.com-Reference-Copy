# quadratic-formula-calculator — build report (batch-41, Step 1 BUILDER / SELF_SMOKE, Freebuff)

- **Page:** `src/quadratic-formula-calculator.html` — 1 file, 853 lines, 45,428 B raw / 13,891 B gzip. Dist size and SHA are set by the gate (`build_and_stamp.py`); the Zone 1 SHA line says `PENDING_STAMP`.
- **Zones:** Y — Zone 1 receipt (L1-22), Zone 2 CSS (L29-131) + markup (L135-261), Zone 3 logic (L264-539), Zone 4 controller (L541-850).
- **Functions:** 24 named `function` declarations, each with a JSDoc header, plus inline callbacks.
- **`[SEC:]` anchors:** 19, all unique, each block under 60 lines. Risk tags: 1 `[LIMIT]`, 1 `[DECISION]`, 2 `[SECURITY]`, 0 `[ASSUME]`, 0 `[TODO-REVIEW]`.
- **CSP:** P0 exact (L32): `default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none';`. No `hc-models` meta, no external assets, no storage, no network, no libraries.
- **Vendored block:** none (own code GNU AGPL-3.0).

## Risk tags (line numbers)

| Tag | Lines |
|---|---|
| `[SECURITY]` | 290 (user text parsed with `Number()` only), 601 (results written with `textContent` only) |
| `[LIMIT]` | 266 (`LIMITS`: 12 characters per box, `|value| <= 1e9`) |
| `[DECISION]` | 268 (round half up with 1e-9 bias; `|D| < 1e-12` is exact zero) |
| `[ASSUME]` | none |
| `[TODO-REVIEW]` | none |

## `[SEC:]` anchor index

constants 265 · messages 273 · parse-input 289 · format-number 308 · equation 334 · roots 361 · format-roots 402 · solve-inputs 458 · selftest 486 · state 542 · dom-helpers 564 · render 600 · calculate 642 · copy 666 · events-input 718 · events-buttons 767 · theme 785 · web-only 834 · init 847

## What was built vs the spec

- Three coefficient boxes a, b, c with defaults `1`, `-3`, `2`; decimals, negatives and zero allowed; live update (150 ms debounce), Enter recalculates, Reset restores the defaults `1, -3, 2`.
- Validation: blank box gives the prompt state with no result; `a = 0` gives "a must not be 0 — with a = 0 the equation is linear, not quadratic."; non-numeric gives "Enter a number"; value over 1e9 (or over 12 characters) gives "Value is too large".
- Equation text: coefficient 1 hidden (`x²`, `−x²`), zero terms dropped, true minus sign: `x² − 3x + 2 = 0`.
- Discriminant `D = b² − 4ac` with the three meaning lines; real roots in ascending order; one repeated root with the "repeated root" note; complex roots as `p + qi` / `p − qi` using `|2a|`, zero real part shown as `2i` / `−2i`; stable root form for `D > 0` (`q = −0.5·(b + sign(b)·√D)`, roots `q/a` and `c/q`, both 0 when `q = 0`).
- Vertex `(h, k)` with `h = −b/(2a)`, `k = (4ac − b²)/(4a)` and axis `x = h`. Values and roots shown to 4 dp, trimmed, half up, `−0 → 0`.
- Copy summary (plain text, clipboard API with select+execCommand fallback, inline status), Reset, inline errors. No storage, no URL change, no AI, no network.
- Design B "Signs" shell from `src/template-master.html`: band link `writing-tools.html` with text "Writing and text", body class `tool hue-text`, workspace, `.keep`, how-it-works prose with formula table, 3 spec FAQs, footer ledger link and 2 closed details, theme toggle, `data-web-only` hidden on `file://`.
- SEO title `Quadratic Formula Calculator — Roots, Discriminant & Vertex` and the exact meta description from the spec.

## Self-check

- `node --check` on the extracted script: PASS. Static scan of own code: 0 `innerHTML`/`outerHTML`/`document.write`/`eval(`/`new Function`/storage/network/`Math.random`/`alert`/`confirm`/`prompt`.
- Node test of Zone 3 on a temp copy (temp script outside the repo): `runSelfTest()` 52/52 pass — spec cases 1-8 and 10 (equations, D, roots, vertex, order, complex `2i`/`−2i` and `−0.5 ± 0.866i`, repeated root note), case 9 error messages (`a = 0`, `x`, `1e10`) and blank prompt state, plus the three meaning strings.
- Headless Chromium on `file://`: default state matches case 1; all cases 1-8 and 10 match in the DOM; error states hide the result and disable Copy with the exact messages; blank box shows the prompt row; reset restores `1, -3, 2`; Copy shows "Summary copied."; theme toggles light/dark; no sideways scroll at 320/768/1280 px; 0 console errors, 0 page errors, 0 external requests.
- Not run: the repo gate (`build_and_stamp.py` / Playwright suites) is left to the router after this hand-off; screen-reader and print checks were not run.

## Notes and decisions

- `[DECISION]` Inputs are `type="text"` with `inputmode="decimal"` and `maxlength="12"` (not `type="number"`), so text such as `x` reaches validation and gives "Enter a number", and the 12-character cap works.
- `[DECISION]` A text longer than 12 characters gives "Value is too large" (it can never be a valid capped value); `Number()` accepts scientific notation and leading `+`.
- `[DECISION]` A complex imaginary part that rounds to 0 shows the real part twice; this only happens for very small negative D.
- `[DECISION]` Reset shows "Reset to a = 1, b = −3, c = 2." inline and focuses the a box; Escape does the same when focus is outside an input.
- `[IMPROVE]` None needed; the spec table is fully covered by plain JavaScript.
