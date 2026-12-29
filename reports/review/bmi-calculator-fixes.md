# bmi-calculator fixes (Step 3 FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2026-12-26)
Only src/bmi-calculator.html was edited. Verified by re-reading the edited blocks; no shell, so no syntax run (UNVERIFIED).

- L3-1 (Med): Fixed. parseNum strips commas only when GROUPED_RE matches (strict thousands grouping); "1,75" and "9,5" now give NaN and an error message. Checked by tracing "1,102.5" (ok), "1,75" (NaN), "70" (ok).
- L3-2 / S2-1 (Low): Fixed. Added `MAX_INPUT_LEN = 40` (and `GROUPED_RE`) in [SEC:constants]; parseNum uses it.
- L3-3 (Low): Fixed. JSDoc added for `$`, `flag`, `legacy`, `say`, `reset`.
- L3-4 / S2-2 (Low): Fixed here, build report left as written. Current [SEC:] anchors (after edits): constants 239, messages 269, parse-number 293, parse-validate 319, compute 372, format 396, state 434, render 445, units-ui 496, copy 511, events-main 544, theme 588, web-only 637. Named functions: 15 (parseNum, isBlank, validateInputs, computeBmi, fmt, diffText, summaryText, render, applyUnits, copyText, wireEvents, applyTheme, initTheme, followSystem, hideWebOnlyOnFile). [LIMIT] 240, [DECISION] 258, [SECURITY] 303, 457, 523 approx (shifted by edits).
- L3-5 (Low): Accepted. Category uses the unrounded BMI, same as the live tool ([DECISION]); a BMI of 24.90 to 24.99 can read Healthy while the range line says above. Changing it would alter live behaviour.
- L3-6 (Low): Accepted. Two inline `margin:0` styles are harmless under the P0 CSP (style-src 'unsafe-inline').
- L3-7 (Low): Accepted. A live region on the results would announce on every keystroke; QA (Step 5) to judge.

Shared-file needs: none.
