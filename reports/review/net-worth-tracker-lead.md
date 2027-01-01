# net-worth-tracker — Step 3 lead review (BLIND_AUDIT), Sonnet, 2027-01-01

Read: brief, spec, build report, Zone 3 (lines 355-900), donut/add/save/export/import blocks in Zone 4. Security report not opened at this point.

Checked OK vs spec: P0 CSP exact, no storage/network, no innerHTML/eval; MSG object holds all spec messages verbatim; constants MAX_ITEMS/MAX_ABS_CENTS/APP_ID/LABEL_MAX; parseMoneyToCents/formatCents/addMonths/nextMonth/historyRows/CSV/backup import rules match spec cases 1-10 by reading; 61 [SEC:] anchors present; tag table lines (362-1551) match the page; JSDoc present.

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:constants] line 389 | CHART_COLORS holds a purple (#6d4bd8); Design B says no purple | Swap for a non-purple dark amber | Open |
| L3-2 | Low | [SEC:render-donut] line 1103 | If rounded shares sum below 100 the leftover arc is painted in the first category colour, so it looks like extra share for category 1 | Fill the leftover with the last row colour | Open |
| L3-3 | Low | [SEC:on-month-change] line 1391 | "Loaded " text is a literal outside the MSG object (rule: one MSG object) | Add MSG.loadedPrefix and use it | Open |
| L3-4 | Low | [SEC:import-file] line 1653 | No file size cap before file.text(); a huge file would block the tab | Accepted: offline tool, user picks own file; spec names no size limit | Open |
| L3-5 | Low | spec case 6 | validateSnapshot returns only "A month can hold at most 200 items." for 201 items, so item errors are not listed together | Accepted: spec lists them as separate scenarios; cap message first is safe | Open |
| L3-6 | Low | build report line 5 | Says 1,871 lines; file has 1,870 | Accepted: report wording, not a source defect | Open |

Design B (donut uses CSS conic-gradient on data only, spec build note allows it): not treated as a finding. Browser checks (contrast, 320/768/1280, file://) not run by this step: UNVERIFIED here.

No High or Medium findings.
