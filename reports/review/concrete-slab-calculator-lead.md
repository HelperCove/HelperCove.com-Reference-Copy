# Lead review: concrete-slab-calculator (batch-06, Step 3 REVIEWER / BLIND_AUDIT), Claude Sonnet, 2026-12-26
Read: brief, build report, ledger, Zone 3 and Zone 4 script (lines 300-1365), shell grep (CSP, body, .keep, web-only). Browser not run, so browser-dependent rubric columns stay UNVERIFIED.

Tag table check: 32 `[SEC:` anchors in the page (Grep) match the 32 listed in the build report. Tag line numbers match the code ([LIMIT] 329/330, [ASSUME] 344-346, [DECISION] 347/827, [SECURITY] 430/522/847/859/877/931/1072).

Checks passed (by code read):
- CSP is the exact P0 line (line 25), connect-src 'none'. No fetch, XHR, storage, eval, new Function, innerHTML, outerHTML or document.write.
- Inputs go through parseDecimal (strict regex, 24-char cap, isFinite). Count needs a whole number. Waste, bag size and prices are validated. computeConcrete guards with allFinite.
- Formulas are right: slab L x W x t/12, round pi x (d/24)^2 x depth x count, rect L x W x depth x count, 27 cu ft per cu yd, 5% buffer in 0.25 cu yd steps.
- Every function has JSDoc. Messages are in one MSG object. Copy fallback uses textarea .value only. Escape resets. The theme button works in memory only. [data-web-only] is hidden on file://.
- Shell: body has `tool hue-home`, and .keep holds Download and Inspect Annotated Source.

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:validate-form] 600-601, 614-615 | The 0.01 ft minimum for length and width is repeated as a bare literal four times and is not in LIMITS. | Add `dimMinFt: 0.01` to LIMITS and use it in the four calls. | Open |
| L3-2 | Low | [SEC:theme] 1309-1310, 1345 | applyTheme and the theme click wiring use getElementById with no null guard. | Accept. The shell always has #themeBtn and #themeLabel, and a null would only throw in a broken shell. | Open |

No High or Medium findings. Verdict: FAIL 2 (both Low).
