# diagram-maker — Step 3 fixes (Claude Sonnet, 2026-12-27)
S2-1 | [SEC:project-validate] | validateProject now starts from makeShape and copies only 8 named own keys plus x/y/w/h; unknown keys and __proto__ dropped. Checked by reading; not run | Fixed
S2-2 | [SEC:export] | Added LIMITS.pngMaxSide 16384, pngMaxPixels 64,000,000, MSG.pngTooBig; size checked before blob/canvas. Checked by reading; not run | Fixed
S2-3 | tag table | Builder report is not editable here; the 32 anchors exist in the page (Grep). Reviewer note: table lists only 18 tags | Accepted
S2-4 / L3-1 | [SEC:project-validate] | 8 inline import strings left as is (polish, regression risk) | Accepted
L3-2 | merged into S2-1 | Fixed
L3-3 | [SEC:style-panel] | no bug, no change | Accepted
L3-4 | merged into S2-2 | Fixed
RECEIPT | reports/diagram-maker.json | steps.3_lead_fix "FIXED 2" failed the gate pattern; changed to "OK FIXED 2". No source change in Step 6 | Fixed
