# subtitle-editor — Step 3 lead review (BLIND_AUDIT), Claude Sonnet 5.5, 2027-01-01

Scope: Zone 3 + Zone 4 read in full from the tag-table ranges; CSS/markup checked by Grep only (no browser run: Design B visuals, contrast, 320 px layout UNVERIFIED). The tag table matches the code: 49 `[SEC:]` anchors, all listed lines match.

Spec check (read from code): constants, messages, test cases 1-11, SEO title/description, 3 FAQs all match the spec. CSP equals P0. No innerHTML/eval/storage/network (Grep clean; only two GitHub links).

| ID | Sev | Anchor + line | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| L3-1 | Med | [SEC:history] 988, [SEC:render-cue-card] 1161-1212 | `snapshot()` saves undo but nothing updates `#undo-btn`/`#redo-btn` for time and text edits (they do not call `renderAll`). After Load, editing a time or typing in a cue leaves Undo disabled, so the edit cannot be undone. | `snapshot()` enables Undo and disables Redo itself. | Open |
| L3-2 | Low | [SEC:actions-toolbar] 1549 | `parseShiftInput` uses `parseFloat`, so `1.5abc` is accepted as 1.5 (spec focus: Number() with finite check). | Use `Number(trim)`; empty and non-numeric give MSG.shiftBad. | Open |
| L3-3 | Low | [SEC:events-export] 1455 | A cue text with a blank line (typed in the textarea) fails the round trip and shows the mismatch message, with no hint which cue. Matches the spec (export blocked). | Accept: spec behaviour. | Open |

Notes: Node check of all 11 spec cases was done by the builder (53 PASS); not re-run here. Not verified: browser, file:// saved copy, keyboard flow, themes.
