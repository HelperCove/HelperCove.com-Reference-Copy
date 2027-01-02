# standard-deviation-calculator — build report (batch-41, Step 1 BUILDER / SELF_SMOKE, Freebuff)

- **Page:** `src/standard-deviation-calculator.html` — 1 file, 729 lines, 39,897 B raw / 12,672 B gzip. Dist size and SHA are set by the gate (`build_and_stamp.py`); the receipt SHA line says `PENDING_STAMP`.
- **Zones:** Y — Zone 1 receipt (L1-20), Zone 2 CSS (L29-119) + markup (L124-215), Zone 3 logic (L218-425), Zone 4 controller (L427-725).
- **Functions:** 19 named `function` declarations, each with a JSDoc header, plus 3 inline IIFEs/callbacks (`initTheme`, its `followSystem` handler, `hideWebOnlyOnFile`) with headers.
- **`[SEC:]` anchors:** 16, all unique — constants 219 · messages 232 · parse 250 · compute 278 · format 328 · formula 374 · summary 400 · state 428 · dom 432 · render 444 · events-input 516 · copy 564 · events-buttons 605 · init 636 · theme 660 · web-only 710.
- **Risk tags:** 1 `[SECURITY]`, 1 `[LIMIT]`, 2 `[DECISION]`, 1 `[PERF]`, 0 `[ASSUME]`, 0 `[TODO-REVIEW]`.
- **CSP:** P0 exact (L9): `default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'none'; connect-src 'none';`. No `hc-models` meta, no external assets, no storage, no network, no libraries.

## Risk tags (line numbers)

| Tag | Lines |
|---|---|
| `[SECURITY]` | 251 (token split + strict number regex before `Number()`) |
| `[LIMIT]` | 220 (`LIMITS`: 100,000 values, token 20 chars, `\|x\|` ≤ 1e12, 4/6 dp, 8 formula terms) |
| `[DECISION]` | 229 (default dataset from the spec), 296 (two-pass Σ(x − μ)² for every n) |
| `[PERF]` | 310 (two-pass loop up to 100,000 values) |
| `[TODO-REVIEW]` | none |
| `[ASSUME]` | none |

## What was built vs the spec

- Input: one multi-line number box, default `2, 4, 4, 4, 5, 5, 7, 9`, hint "Write 1000, not 1,000". Delimiters: comma, semicolon, space, tab, newline (any mix); trailing delimiters ignored.
- `parseDataset(raw)`, `stats(list)` and `fmt(x, dp)` are pure. Strict token regex `/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i`; rejects token > 20 chars, non-number tokens (message names token and 1-based position), `|x|` > 1e12, and > 100,000 values ("Input is limited to 100,000 values — nothing changed").
- Results: count n, sum, mean μ (4 dp), Σ(x − μ)² (6 dp), population variance σ² and standard deviation σ, sample variance s² and standard deviation s (6 dp). Round half up (+1e-9), trailing zeros trimmed; display only, math in double precision; tiny negative clamped to 0. n = 1 shows "Need at least 2 values" on both sample rows only; empty box shows a prompt and clears the results.
- Formula lines written out with the user's numbers (first 8 terms, then "…"): mean, Σ(x − μ)² expansion, population variance and σ, sample variance and s. Copy summary copies a plain-text block (results + formula) via `navigator.clipboard` with a select + `execCommand('copy')` fallback and an inline "Copied!" status. Reset button (and Escape outside a field) restores the default numbers.
- Design B "Signs": hue-text, category band link to `writing-tools.html` with text "Writing and text", workspace cards, `.keep` (Download + Inspect Annotated Source), prose with formula table and limits, footer with ledger link and 2 closed `<details>`, fun fact, support note. Light/dark theme, memory only.

## Self-check

- `node --check` on the extracted script: PASS. Static scan: 0 `innerHTML`/`outerHTML`/`document.write`/`eval(`/`new Function`/storage/`fetch`; no `alert`/`confirm`/`prompt`.
- Node test of Zone 3 on a temp copy (Temp/sd_test2.js): spec cases 1-9 exact (all values match the table); case 10 empty gives n 0 and the page shows the prompt. Extra checks: trailing delimiters ignored, 20-char and 1e12 limits give their messages, constant data 5,5,5 gives 0, `fmt(-0)` is "0", 1e9+1/1e9+2/1e9+3 gives Σ(x − μ)² = 2 (two-pass, no digit loss), 100,000 values computes in about 2 ms with σ = 1.999988, 100,001 values returns the limit message.
- Headless Chromium (Playwright, local HTTP and `file://`), 27 checks pass: default results 8 / 5 / 32 / 4 / 2 / 4.571429 / 2.13809 and 6 formula lines; bad token `3, x, 5` → `Value 2 is not a number: 'x'` and results cleared + Copy disabled; n = 1 sample rows; empty prompt; Reset restores default; Copy shows "Copied!" and clipboard holds summary; theme toggles light/dark; no sideways scroll at 320 px; 100,000 values work and formula is cut with "…"; 100,001 values shows the limit message; 0 console errors and 0 external requests. Saved copy from `file://`: web-only blocks hidden, brand/category lose href, tool still calculates, 0 errors.
- Not run: contrast measurement tool (colours use the template tokens); real screen-reader pass; the repo gate (left to the router after hand-off).

## Notes and decisions

- `[DECISION]` `stats()` uses the two-pass form (mean first, then Σ(x − μ)²) for every n. The spec names the identity Σx² − (Σx)²/n for small data and the corrected two-pass form for n > 10,000; two-pass always is algebraically equal and avoids digit loss with large offsets, which the spec's own reason gives.
- `[DECISION]` Error messages for the two limits the spec does not word are fixed in `MSG`: "Value N is too long (20 characters max): '…'" and "Value N is out of range (1e12 max): '…'". Position is 1-based over non-blank tokens, matching the spec example.
- `[DECISION]` The formula shows the first 8 terms plus "…" (`LIMITS.FORMULA_TERMS`) so a 100,000-value list stays readable.
- `[DECISION]` Sums ≥ 1e21 keep JavaScript exponent text in `fmt` (toFixed switches to exponent form there); such values only come from extreme inputs (many values near 1e12).
- Category band links to `writing-tools.html` because index.html maps hue-text to "Writing and text" and site quality checks that category links point to a real category page.
