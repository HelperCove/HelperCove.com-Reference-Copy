# Loan Calculator — fixes (Step 3 FIXER / DEPENDENT_REVIEW, Claude Sonnet)

- L3-1 / S2-1 (Med, [SEC:parse-number]): added `MAX_INPUT_CHARS = 40` in [SEC:constants]; `parseNumber` rejects longer text before any pattern runs; decimal pattern changed to `^[+-]?(\d+(\.\d*)?|\.\d+)$` (no overlapping quantifiers, same accepted syntax: `5`, `5.`, `.5`, `+5`). JSDoc EDGE line updated. Known by reading the pattern; not executed (no shell in this session). Fixed.
- L3-2 (Low): wording difference only in the build report; page behaviour is correct. Accepted (build report is not edited by this step).
- Tag table note: `[SEC:]` anchors after line 274 moved by +1 line (new constant); tag table lines are now off by one from [SEC:messages] onward. Anchors themselves are unchanged.
- Shared-file changes needed: none.
