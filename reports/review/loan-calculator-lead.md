# Loan Calculator — Step 3 lead review (REVIEWER / BLIND_AUDIT, Claude Sonnet)

Read: brief, spec, build report, page lines 25-27, 137-226, 262-760 (all 18 [SEC:] anchors match the tag table; Grep found no extra anchors).

## Spec match (by reading the code)
- Inputs, defaults, limits and all 13 validation messages match the spec strings exactly. Term conversion (`Math.round`), 1-month floor and 600-month cap match.
- Formulas: monthly rate, stable payment form, simulation loop order, 0.005 stop, 1200 cap, interest/time saved, total paid = principal + interest all match the spec. Zero principal returns an empty plan with no error.
- SEO title and meta description match the spec text. CSP is the P0 line (`connect-src 'none'`). Labels, aria-describedby, aria-invalid, Enter and Escape wiring present. textContent only; no storage or network.
- Worked cases T1-T12 were not re-run by me (build report states 12/12 in Node); formulas read correct.

## Findings
| ID | Sev | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| L3-1 | Med | [SEC:parse-number]+439 | `^[+-]?(\d+\.?\d*\|\.\d+)$` backtracks quadratically on a long digit string ending in a bad character; input length is unbounded (no cap in parseNumber, no maxlength). A pasted 20k-char value freezes the tab. | Add named `MAX_INPUT_CHARS` guard in [SEC:constants] and reject longer text in parseNumber; make the pattern linear (`\d+(\.\d*)?`). Same messages. | Open |
| L3-2 | Low | [SEC:render-summary]+605 | "With $X extra" note and "Time saved" use `values.extra > 0`; fine. No defect found; noted only that extra of 0 shows "No extra payment" (documented [DECISION] differs from the build report line 53 text). | Accept: build report wording only, page behaviour is sound and spec-compatible. | Open |

No High findings. Design B (tokens, shell order, theme toggle, saved-copy hiding) read as present in markup; visual contrast and 320/768/1280 px were not browser-tested by me (Step 5 QA owns that).
