# Fixes — savings-goal-calculator (batch-37, Step 3 FIXER / DEPENDENT_REVIEW)

Model: Claude Sonnet 5.5 | Date: 2027-01-01 | Source edits: none (no High/Med findings).

| ID | Result |
| --- | --- |
| S2-1 | Accepted: report defect, not a source defect. Build report tag table lists risk tags only. Complete anchor map below. Build report left unedited per brief. |
| L3-1 | Accepted: spec-correct message for negative goal; no change. |
| L3-2 | Accepted: float noise above 2^53 cents already declared [ASSUME] at line 551; spec range allows it. |

No numeric examples in the findings, so no Node re-run was needed. Step 2 and the build report already ran spec cases 1-10 on the unchanged source.

## Complete [SEC:] anchor map (39 anchors, page lines)

Zone 3 logic: constants 289 · messages 302 · parse-money 349 · parse-rate 375 · parse-years 400 · validate 417 · compute-future-target 480 · compute-real-return 494 · compute-monthly-rate 507 · compute-annuity 519 · compute 533 · format-money 585 · format-percent 604 · format-multiplier 620.
Zone 4 DOM: state 635 · elements 641 · form-read 653 · status 669 · invalid-field 684 · summary-rows 700 · render-summary 724 · render-table 757 · render-clear 783 · update 801 · events-calc 833 · events-input 848 · reset 859 · events-reset 874 · events-escape 886 · print-section 902 · print-fill 931 · events-print 1004 · copy-build 1018 · copy-fallback 1047 · copy-text 1076 · events-copy 1091 · init 1107 · theme 1128 · web-only 1177.

Shared changes needed: none.
