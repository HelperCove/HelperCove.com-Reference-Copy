# Lead review: auto-loan-calculator (batch-05, Step 3 REVIEWER / BLIND_AUDIT)
Reviewer: Claude Sonnet, 2026-12-26. Written BEFORE opening the security report. Static read of `src/auto-loan-calculator.html` only (no browser, node or contrast run).

## Findings
| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:compute] line 370-375 | `(1+r)^n - 1` loses precision at tiny APR (e.g. 0.0001%): payment is slightly off, so `amortize` ends at month n with a small unpaid balance and totals/payoff are understated. | Use `Math.expm1(n*Math.log1p(r))` for `pow-1`; keep r=0 branch. | Open |
| L3-2 | Low | [SEC:constants] 249-260, [SEC:messages] 284 | `MSG.tooBig` hardcodes "$1,000,000,000" instead of using MONEY_MAX. | Build text from MONEY_FMT of MONEY_MAX. | Open |
| L3-3 | Low | build report tag table | Table lists 7 tags, no `[SEC:]` anchor rows; the page has 15 anchors (constants..web-only), all present and matching code. | Note only; table is the builder's file. | Open |
| L3-4 | Low | [SEC:events-input] 663 | Blank price with a filled APR (or the reverse) shows a red error while the user is still typing; the neutral state only applies when both are blank. Matches the build's [DECISION]. | None. | Open |

## Checks
- Rubric 1-3: CSP meta equals P0 text; no network, storage, innerHTML, eval, new Function; all DOM writes use textContent / createElement. Inputs: strict regex then Number() then isFinite. OK.
- Ids, data-* hooks, labels, aria-describedby and error `<p>` ids are consistent; shortcuts: none besides native.
- Design B: shell order (skip, header, band, workspace, .keep, prose, footer with ledger link + 2 closed details) OK; hue-money on body; tokens only; no gradient, shadow or web font; both themes have token values with plausible contrast (light --warn #9c3d00, dark --warn #ffc21a). 320 px: fields go one column under 420 px; table scrolls in its own box. All UNVERIFIED by measurement.
- Web-only: `[data-web-only]` hidden on file:, brand/category hrefs removed. OK.
- JSDoc present on functions; `amortize` JSDoc "loop capped" true. Tags in the build table match the lines (249, 265, 318, 540, 574, 693, 709).
- Not verified: runtime behavior, 320/768/1280 px view, contrast ratios.
