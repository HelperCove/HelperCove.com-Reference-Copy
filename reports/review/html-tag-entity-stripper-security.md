# Step 2 SECURITY / BLIND_AUDIT — html-tag-entity-stripper

Model: Codex | Date: 2026-12-27 | Fixes: none

| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Med | [SEC:strip-parse]+L526; [SEC:fallback-strip]+L546-L547 | Unclosed repeated noscript openers cause quadratic regex rescanning before DOM parsing; permitted input blocks the main thread. Node reproduction using the exact L526 regex: 100,000 chars 370 ms, 200,000 chars 1,739 ms, 400,000 chars 5,730 ms, all below the 2,000,000-character cap. Fallback comment/skipped-tag patterns share the repeated-opener risk. | Replace unbounded repeated-opener searches with a linear scanner or bounded parsing strategy; verify adversarial inputs near the cap. | Open |

Static review: P0 CSP literal checked at L25; text-only output/copy sinks, own-property lookups, named limits/messages, memory-only state and keyboard wiring reviewed. No network/storage/eval sinks found. Fixed download name at L169.
Numeric form inputs, unit formulas, rounding and Intl.NumberFormat: N/A; entity numeric parsing is grammar-restricted and finite/range-checked (L289-L308).
Scope note: build risk table does not enumerate all 26 SEC anchors; source anchor scan identified the additional blocks for review.
Verification: local Node regex timing only; browser network and accessibility behavior not independently exercised.
Verdict: FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-27
- S2-1 / L3-1: Fixed. Reviewed current [SEC:strip-parse]+L524-L585/L597 and [SEC:fallback-strip]+L617-L621 against the Step 3 diff.
- The forward-only scanner stops on an unmatched opener and replaces the previously quadratic block/comment regexes.
- Node VM executed the exact source helpers: 8 output assertions passed (complete, mixed-case, unclosed, comment, Unicode, boundary and invalid-closer cases).
- Repeated noscript/script/style/template/comment openers tested at 400k and up to 2,000,000 characters; near-cap times 3.78-10.39 ms. Additional near-cap complete-block/malformed-closer cases: 12.33-48.73 ms.
- Scope: scanner helpers and fixed call sites only; no source changes or browser/full-page rerun. Previously accepted fallback-regex limitation unchanged.
CLEAN
