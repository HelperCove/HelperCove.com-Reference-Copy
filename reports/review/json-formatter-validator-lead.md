# Lead review: json-formatter-validator (batch-05, Step 3 REVIEWER / BLIND_AUDIT)
Claude Sonnet, 2026-12-26. Read: whole `src/json-formatter-validator.html` (956 lines), build report, ledger. Security report not opened until this file was written.

Rubric: CSP exact P0 (PASS by reading). Zones 1-4 present. JSDoc present on all functions. No innerHTML/eval/storage/network. Design B shell order, hue-text on body, tokens only, no gradients/shadows/web fonts. Browser, contrast and 320 px checks NOT run (UNVERIFIED).

| ID | Sev | [SEC:] + line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:compute] 648, 652 | `JSON.stringify` in `runJson` is not guarded. Deeply nested valid input (parse succeeds) can throw RangeError, so `runAction` throws and the UI shows nothing. Pretty-print can also expand a small input far past the input cap (memory/hang). The doc comment says "never throws". | Wrap stringify in try/catch, add a named output cap constant and message, return a structured error. | Open |
| L3-2 | Low | build report tag table | Report says 20 [SEC:] anchors; the page has 16. Tag lines 351/470/606/682/705/784/825 are correct. | Note only (build report is not edited by Step 3). | Open |
| L3-3 | Low | Zone 1 receipt 13-16 | Lead/Security/QA receipt lines still hold placeholders. | Filled by later steps. | Open |
| L3-4 | Low | [SEC:parse-json] 548 | `buildSnippet` splits the whole text twice per error; slow only near the 5M cap. | Accept, no behavior risk. | Open |

Notes: copy/download guards, stale-output guard, textContent-only rendering and the fixed download name look correct. No number inputs, so unit factor and rounding checks are N/A.
