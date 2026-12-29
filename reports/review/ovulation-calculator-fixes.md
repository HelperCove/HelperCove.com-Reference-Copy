# Fixes — ovulation-calculator (Step 3 FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2026-12-26)
No High or Medium findings, so source is unchanged. Tag table matches all 19 [SEC:] anchors; no shared-file change needed.
- L3-1 (Low): Accepted. "28.0" parses to a whole number and is safe; the floor check keeps the 21..45 whole-day rule. Wording nit only.
- L3-2 (Low): Accepted. CSSOM style on the temporary textarea is allowed under P0; Step 5 QA can confirm on the saved copy.
- RECEIPT-1 (Step 6, round 1): Fixed. `reports/ovulation-calculator.json` steps.3_lead_fix "FIXED 0" failed the gate pattern; now "OK FIXED 0". Source and shared files unchanged; gate re-run needed.
- S2-1 (Low): Accepted. The summary labels are fixed export-file text built in one function (buildSummaryText), not dynamic UI messages. Moving them into MSG adds churn without changing output; ids, hooks and messages stay as built.
