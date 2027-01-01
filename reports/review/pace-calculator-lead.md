# pace-calculator — Step 3 lead review (BLIND_AUDIT, Sonnet)

Scope: spec, build report tag table, all 21 `[SEC:]` anchors (tag table lists all 21: OK), Zone 3 + Zone 4, SEO/CSP/FAQ lines. Security report not read when these were written.

Checked OK: CSP is P0 (`connect-src 'none'`); title, description and 3 FAQs match the spec; formulas, rounding (half up), 60-minute pace switch, splits (cumulative = round(k x pace), partial row exact total), messages and limits match the spec; textContent only; no storage or network; Escape guard; theme in memory; web-only hidden on file://. Spec cases 1-10 agree by reading the code.

| ID | Sev | Where | Problem | Fix | Status |
| :-- | :-: | :-- | :-- | :-- | :-: |
| L3-1 | Med | [SEC:parse-time] parseDistance line 483-490 | Distance regex has two overlapping digit runs and no length cap: a very long digit string is slow to test and accepted. A tiny value such as `0.0000001` is accepted (> 0) and gives an absurd pace (e.g. 1500 s / 1e-7 km = 250000000:00 /km); Time mode shows 0:00:00. | Cap field text length (named constant), unambiguous regex, and require a finite, sensible result (named MSG) | Open |
| L3-2 | Low | [SEC:compute] line 504-536 | No finite-result guard: non-finite values would print `Infinity:NaN:NaN`. | Check results in validateInputs/render and show a named message | Open |
| L3-3 | Low | spec header | Spec says hub `/file-and-text/`; brief says `/home-and-project/`. Page uses `home-health-tools.html`. Not a source defect. | Accept | Open |

Outcome: L3-1 Fixed (= S2-1), L3-2 Fixed (= S2-2), L3-3 Accepted. See pace-calculator-fixes.md.

Rubric (read-only view): CSP P0 PASS by reading; Security 2 Med open; A11y/theme and 320/768/1280 layout UNVERIFIED here (not run); Redesign markup order not judged beyond reading.
