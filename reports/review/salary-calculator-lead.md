# Lead review — salary-calculator (batch-08, Step 3 REVIEWER / BLIND_AUDIT), Claude Sonnet, 2026-12-26
Read: build report; [SEC:] grep (28 anchors, all in tag table scope); blocks constants..compute-model (350-917), copy/download/reset/events (1310-1421). Not read: CSS/markup, render, theme, export-text (1018-1090), 917-1017.
Tag table: lines match code (354, 357, 523, 547, 570, 872, 873, 1100, 1311, 1340 checked). No eval/new Function/innerHTML/storage/fetch hits (Grep).

| ID | Sev | Where | Problem | Fix | Status |
| :- | :- | :- | :- | :- | :- |
| L3-1 | Low | [SEC:parse-money] 535, [SEC:parse-rate] 559 | Inner whitespace is stripped, so "1 2" reads as 12. Harmless; length capped at 24; never NaN. | None | Accepted |
| L3-2 | Low | [SEC:events-input] 1420 | Escape resets the form even while typing in a field. Matches the live tool; brief says keep shortcuts. | None | Accepted |

Checks: parsers use fixed ASCII regexes (`\d` without u flag), caps, and null on bad input; BigInt mulDiv sign-safe, d > 0 at all callers; annual max ~8.7e12 cents, safe integer; unpaid weeks parsed by regex then parseFloat; download name fixed constant; Blob URL revoked; messages in one MSG object.
Design B (contrast, overflow at 320/768/1280, theme, file:// copy): UNVERIFIED by me (no browser run); builder reported 74/74 headless checks.
No High or Medium findings from my read.
