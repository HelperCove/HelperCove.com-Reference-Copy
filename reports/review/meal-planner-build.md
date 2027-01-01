# Meal Planner — Step 1 build report (Freebuff)

File: `src/meal-planner.html` — 1,967 lines, 99,173 B raw / 26,014 B gzip. Version 2.0.0.
Zones: Zone 1 receipt Y · Zone 2 CSS+markup Y · Zone 3 pure engine Y · Zone 4 controller Y.
Functions: 55 (JSDoc header on each). `[SEC:]` anchors: 34. No libraries. P0 CSP meta line copied from the template.

## Risk and review tags

| Line | Tag | Note |
| :-: | :--- | :--- |
| 377 | [DECISION] | Defaults the spec leaves open: servings 4, section "other" |
| 487 | [SECURITY] | Ingredient parser on user text |
| 505 | [DECISION] | Zero amount/denominator or no name falls back to a plain name |
| 506 | [ASSUME] | `#meat` maps to "Meat & fish"; unknown tags stay in the name |
| 653 | [ASSUME] | Multipliers rounded to 2 decimals after clamping |
| 680 | [LIMIT] | 60 ingredient lines per recipe |
| 742 | [DECISION] | Empty unit in a mismatch note is written "no unit" |
| 743 | [ASSUME] | Extra items never merge with plan items |
| 823 | [DECISION] | CSV Quantity = amount + unit; Checked = yes/no; Note = mismatch text |
| 875 | [DECISION] | Backup holds the viewed week's plan/extras/checked only |
| 897 | [SECURITY] | Backup import on untrusted JSON text |

Other named limits: title 120, servings 1–100, tags 200, notes 1000, steps 5000, 500 recipes, 6 meal slots (slot names 30), multiplier 0.25–20, 200 extra items (name 200), import file 5 MB.

## Built vs the spec

- Three tabs: Recipes / Week plan / Grocery list; state starts empty (no starter data); memory-only note shown; no storage and no network code.
- Recipe form: title, servings, default section, tags, notes, ingredients (one per line, live parsed preview, 60 max), steps; Save/Update, Cancel edit; cards with Edit / Duplicate (` (copy)`) / Delete (removes plan slots, reports the count); search over title, tags and ingredient names.
- Week plan: Previous / Next / This week, week label (`Dec 14 – Dec 20, 2026`), Monday/Sunday toggle, default slots Breakfast/Lunch/Dinner + Add slot (max 6, custom slots removable), Repeat last week, Clear week, Copy plan text, Print plan + list, Export backup JSON, Import JSON; 7-day grid of recipe select + multiplier (0.25–20).
- Grocery list: auto-built, grouped Produce → Other (empty sections hidden), sorted by name then unit, same name+unit merged to 4 decimals and shown to 2, mismatch note per line, checkboxes, Clear checked, extra item (name + section, max 200 per week), Print list, Copy list text, Export TXT, Export CSV.
- Exports: TXT and CSV formats, backup JSON shape and file names per spec; print-only root with `window.print()`, no brand/URL/logo in print, disclaimer once at the end.
- Spec test cases 1–11 run in Node on the extracted Zone 3 code: 124/124 checks passed (parser, `formatAmount`, `ingredientText`, week dates, `normalizeRecipe` errors, grocery merge/mismatch, TXT/CSV/plan text, backup round trip and sanitize, foreign-file rejection).

## Self-check

- `node --check` on the full inline script: OK.
- Forbidden-sink scan (`innerHTML`, `outerHTML`, `document.write`, storage APIs, `fetch`, `XMLHttpRequest`, `sendBeacon`, `WebSocket`, `eval`, `new Function`): no matches.
- Static check: 56 ids, 0 duplicates; every `label[for]`, `aria-labelledby` target exists; headings h1 → h2 → h3; every button has a name.
- Big 5 inputs: tried empty, blank lines, 61 lines, zero/zero-denominator amounts, long titles, bad JSON, foreign backup, arrays and huge multipliers in Node. Browser flows (tabs, print, downloads, clipboard, file picker) are UNVERIFIED (no browser run).

## Notes for review

- [DECISION] files (see table): defaults, plain-name fallback, "no unit" note, CSV columns, backup week scope.
- [ASSUME] items: `#meat` → "Meat & fish"; unknown tags stay; multiplier rounding; extras never merge.
- No `[TODO-REVIEW]` left open. `[IMPROVE]` ideas (not built): drag-and-drop recipe reorder, per-week backup of all weeks.
