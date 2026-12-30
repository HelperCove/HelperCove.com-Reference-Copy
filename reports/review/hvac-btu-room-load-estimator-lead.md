# hvac-btu-room-load-estimator — Step 3 lead review (BLIND_AUDIT), Claude Sonnet, 2026-12-30

Scope: spec vs page; [SEC:] anchors (18 in file = 18 in the build tag table, lines match); Zone 3 and Zone 4 read; markup lines 145-269 read. No browser run in this step.

Spec check
- Formulas, constants, multipliers, size list, over-60,000 branch, rounding (ceil with 1e-9, half-up 2 dp), kW factor: match spec. Hand-checked cases 1, 3, 5, 6: 6,000 / 7,500 / 7,200 / 10,000 BTU/h; 1.76 / 2.20 / 2.11 / 2.93 kW; tons 0.50 / 0.63 / 0.60 / 0.83. Pass.
- Limits and defaults match (1-200 ft, 0.3-60 m, 6-20 ft, 1.8-6 m, people 1-50, unit defaults). Validation uses regex + Number + finite + range; no eval, no innerHTML.
- SEO title, description, 3 FAQs, disclaimer text: match spec word for word. CSP equals P0.
- JSDoc present on every function read; tags and anchors true to the code.

Findings
| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:events-input] line 785 | Escape anywhere on the page calls resetAll(), so a stray Escape wipes typed values. Spec names no Escape shortcut. | Left as is: the build report and the events comment name it; changing it risks the hook list. | Open (accept) |
| L3-2 | Low | markup line 227 | After a unit switch the empty note says "Fix the fields shown in red" although nothing is red. | Wording polish only; status line already says "Units changed. Check the values, then press Calculate." | Open (accept) |

No High or Medium findings. Build report tag table is correct.
