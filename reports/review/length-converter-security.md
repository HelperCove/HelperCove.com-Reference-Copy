# Step 2 SECURITY / BLIND_AUDIT — Codex — 2026-12-26
Scope: full source reviewed; build tag table omits all 16 [SEC:] anchors, so its read scope was not trusted.
| ID | Severity | Location | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:compute]+374-377,422; [SEC:render]+836 | Integer snapping destroys small nonzero values: 1 nm to km returns 0 instead of 1e-12; 1e-13 m to m also returns 0. Swap then overwrites the input with zero. | Preserve nonzero values near zero; apply display snapping without changing the raw conversion used by Swap. | Open |
Verified locally with Node VM using the unmodified pure-logic block: both failing conversions reproduced; 12 in to ft and -40 F to C correct.
Exact P0 CSP confirmed at line 25. No executable network/storage APIs or HTML/eval/document.write sinks found; clipboard is user initiated and download name is fixed (line 198).
Parsing uses Number() and finite checks; 65-character, overflow and trailing-junk inputs rejected. Regex evaluation follows the 64-character guard; no user-controlled object keys or prototype merge.
Intl decimal formatting verified for negative zero and 1e300; precision tokens bounded. Unit factors and temperature formulas reviewed; absolute-zero and overflow checks present.
Labels, native keyboard controls, aria-live and event wiring reviewed statically; no browser interaction or network capture performed.
Fixes: none.
Verdict: FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-26
Scope: fixed S2-1 / L3-1 only; [SEC:compute]+374-378,422 and buildAll/Swap consumers at lines 575-581,832-838.
S2-1 / L3-1: Fixed. The nonzero-integer guard preserves tiny nonzero values while retaining whole-number snapping.
Node VM assertions on source compute block and Swap handler with unit/DOM stubs: 1 nm to km = 1e-12; +/-1e-13 m preserved; zero preserved; 12 in to ft = 1; Swap writes 1e-12 and exchanges units.
buildAll's shared snapping call verified by code read. No browser run or full security re-audit; no source edits.
CLEAN
