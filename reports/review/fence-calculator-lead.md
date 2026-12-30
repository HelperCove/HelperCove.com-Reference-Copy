# fence-calculator — Step 3 lead findings (blind, Claude Sonnet, 2026-12-29)

Read: brief, spec, build report, Zone 3 (lines 259-537), controller lines 598-722, SEO/hue greps. Browser, contrast and theme were NOT run (UNVERIFIED).

Checked OK: 22 `[SEC:]` anchors found by Grep, and the tag table lines 263/264/265/330/455/602/669 match the code. Formulas, defaults, ranges, messages, title, meta description and the 3 FAQs match the spec. Unit-switch and reset behaviour match the spec. Output is through textContent only.

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:parse-input] line 346 / MAX_DIGITS line 263 | A 12-digit cap is not in the spec; it adds a "too large" message the spec does not name. Ranges already bound every field, so it is an invented limit. | Remove the digit cap and `tooLong`; the range message covers it. | Open |
| L3-2 | Low | [SEC:rounding] line 397 | `round2` adds EPS 1e-9 before rounding, which can push a true value just under a half cent up. Spec says half-up to 2 dp. Impact is tiny. | Accept (no input reaches this case with 2 dp prices). | Open |
| L3-3 | Low | body class line 130 | `hue-home` instead of the prompt's `hue-text`; the hub is home-and-project so `hue-home` is right. | Accept. | Open |

Result: no High findings. Design B contrast, sideways scroll and saved-copy checks are UNVERIFIED (no browser run).
