# cooking-converter — Step 3 lead review (Claude Sonnet, blind)

Read: spec, build tag table, Zone 3 + Zone 4 source (321-1163), markup grep (SEO, FAQ, keep, status regions). Security report not opened when this was written.

- Tag table: 17 `[SEC:]` anchors match the grep (321..1148). `[DECISION]` at 353 is dangling (see L3-3).
- Spec match: factors, formulas, rounding, MSG texts, SEO title/description, 3 FAQs, defaults, reset, test cases 1-11 read as correct by inspection. CSP is exact P0; no innerHTML/eval/storage/network found.
- Not run: Design B at 768/1280 px, dark-theme contrast, file:// render. Left UNVERIFIED for QA (Step 5).

| ID | Sev | Where | Problem | Fix |
| :-- | :-: | :-- | :-- | :-- |
| L3-1 | Med | [SEC:constants] 345, [SEC:parse-density] 496, markup 186 | Density box capped at 40 characters (`maxlength="40"` and `parseDensity` reject). The spec names only the 80-character amount limit and no density limit. A valid long number gets the "valid number" message. | Use the spec's 80-character limit for the density box; drop `MAX_DENSITY_CHARS`. |
| L3-2 | Low | [SEC:tables] 615-633 | One non-selected table row that underflows to 0 (for example 1e-320 mL, US gal row) turns the whole result into the "too small" error although the main result is valid. | Accept: denormal-range input only; message stays truthful. |
| L3-3 | Low | 353 | `[DECISION]` comment about mismatch messages sits above `[SEC:unit-tables]`, not beside `MSG`, so the tag table line points at the wrong place. | Move the comment next to the `needTwo*` messages. |
| L3-4 | Low | [SEC:parse-amount] 454 | Mixed-number separator `[ -]+` accepts `1 - 1/2` and `1--1/2`; spec allows one space or one hyphen. | Use `( |-)` single separator. |
