# random-picker — Step 3 lead review (BLIND_AUDIT), batch-13, 2026-12-26

Scope read: build report, constants/MSG (L323-446), randomInt/shuffle/parse (L448-516), drawWinners/dealTeams/parseRange/randomNumbers/dice/coin (L571-705), onRollNumber/onRollDice (L1339-1381). Design B / DOM blocks not re-read; build report self-check (86/86) taken as given, not verified by me.
Tag table lists all 50 [SEC:] anchors (Grep matches the table list).

| ID | Sev | Anchor+line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:parse-range] L632 | `Number("")` is 0, so a blank Min or Max passes as 0 and a draw runs. JSDoc says blank returns an error. | Reject blank/whitespace Min and Max before Number() (MSG.numWhole). | Open |
| L3-2 | Low | [SEC:parse-range] L635 | Blank "How many" gives the "1 or more" message (fine); no change needed. | none | Accepted |
| L3-3 | Low | [SEC:random-numbers] L661 | Pool array of up to 100,000 numbers per unique draw; bounded and declared [PERF]. | none | Accepted |

Checked OK: randomInt rejection sampling is unbiased and capped at 2^32; Fisher-Yates uses randomInt; dealTeams uses Number + isFinite/isInteger; dice sides/count validated; limits and messages are in constants/MSG; no eval/new Function in the blocks read.
Not checked: Design B visuals, contrast, file:// saved copy, 10,000-item render time (build open note [PERF]).
