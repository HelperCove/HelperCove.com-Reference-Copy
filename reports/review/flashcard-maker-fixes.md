# flashcard-maker — Step 3 fixes (Claude Sonnet), 2026-12-27
Verification: by code reading only. Bash was disabled in this session, so no `node --check` and no browser run. Step 4/5 must re-run them.

- S2-1 (Med, same cause as L3-1): `csvField` now prefixes `'` to cells that start with = + - @ (after optional space/tab/CR/LF); plain numbers like -5 are left alone. [DECISION] comment above `toCsv` updated. Fixed.
- S2-2 (Med): `parseDecksJson` returns `MSG.jsonCardInvalid` when front/back/hint/tag is an object; deck name only used when it is a string. No more TypeError outside the JSON.parse catch. Fixed.
- S2-3 (Low): `canMultipleChoice` and `buildChoices` use `Object.create(null)` for the seen maps, so `__proto__` and `constructor` answers count normally. Fixed.
- L3-2 (Low): hint/tag over limit are cut silently by `normalizeDeck`; no data risk. Accepted.

Note: the CSV change differs from live parity on purpose; the builder's parity script may flag `csvField` for cells starting with = + - @.
