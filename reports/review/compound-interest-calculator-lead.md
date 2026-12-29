# Lead review: compound-interest-calculator (batch-04, Step 3 REVIEWER / BLIND_AUDIT)
Claude Sonnet, 2026-12-26. Read: brief, build report, full page, ledger. Security report not yet opened when this was written. Nothing executed (read-only review).

Findings (ID | Sev | [SEC:]+line | problem | fix | status)
- L3-1 | Med | [SEC:compute]+379 | `Math.round(years*12)` silently turns fractional years into whole months. 0.01 years gives 0 months, so FV equals principal while the summary says "0.01 years". | Run whole months, then one partial period for the fractional rest (interest only, no contribution); label the row with its months. | Open
- L3-2 | Low | build report tag table | Table lists 6 tags and no `[SEC:]` anchors; claims 17 anchors but the page has 16. Notes not true. | Cannot edit build report (not named). Record as Accepted; page anchors are correct. | Open
- L3-3 | Low | [SEC:events-buttons]+594 | Escape anywhere (including inside a number field) wipes all inputs without confirmation. | Kept: documented, mirrors the stated shortcut; Reset is non-destructive (defaults only). Accept. | Open
- L3-4 | Low | [SEC:render-queue]+550 | First load shows "Enter the annual interest rate." under blank rate (same as live). | Accept: matches live behaviour, rate has no sane default. | Open
- L3-5 | Low | [SEC:format]+362 | Rate in summary/copy text rounds to 2 decimals (5.123 shows 5.12) while the calc uses the full value. | Accept: display only, matches live. | Open

Checks passed (read-only): P0 CSP meta present, no network/storage/eval/innerHTML, textContent only, parse via strict pattern then Number(), limits in LIMITS and text in MSG, JSDoc on every function, hue-money body class, shell order (band, workspace, keep, prose, footer with ledger link and 2 closed details), theme toggle in memory, [data-web-only] hidden on file:, table scrolls inside .tablewrap, contrast pairs from tokens look >= 4.5:1 in both themes. UNVERIFIED (not run): 320/768/1280 px layout, real contrast measurement, numeric parity (16,470.09 / 5.12%).
