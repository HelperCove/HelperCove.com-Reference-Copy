# Fixes — Citation Generator (`citation-generator`), batch-32, Step 3 FIXER (Claude Sonnet, 2026-12-31)

Edited `src/citation-generator.html` only. No shell was available, so no fix was run; each is checked by reading the code (runtime UNVERIFIED).

- S2-1 (Med): `ordinalEdition` returns the text as typed when it has more than 9 digits and uses `Number`; no more `Infinityth`. Date-field 12-character slice kept (a longer year still warns). Fixed.
- S2-2 (Med): Accepted. The code cannot tell a name from a title-case word without a word list; the page has the Keep title capitalization as typed option. Owner may add a spec rule.
- S2-3 (Low): `chicagoNameInverted` and `chicagoNameNormal` use `mlaToken`, so single-letter given/middle names get a period. Fixed.
- S2-4 (Med): the Remove contributor button refuses to delete the last Author row and shows `MSG.lastAuthor`. Role changes are still free; no ninth warning added because the spec lists 8. Fixed.
- S2-5 (Low): the 8 warning strings moved into `MSG` (`warnTitle` to `warnPublisher`), text unchanged. Fixed.
- S2-6 (Med): Accepted. The 50-row cap is a tagged `[LIMIT]` safety cap with a visible message on Add. The spec gives no number; owner to decide keep, raise or remove.
- L3-1 (Low): Accepted. Five styles follow the spec Purpose line.
- L3-2 (Low): Accepted. Exported HTML escapes user text and holds no script.
- L3-3 (Low): Accepted. Check a title ending in `?` at Step 5 QA.
- L3-4 (Low): Accepted. Function count differs by counting method; no code impact.

Build report tag table: line numbers after about line 335 moved by +9 and after about line 1000 by +6. The builder's report was not edited. No shared change needed.

Note: a throwaway test script was written to the system temp folder (`cg-lead-test.js`) and never ran; it could not be deleted because no shell was available.

## Step 6 FIXER / DEPENDENT_REVIEW round 2 (Claude Sonnet, 2026-12-31)
Edited `src/citation-generator.html` only. No shell this session; fixes checked by code reading, runtime UNVERIFIED.
- S2-1 (Med): date and accessed-date fields now use the 500-character `normText` cap (the 12-character slice is gone); `monthNumber` and `dayNumber` use `Number` with an `isFinite` check. Fixed.
- S2-4 (Med): the Role select now reverts to Author and shows `MSG.lastAuthor` when the change would leave no Author row (new change listener in `buildContribRow`); removal guard unchanged. Fixed.

## Step 6 FIXER / DEPENDENT_REVIEW round 3 (Claude Sonnet, 2026-12-31)
Edited `src/citation-generator.html` only. No shell this session; fix checked by code reading, runtime UNVERIFIED.
- S2-1 (Med): the six date inputs (`fYear`, `fMonth`, `fDay`, `fAccYear`, `fAccMonth`, `fAccDay`, lines 198-200 and 207-209) now use `maxlength="500"` instead of 12, matching the 500-character field cap. Fixed.
