# password-generator lead review (Step 3 REVIEWER / BLIND_AUDIT, Claude Sonnet, 2026-12-26)

Read: brief, build report, full `src/password-generator.html`. Security report NOT opened while writing this file.
Method: static read only. No browser, Node, screenshots or contrast tool run: runtime, 320/768/1280, contrast and file:// behaviour are UNVERIFIED.

## Checks that held (static)
- CSP meta equals P0. No innerHTML/outerHTML/document.write/eval/new Function, no storage, no fetch/XHR. All text via textContent.
- Inputs read with Number() + finite/integer/range checks (`normalizeOptions`, `normalizePassphrase`, `readNumber`, batch count). Limits and MSG are named constants.
- randomInt uses rejection sampling; BigInt inclusion-exclusion entropy is sound; crack time works in log10 space; Intl.NumberFormat used.
- Download names are constants. Shell order, hue class on body, tokens only, no gradients/shadows/web fonts. Theme button and [data-web-only] hiding present in code.
- 18 real `[SEC:]` anchors plus 1 reference in the `makeNew` JSDoc (line 718): the build report says 19 anchors and its tag table lists none of them.

## Findings
| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:copy] 785-788 | When "Hide" is on and the clipboard call fails, the selection is the bullet text, but the message says "The text is selected: press Ctrl+C". Ctrl+C copies bullets, not the password. | In the failure path, unmask the output first when the target is `#out`. | Open |
| L3-2 | Low | [SEC:events-generate] 854 | `change()` shows "Settings changed" then `makeNew()` clears it at once, so the note never appears. It would also show with no list. | Remember if a list existed, regenerate, then set the note only then. | Open |
| L3-3 | Med | [SEC:export] 625 | CSV cells starting with = + - @ may be read as formulas by spreadsheets (known `[TODO-REVIEW]`). Prefixing would change the password. | Decide: fix or accept with reason. | Open |
| L3-4 | Low | [SEC:render] 150 | `<output>` has an implicit live region, so every slider tick may read the password aloud. | Add `aria-live="off"` on `#out`. | Open |
| L3-5 | Low | [SEC:render] 704, 911 | Hide/Show buttons change their label and also set aria-pressed, so the state is said twice. | Accept (matches chip pattern). | Open |
| L3-6 | Low | build report | Anchor count (19) and the tag table omit the `[SEC:]` anchors. Report file is outside my edit scope. | Accept; noted in fixes file. | Open |
