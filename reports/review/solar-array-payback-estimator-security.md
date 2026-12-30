# Step 2 SECURITY / BLIND_AUDIT — Codex — 2026-12-30

| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:parse-input]+409 | Unbounded decimal regex has overlapping digit repetitions; malformed digit strings take quadratic time (10k/20k/40k digits + x: 122/383/1166 ms in Node). Native number-input sanitization reduces UI exposure, but parseNum itself has no size guard. | Use a linear decimal pattern with disjoint integer/fraction alternatives; preserve Number() and finite checks. | Open |
| S2-2 | Low | [SEC:compute]+586 | PANEL_EPS also suppresses roof warnings for positive excess up to 1e-9, although the spec requires a warning whenever footprint exceeds roof area. Roof 359.9999999995 with defaults produces no warning. | Compare roof excess strictly against zero; retain PANEL_EPS only for panel ceiling. | Open |

Checks: P0 CSP at line 25; no network/storage or executable HTML sinks found; fixed download filename and text-only clipboard summary; fixed-key objects do not merge user properties. Labels, inline errors, Enter/Escape/reset wiring inspected.
Verification: extracted pure engine executed in memory; default formatted results and 3% escalation (10.69) match spec. DOM/browser behavior and live zero-network behavior were not independently executed.
Scope: build report zone ranges and all 24 SEC anchors inspected; its risk-tag table does not enumerate the SEC anchors, which are supplied in ledger Entry #1.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-30

| Finding | Block | Recheck evidence | Status |
|---|---|---|---|
| S2-1 | [SEC:parse-input]+409 | Extracted parser: valid decimals/exponents and invalid/non-finite cases pass; 10k/20k/40k/1M malformed digits take 0.039/0.068/0.145/2.792 ms. | Fixed |
| S2-2 | [SEC:compute]+586 | Extracted compute function detects roof 359.9999999995 excess; exact 360 and spare 400 return null. Panel-ceiling epsilon retained. | Fixed |
| L3-1 | [SEC:events-form]+816 | Extracted controller with mocks sets roof error text and err status, clears result and shows errors. | Fixed |

Scope: only changed security-related blocks rechecked; Node tests via stdin, no files created. Browser behavior and broad audit checks not rerun. No receipt-only fix was listed.
CLEAN
