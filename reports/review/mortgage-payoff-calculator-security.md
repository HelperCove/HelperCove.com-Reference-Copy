# Step 2 SECURITY / BLIND_AUDIT — Codex — 2027-01-01

| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:compute-payment]+452; [SEC:plan]+591 | Valid rate 0.0000000000001%, balance 200000, 30 years produces a nonfinite calculated payment and the false interest-coverage error. | Evaluate the same amortization formula stably near zero; retain unrounded internal payment and finite checks. | Open |
| S2-2 | Med | [SEC:validate]+551 | Accepts total terms 1–11 months although the spec requires total 1–50 years and MSG.termInvalid says the same. | Enforce the specified 12–600 month total using named limits; align the limit comment. | Open |
| S2-3 | Med | [SEC:constants]+377–379; [SEC:validate]+537–540,572 | Adds balance <= 1e12, rate <= 100%, and start years 1900–2200 without spec authority; start-year bounds are also unnamed literals. | Remove unsupported restrictions or obtain a source-of-truth spec amendment; name any authorized bounds. | Open |
| S2-4 | Low | [SEC:constants]+373 through [SEC:init]+1170; build report Tags table | Report lists risk tags but omits all 20 SEC anchors and their block ranges, leaving the required scoped-read map incomplete. | Have the report owner add all SEC anchors with accurate block ranges. | Open |

Static checks: CSP matches stated P0; connect-src 'none'; no executable HTML/eval, network or storage sinks found; DOM output uses textContent/value and fixed element names; field keys are fixed; copy writes the summary and download names are fixed.
Validation: Number plus finite parsing, bounded 1200-month simulations and tables; parser has no nested ambiguous repetition, but no explicit raw-input length bound. Labels, aria-invalid/status, Enter and Escape wiring inspected statically.
Node: spec cases 1–8 math/date/invalid examples checked; baseline $1199.10 / 360 / $231676.38; extra 252 / $151875.87 / $79800.51; zero 240 / $0; override 218; low override rejected; one-time 316; March 2026 -> February 2056.
No browser run; runtime network, clipboard and keyboard behavior remain unverified. Fixes: none.
Verdict: FAIL 4

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2027-01-01
- L3-1 / S2-1: Fixed, verified at [SEC:compute-payment]+453–457. Tiny rate 0.0000000000001% gives $555.56; reference schedule ends at 360 months. Baseline $1199.10 / 360 / $231676.38 interest; extra $200 gives 252 / $151875.87; zero rate $833.33 / 240; 600-month term $1052.81 / 600.
- L3-2 / S2-2: Fixed, verified at [SEC:constants]+374–376 and [SEC:validate]+555–556,568. Terms 0y0m/1m/6m/11m and 50y1m rejected; 1y0m and 50y0m accepted; extra month 13 rejected for a 12-month term.
- Node assertions passed on actual changed payment/validation functions; unchanged parser reused from prior audit as a harness dependency, reference simulator used for payoff months. No full-page or browser rerun; source unchanged. Existing Accepted S2-3/S2-4 dispositions retained; no new findings. Receipt-only condition did not apply.
CLEAN
