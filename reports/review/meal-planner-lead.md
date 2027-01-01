# Meal Planner — Step 3 lead review (BLIND_AUDIT, written before the security report)

Read: brief, spec, build report, all [SEC:] blocks of `src/meal-planner.html` (34 anchors; the tag table lists the Zone 3 risk lines, every anchor exists in the page).
Ran in Node on the extracted Zone 3 code: spec cases 1-6 and 9 (parser, week dates) match the spec.
Head check: P0 CSP exact (`connect-src 'none'`), SEO title and description match the spec, 3 FAQs match, [data-web-only] hidden on file://, theme toggle present, no storage or network calls.
Not run (no browser): Design B visuals, 320/768/1280 layout, print, downloads.

| ID | Sev | Anchor + line | Problem | Fix | Status |
| :-- | :-: | :-- | :-- | :-- | :-: |
| L3-1 | Med | [SEC:backup-import] 910-970, [SEC:build-grocery] 709-735, [SEC:plan-text] 845 | Lookup maps are plain `{}`. Inherited keys (`toString`, `constructor`, `__proto__`) count as present. A backup plan cell with recipeId `toString` survives import (spec: drop slots for missing recipes) and the plan text prints `undefined (×1)`. An ingredient line named `constructor` makes `unitsBy[nl].indexOf` throw, so the grocery list fails to build. | Use `Object.create(null)` for byId, seenIds, seen, seenExtra, unitsBy, merged. | Open |
| L3-2 | Low | [SEC:backup-ui] 1751 | Imported `weekStart` is not aligned to the current start day, so a Sunday-keyed backup shows under "Monday" until toggled. Spec is silent. | None (spec silent). | Open |

Merged from the security report after this list: S2-1 (tag table scope, Accepted), S2-2 (same as L3-1 plus inherited section keys), S2-3 (import throws on object fields), S2-4 (overflow to Infinity or 0). All confirmed by Node runs; see `meal-planner-fixes.md`.

Tag table: correct for the Zone 3 lines listed; it does not list Zone 4 anchors, which is acceptable (tags are risk notes, not an anchor index).
