# bingo-card-maker — Step 3 lead review (BLIND_AUDIT, Claude Sonnet 5.5, 2027-01-01)

Read: brief, spec, build report, page blocks constants, messages, parse-words, entries, validate, random, layout, serialize, files, load/download in controller. Did not open the security report before writing this.

Anchors: Grep found 15 `[SEC:]` anchors (constants 298, messages 331, parse-words 377, entries 404, validate 442, random 483, text-width 623, layout 749, serialize 801, files 887, pdf-builder 930, state 1135, theme 1519, web-only 1554, events 1567). They match the build report tag table.

Spec match (read by eye, code level): MAX_ENTRIES 75, MAX_CARDS 100, ENTRY_LEN 60, neededFor 8/15/24/25, validateSettings messages, randInt rejection sampling on crypto, free center index floor((g-1)/2) (5x5 12, 4x4 5, 3x3 4), card boxes 500/300/256, pages ceil(n/per)+1, file names `helpercove-bingo-YYYYMMDD.pdf/.json`, CSP P0 in meta. No deviation found.

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:serialize] validCardShape L822-836 | Loaded JSON cells only need to be non-empty strings. A 2 MB file can carry a cell of about 2 million characters, or cells that are not in the entry list, and they go straight to layout, DOM preview and PDF (freeze or huge page). The call list is checked against entries but the cards are not. | Require every cell to be FREE (only when free center on, at centre) or a member of the entry list, which also caps length at 60. | Open |
| L3-2 | Low | [SEC:validate] L456-462 | Number(true) and Number("5") pass for grid/cardCount from JSON, so `"cardCount": true` is read as 1 card. Harmless, file replaced by valid settings. | Accept, no change. | Open |

Not run here: browser checks (Design B, contrast, 320 px, file://). Build report and Step 2 cover them; Step 5 QA owns visual checks.
