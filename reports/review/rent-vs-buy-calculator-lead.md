# Lead review: rent-vs-buy-calculator (batch-06, Step 3 REVIEWER / BLIND_AUDIT, Claude Sonnet)
Read: brief, build report, Zone 3 and Zone 4 in full (lines 415-1771). Not run: browser, gate. Design B markup/CSS (lines 1-414) not reviewed line by line, so Design B stays UNVERIFIED here.
Tag table check: 23 `[SEC:]` anchors in the file (Grep) = 23 in the table; [LIMIT]/[DECISION]/[ASSUME]/[SECURITY] lines match the code. No mismatch.
Sinks: no innerHTML/outerHTML/document.write/eval/new Function, no storage, no network. Text goes through textContent. OK.

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:compute] 755-760 | Mortgage rate is accepted down to any positive decimal (min 0, parseNumber takes "0.0000000000001"). Then `(1+r)^n - 1` rounds to 0, so `monthlyPI` = Infinity, the loan is paid off in month 1 and the results are wrong. | Replace `factor - 1` form with `r / (1 - (1+r)^-n)` computed as `-Math.expm1(-n * Math.log1p(r))`; exact for tiny r, same value for normal r. | Open |
| L3-2 | Low | [SEC:copy] 1528, [SEC:render-table] 1424 | "Copy results" and "Year " are literals in JS, not in MSG (brief: one MSG object). | Move into MSG. | Open |
| L3-3 | Low | [SEC:format] 594, 608 | JSDoc says bad input returns "-" but code returns an em dash. | Fix JSDoc wording. | Open |

Rubric: rows 1-7 not fully run. CSP/0-net and sinks PASS by reading; math matches the build report claims; Design B, theme, 320/768/1280 and file:// are UNVERIFIED (no browser).
