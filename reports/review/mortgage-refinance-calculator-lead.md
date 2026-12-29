# Lead review (blind): mortgage-refinance-calculator, Step 3 REVIEWER, Claude Sonnet, 2026-12-26
Read: brief, build report, full page, ledger. Security report not opened when this was written.
Tag table check: all 20 `[SEC:]` anchors and all 10 tags match the file lines (checked by reading). CSP line is P0. No storage, network, innerHTML or eval.

| ID | Sev | Where | Problem | Fix |
|---|---|---|---|---|
| L3-1 | Med | [SEC:payment] 779-785 | A tiny accepted rate (e.g. 0.0000000001) makes `1+r` equal 1, so `pow-1` is 0 and the payment is Infinity. Metrics then show $0.00 and break-even/net are wrong. Near-tiny rates also lose precision. | Use `principal*r / -expm1(-n*log1p(r))`; fall back to principal/months if not finite. |
| L3-2 | Med | [SEC:analyze] 868 | With costs rolled in, the new payment already repays the costs, and `netAt` subtracts the full costs again. Net savings and break-even are understated (conservative) in roll mode. | Judgement call, matches the live tool. Keep the number; say so in the prose so it is not hidden. |
| L3-3 | Low | Zone 2 CSS 65 vs markup 181, 313 | `sr-only` is used on the form h2 and the table caption, but only `.sr` is defined. Both show as visible text. | Use class `sr` on both. |
| L3-4 | Low | [SEC:copy]/[SEC:controller] 1356, 1378, 1670, 1671, 1824, 1825 | Six small callbacks have no JSDoc (rule: every function). | Add short JSDoc headers. |
| L3-5 | Low | markup 254, 281 | The cost-mode error is not linked to the radio group; the banner is `aria-live` and re-reads on each keystroke. | Accept: matches live behavior, no data loss. |
| L3-6 | Low | [SEC:export] 1702 | Blob URL is revoked right after `click()`; some browsers may cancel the download. Tested OK in Chromium. | Accept: fixed by the `[SECURITY]` decision to revoke at once. |

Notes: tag-table line numbers will shift after the edits; the build report is not edited by this step. No High findings. Sideways scroll, themes and contrast were not run in a browser here (UNVERIFIED; Step 5 QA).
