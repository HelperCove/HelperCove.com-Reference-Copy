# Build report — Break-Even Calculator (`break-even-calculator`)

Batch: batch-37 · Step 1 BUILDER / SELF_SMOKE · Builder+Annotator: Freebuff · Date: 2027-01-01

- File: `src/break-even-calculator.html` — 923 lines, 54,181 bytes raw, 15,214 bytes gzip.
- Zones: Y (Zone 1 receipt, Zone 2 CSS + markup, Zone 3 pure logic, Zone 4 DOM controller).
- Zone markers: 8 (ZONE 2 START/END x2, ZONE 3 START/END, ZONE 4 START/END); `[SEC:]` anchors: 20.
- Functions: 26 named function declarations plus 2 IIFEs and the controller.
- CSP: exact P0 line (`connect-src 'none'`); no network, no storage, no worker/wasm, no library.
- Design B "Signs": `body class="tool hue-money"`, band link `money-tools.html` ("Money"), workspace card, `.keep`, prose, footer with ledger link and 2 closed `<details>` (plus 3 FAQ `<details>`).
- Template: `<title>` and meta description from the spec. File works from `file://`.

## Risk and review tags (line numbers)

| Tag | Line | Note |
|---|---|---|
| [LIMIT] | 281 | 12 digits and 32 characters per field; target profit optional (blank = 0) |
| [LIMIT] | 284 | `MAX_RESULT = 1e15`: larger results are refused to keep whole-unit counts exact |
| [DECISION] | 288 | Currency symbols are display only; no exchange rates or locale formats |
| [DECISION] | 293 | All user-facing text lives in `MSG`, including the exact spec error wording |
| [SECURITY] | 348 | Anchored linear regex for plain unsigned decimals only |
| [SECURITY] | 652 | Rendering uses `textContent` only; no markup strings |

No `[ASSUME]` or `[TODO-REVIEW]` tags remain.

## What was built vs the spec

- Inputs: fixed costs (10000), price per unit (20), variable cost per unit (12), target profit (0, blank = 0), currency select ($, £, €, ¥, none).
- Outputs: contribution margin and ratio, break-even units (exact and whole), break-even revenue (exact units and whole units x price), target-profit units (exact and whole), target revenue (exact and whole), formula lines with numbers substituted, copy summary, reset, inline validation.
- Rules: F >= 0, p > v, v >= 0, T >= 0, max 12 digits; p <= v shows the exact spec message; negatives name the field; non-numeric shows "Enter a number". Whole units = `Math.ceil(U - 1e-9)`; display rounds half up with 2 dp and thousands separators; everything uses the exact units, not the rounded whole units. F = 0 shows 0 units and 0.00 revenue.
- Pure functions: `bepUnits`, `bepRevenue`, `targetUnits`, `marginRatio`, plus `parseAmount`, `validateInputs`, `computeAll`, `format2`, `formatMoney`, `summaryText`, `runSelfTests`. Exposed read-only as `window.BreakEvenCalc`.
- Page states: "This is a simple business estimate, not financial or tax advice" and "no tax, financing or depreciation" are on the page and in the FAQ.
- Page-specific choices: fields become one column at 420 px or less; `[DECISION]` result cap (see tag table); FAQ answers use the spec text.

## Self-check done

- Node (temp copy outside the repo, Zone 3 extracted): `runSelfTests()` passed 10/10 spec cases (cases 1-10), including case 6 whole units 1,112 -> $23,352.00 while exact revenue is $23,333.33.
- Node extra checks: `1.005 -> 1.01`, `2.675 -> 2.68`; 40-character field rejected with the character message; 13 digits rejected with the digit message; huge-result input refused; `currency="constructor"` falls back to `$`; inline syntax check passed.
- Playwright (Chromium, `file://`, 320 px): no console errors, no sideways scroll, defaults show $8.00 / 40.00% / 1,250.00 units / $25,000.00; case 6 and the p <= v error render correctly (field gets `aria-invalid`); currency "none" shows plain numbers; copy summary and reset work; `data-selftest="pass"`.
- Static check: no `innerHTML`, `outerHTML`, `document.write`, `eval(`, `new Function`, `fetch(`, `XMLHttpRequest`, `WebSocket`, `localStorage`, `sessionStorage`; no duplicate ids; every `$("...")` id exists in the markup. Only two `https://` strings, both in the static GitHub ledger/source links.

## [IMPROVE] / [DECISION] notes

- [IMPROVE] A currency symbol list is fixed to the spec set ($, £, €, ¥, none); other currencies need a new reviewed change.
- No features were dropped: this is a new page with no live copy.
