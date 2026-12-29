# QA Report — mortgage-calculator (batch-04, Step 5 TESTER / RE_VERIFY)
Tester: Antigravity (Gemini) | Date: 2026-12-26 | Target: `src/mortgage-calculator.html` (`file://`), gate `reports/review/batch-04-gate.txt`.

## Checks Run
- Worked numbers: $400k / 20% down / 6.5% / 30y -> Loan $320,000.00, P&I $2,022.62, total interest $408,142.36, 30 years, $0.00 final balance. Zero-rate ($360k / 0% / 30y) -> $1,000.00/mo. Down >= price -> $0.00 + no-loan message.
- Big 5: blank/empty, malformed (`abc`, `-5`), overflow (`999999999999`, `35%`, `99y`), zero-rate, down >= price all handled with `aria-invalid` and clear messages; 0 console/page errors.
- Network & Storage: 0 external requests, `localStorage.length === 0`, `sessionStorage.length === 0`. Gate passed (`verify_offline.spec.js` 54/54, raw 32,562 B, gzip 10,453 B).
- Design B, Viewports & Theme: `body.tool.hue-money`, `.keep`, 2 closed footer `<details>`, `[data-web-only]` hidden on `file://`, 0 horizontal overflow at 320/768/1280 px, theme toggle switches light (`#fff`/`#111`) <-> dark (`#121212`/`#fff`), Escape resets cleanly.

## Fix Verification
- S2-1 / L3-1 (Med): Closed. Rate `0.00000000000001` yields finite P&I `$888.89`, 30y payoff, `$0.00` final balance.
- S2-3 / L3-2 (Med): Closed. Cap case (`$10bn`, 20% down, 30%, 50y) ends with `$0.00` balance and >25% warning.
- S2-2 / L3-3 (Med): Closed. Extra `$500` + escrow `$180` shows `$2,702.62` total, sub-line includes `+ $500.00 extra`, payoff 18y.
- L3-4 (Low): Accepted reason agreed (unused `warnings` array is harmless).

## Rubric (Rows 1-7)
| CSP/0-Net | Security | Big 5 | A11y/Theme | Size | Sync | Redesign |
| :-: | :-: | :-: | :-: | :-: | :-: | :-: |
| PASS | PASS | PASS | PASS | PASS | N/A | PASS |

Verdict: CLEAN
