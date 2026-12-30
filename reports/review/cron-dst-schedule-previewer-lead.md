# cron-dst-schedule-previewer — Step 3 lead review (REVIEWER / BLIND_AUDIT, Claude Sonnet, 2026-12-30)

Read: brief, build report, spec, page blocks parse-value to dst-notes (422–800), controller render/update (1033–1132), SEO/CSP/safety greps. Security report not read before this file was written.

Tag table check: Grep finds 17 `[SEC:` anchors; table tags (446, 1033, 1144, 337-344, 695, 699, 692, 875, 973) match the code. JSDoc present on the functions read.

| ID | Sev | Anchor + line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:compute-runs] 695 | Spec test row 1 is self-contradictory: a 01:00 → 02:00 jump skips 01:00–01:59, so 02:30 BST exists. Page follows the jump fact, correctly. | No page change; spec row 1 wording needs correcting (shared/spec note in fixes file). | Open |
| L3-2 | Low | [SEC:parse-field] 493 | `restricted` is `raw !== "*"`, so `*/2` in day-of-month or weekday counts as restricted. Vixie treats any field starting with `*` as unrestricted (affects only the OR rule). | None this step; rare, spec only says "neither is `*`". | Open |

Checked, no finding:
- Spec match: 9-zone list, macros, field ranges, 7 validation messages, Vixie OR rule, h23 formatter, 400-day cap, runs 1–50, SEO title and description, 3 FAQs, scope note text.
- Safety: P0 CSP exact (connect-src 'none'); no innerHTML, outerHTML, document.write, eval, new Function, storage or fetch in the page; output uses textContent.
- Test rows 2 and 3 logic (offset and repeat notes) read as correct; `zonedToUtc` handles gap and repeat.
- Design B, 320/768/1280 px and file:// were not re-run this step (UNVERIFIED here; build report claims Playwright pass).

No High or Medium findings.
