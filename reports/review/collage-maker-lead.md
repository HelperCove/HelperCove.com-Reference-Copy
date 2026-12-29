# collage-maker — Step 3 lead findings (blind, Claude Sonnet, 2026-12-26)

Read: build report tag table; Zone 3 (lines 263-571); grep for innerHTML/outerHTML/document.write/eval/new Function/storage/fetch/XHR (0 hits); grep of `.value` reads (lines 628-657, 751-752, 1177-1270).
Not run: browser checks of Design B (contrast, 320/768/1280, theme, saved copy). Build report says 62/62 passed; I did not re-run them.
Tag table: lists 8 tags; page has 28 `[SEC:]` anchors. The table lists tags, not anchors, so it is not a full anchor list. Zone 3 anchors match their code and JSDoc.

| ID | Sev | Anchor + line | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| L3-1 | Low | [SEC:layout] 380 | `LAYOUTS[opts.layout]` also matches inherited keys such as "constructor"; the value would fall into the grid branch. The page only passes radio values, so it cannot happen in use. | Use `Object.prototype.hasOwnProperty.call(LAYOUTS, opts.layout)` | Open |
| L3-2 | Low | [SEC:name] 529 | The [SECURITY] note says the name is cut to `[a-z0-9-_ ]` style text. The code only replaces path, Windows-forbidden and control characters. The note overstates. | Reword the comment to match the code | Open |

Number inputs: `clampNumber` uses Number() + isFinite, blank gives the fallback, then clamp and round. Correct. `normalizeColor` allows only hex. No eval or new Function. All wording is in the `MSG` object and limits are in `LIMITS`.
No High or Medium findings from Zone 3. Zone 4 (DOM) was only grepped, not read in full.
