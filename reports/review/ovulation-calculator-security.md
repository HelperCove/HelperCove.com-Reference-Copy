# Step 2 SECURITY / BLIND_AUDIT — Ovulation Calculator
Date: 2026-12-26 | Model: Codex | Source unchanged | Static audit only.
| ID | Severity | Location | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Low | [SEC:export-text]+543–552; [SEC:messages]+296 | Dynamic summary labels are inline literals outside MSG, contrary to the single-message-object rule and its annotation. | Move summary labels/templates into MSG and use them in buildSummaryText. | Open |
Checks: all 19 SEC anchors match the build table; CSP at line 29 matches template P0 exactly.
Checks: Number conversion plus finite/integer/range checks; bounded regex input; UTC day factor 86400000; 14-day luteal offset; inclusive 6-day window; three table rows.
Checks: textContent/value sinks only; no eval/new Function, HTML parsing sinks, network/storage calls, or user-controlled object keys. Integer day output needs no rounding or Intl.NumberFormat; dates use UTC Intl.DateTimeFormat.
Checks: fixed text/plain download name, clipboard-only export, object URL cleanup, labels/error ARIA, input/change/click/Escape wiring and memory-only theme reviewed.
Limitations: no browser execution, clipboard/download interaction, or runtime request monitoring performed in this pass.
Verdict: FAIL 1


## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2026-12-26
- Scope: current RECEIPT-1 bookkeeping only; no round 2 fix entry exists in the fixes tail. Its receipt-only fix states source/shared files unchanged.
- Command: `python -I scripts/validate_receipt.py reports/ovulation-calculator.json`.
- Result: exit 0; `[OK] reports/ovulation-calculator.json`. RECEIPT-1 verified Fixed.
- No source or accepted security blocks reopened; Step 9 must reassess F9-1 using this evidence.
CLEAN
