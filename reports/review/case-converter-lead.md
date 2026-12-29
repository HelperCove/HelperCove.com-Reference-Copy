# case-converter — Step 3 lead review (BLIND_AUDIT, Claude Sonnet, 2026-12-26)

Read: build report, Zone 3 (lines 272-588), Zone 4 render/copy/events/theme/web-only (640-750, 800-998). Not read: Zone 2 CSS and markup (Design B checked by the builder's measured run only; not re-verified here).
Tag table: 38 `[SEC:]` anchors in the page, 38 in the report; match. JSDoc present on every function I read. No eval, innerHTML, storage or network seen in the blocks read.

| ID | Sev | Where | Problem | Fix | Status |
| :-- | :-- | :-- | :-- | :-- | :-- |
| L3-1 | Med | [SEC:constants-small-words] 313, used at [SEC:compute-title-word] 457 | `SMALL_WORDS[lower]` is a plain-object lookup, so inherited keys count as small words. In Title Case, `constructor`, `toString`, `valueOf`, `hasOwnProperty`, `isPrototypeOf` and `__proto__` stay lowercase mid-line (e.g. "the Constructor of a class" gives "The constructor Of a Class"). The live tool has the same lookup shape, so this is not a port difference. | Use `Object.prototype.hasOwnProperty.call(SMALL_WORDS, lower)` | Open |
| L3-2 | Low | [SEC:messages] 287-288 | The "200,000" in `charCount` and `tooLong` is typed twice, not built from `MAX_INPUT_CHARS`. Text is correct today. | none; messages are named and frozen, and the number matches the constant | Open (accept) |

Page focus: no number inputs or unit formulas on this page. Text is read with String(), no Number() parsing needed. No eval or new Function. Download name is the constant `DOWNLOAD_NAME`. Limit is `MAX_INPUT_CHARS`, checked before convert().
Not verified here: contrast, 320/768/1280 px layout, file:// saved copy, aria labels in markup (rely on the build report's measured run).
