# Step 2 SECURITY / BLIND_AUDIT — Topsoil Calculator
Date: 2026-12-29 · Model: Codex · Fixes: none

| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:constants]+310; src/topsoil-calculator.html:26 | SEO title differs from the exact build-spec title. | Set title to `Topsoil Calculator — Cubic Yards, Feet & Bags`. | Open |
| S2-2 | Low | [SEC:messages]+279 through [SEC:web-only]+1025; reports/review/topsoil-calculator-build.md:24 | Tag table lists no SEC anchors or block ranges despite 18 anchors in source; required scoped audit map is missing. | Supply all 18 SEC anchors and block ranges in an authorized review handoff; preserve the builder report. | Open |

Checks: exact P0 CSP including connect-src 'none'; no network/storage APIs, HTML injection sinks, eval or new Function found.
Reviewed: bounded decimal regex, Number() and finite checks, inclusive limits, fixed-key objects, safe textContent/value sinks, clipboard fallback and fixed download filename.
Reviewed: defaults, shape/unit resets, labels/ARIA, Enter/Escape wiring, formulas, constants, messages, FAQ and summary handling.
Validation: Node in-memory checks passed all 10 spec cases, malformed inputs, range rejection and half-up rounding; no test files created.
Scope: SEC blocks reviewed via literal anchor locations because the build tag table omits them; markup checked with targeted searches. Browser interaction not rerun.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 (2026-12-29, Codex)
- S2-1 / L3-1: Fixed. Source line 26 exactly matches `Topsoil Calculator — Cubic Yards, Feet & Bags`; adjacent line 25 retains exact P0 CSP. Exact-string assertions passed.
- S2-2 / L3-2: Accepted. Round 1 fixes retain the documentation-only anchor-map gap; no source change for this finding. Prior 18-anchor evidence retained; builder report preserved.
- Scope: Step 3 diff and fixes tail; changed head block only. No source edits, new findings, receipt-only fix or broader regression run. Fixes: none.
CLEAN
