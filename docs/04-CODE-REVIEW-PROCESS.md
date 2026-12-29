# 04 - Code review process (rewritten 2026-12-24)

## 1. Principle
No model grades its own work. Every tool passes Freebuff build+annotate -> lead -> security -> QA, with a written report per step, fixes by Freebuff, rechecks by the finder, then stamp and final sign-off. Source stays annotated; every finding and fix is on record; each stage signs.
OpenCode GO models are not used at any stage. Freebuff is run by the owner by hand (no automatic triggering).
For 5-page batches, the step order, models and ledger format are in `docs/AUDIT_STRATEGY.md` section 5. The finding format and fix-round rules in this doc still apply.

## 2. Repos and flow
`Reference Copy` holds `src/`, `reports/`, `manifests/`, `docs/`, `scripts/`. `Download Copy` holds only `dist/` + `manifests/tools.json` (+ site pages). `scripts/build_and_stamp.py` reads Reference `src/` and writes Download `dist/`. Nobody edits dist by hand. One commit per tool in each repo. Publish one tool at a time after PASS.

## 3. Pipeline per tool
| # | Stage | Who | Output |
|---|---|---|---|
| 0 | Batch plan | lead (sonnet) | batch plan notes |
| 1 | Build + annotate (+ no-AI twin if AI) | **Freebuff** | `src/<slug>.html` (P1) (+`<slug>-no-ai.html`), `reports/review/<slug>-build.md` |
| 2 | Lead review (includes: are notes true?) | lead (sonnet) | `<slug>-lead.md` |
| 3 | Security (blind, runs before reading others; includes model licence/source/SHA/CSP profile) | security (gpt-6.2-sol) | `<slug>-security.md` |
| 4 | QA: Big 5, fallback tests, Playwright request log | qa (gemini-helium) | `<slug>-qa.md` |
| 5 | Fixes | Freebuff from the review findings | `<slug>-fixes.md` + src |
| 6 | Recheck of fixed blocks only | original finder | `<slug>-security-recheck.md`, `<slug>-qa-recheck.md` |
| 7 | Build + stamp | script | `dist/`, SHA-256, manifest, receipt skeleton |
| 8 | Receipt + CHANGELOG line | qa | `reports/<slug>.json` |
| 9 | Final sign-off (ONLY place Opus is used) | lead-final (opus) | verdict PASS/FAIL in `<slug>-lead.md` |
Stages 2-4 may run in parallel (security stays blind). Loop 5-6 until every finding is Fixed/Accepted. Max 4 rounds then escalate to owner.
Final peer review (owner request): at stage 9 ask one question: "with no size cap, what would make this tool more robust?" Findings go to a `[IMPROVE]` list for owner choice, not forced.

## 4. Finding format (one line)
`ID | High/Med/Low | [SEC:name]+line | problem | fix | Open/Fixed/Accepted`
High = security hole, data loss, wrong result, model bypasses SHA check. Med = bad input breaks UI, fallback missing. Low = polish.

## 5. Signature block (Zone 1 of src; a stage fills only its own line)
```
Audit Receipt:
  Builder+Annotator: Freebuff Desktop (<model as reported>)  date  build-report path
  Lead:      <model>  date  verdict  findings n / fixed n / accepted n
  Security:  <model>  date  verdict  rounds n
  QA:        <model>  date  verdict  Big5 PASS  Fallback PASS|n/a
  Fix rounds: n    Final sign-off: <model> date
  CSP profile: P0|P1|P2     Model(s): <ids|none>
  SHA-256 (dist): PENDING_STAMP -> stamped by script
```
A "signature" = model + date + report path. The cryptographic part is the SHA-256 of dist (and of each model file, in `manifests/models.json`).

## 6. Gates (PASS only if)
- All reviews done; every finding Fixed or Accepted with reason; rechecks done by finder.
- CSP equals its profile exactly; Playwright shows zero requests outside the manifest's model files (none at all for P0 and P2).
- AI tools: model registry entry complete, licence allows redistribution, SHA-256 verified in code and in CI, fallback tests PASS, no-AI twin exists and passes Big 5.
- Signature block complete; receipt JSON valid against `manifests/audit_log_schema.json`.

## 7. Efficiency
File path + tag table to reviewers, not code. Replies 1-3 lines.  Rechecks only fixed blocks.
