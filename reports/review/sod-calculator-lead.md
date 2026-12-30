# Lead review — sod-calculator (batch-28, Step 3, BLIND_AUDIT)

- Read: brief, spec, build report, page lines 296-825 (Zone 3 logic, events), SEO/CSP/FAQ grep.
- Tag table: all 18 [SEC:] anchors in the page match the build report count; [LIMIT]/[DECISION]/[ASSUME] lines match (306-311, 313, 421). [SECURITY] lines 340/358 match; 550 anchor present.
- Spec match: constants, formulas, EPS ceil, limits, messages, 10 test cases traced by hand (case 2: 1575/10=157.5 -> 158; case 8: 30 exact; case 9: 157.5 m² x 10.7639 = 1,695.32 ft²; case 10: 314.16, 32). SEO title/description equal spec. 3 FAQs present, closed.
- Security: CSP is P0 (connect-src 'none'); no innerHTML/outerHTML/eval/new Function/storage/fetch hits.

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:events-reset] 823 | Escape resets from anywhere on the page, including while a FAQ or text selection is in use | Keep: spec/JSDoc state Escape resets; low risk | Accepted |
| L3-2 | Low | [SEC:compute] 382-386 | Field errors use ids ("length") as {name}, so text reads "Enter the length." fine; diameter/width same | None needed | Accepted |

No High or Medium findings. Design B visual checks (contrast, 320/768/1280 scroll) were not re-run here; the build report records a 320 px pass and Step 5 QA owns the rest.
