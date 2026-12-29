# dice-roller — Step 3 lead review (BLIND_AUDIT)
Read: [SEC:constants] to [SEC:render-spec], [SEC:read-config] to [SEC:events-keys] (lines 254-460, 593-800). Tag table lists all 29 anchors (Grep count 29). Not read: render/DOM, theme, CSS, shell blocks, so Design B rows 1-7 for those are UNVERIFIED by me.
Checked: no eval/new Function/innerHTML in the read blocks; no storage or network; crypto.getRandomValues with rejection sampling is correct (limit = floor(2^32/n)*n); counts and sides clamp through normalizeCount/normalizeSides (parseInt plus isFinite, no free-form number input); one MSG object; limits named; Space shortcut skips controls; stale-timer guard via state.seq works.

| ID | Sev | Anchor + line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:render-spec] 434 | EDGE note says "unknown sides draw d20", but normalizeSides maps unknown sides to d6 (pips), so the note is false | Reword note to "unknown sides draw d6" | Open |
| L3-2 | Low | [SEC:compute-message] 399 | Note says "Rolled 0 d6: ." for an empty list; code gives "Rolled 0 d6: ." only when sides is 6, wording is fine but says "only if called directly", accurate; no change | none | Accepted |

No High or Medium findings in the blocks read.
