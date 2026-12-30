# Fix T20: stricter receipts (HC-007, DX R-03, M6, L2)

## Problem (reproduced)
A copy of the age-calculator receipt with `big_5_tests=FAIL`, `fallback_tests=PENDING`, `steps.5_qa="FAIL 3"` and `findings.total=-1` was accepted before the change:

```
receipt_signed -> True
[OK] C:\Users\kinde\AppData\Local\Temp/hc007.json     (validate_receipt.py, exit 0)
```

## Cause
`receipt_signed()` only ran the JSON schema, then checked `final_signoff == PASS`, slug and `sha256_dist`. The schema checks shape only (enums, integer type), so test verdicts, counts, profile/models, reopened findings, step marks and evidence files were never judged.

## Change
- Shape and release rules are now separate.
  - `validate_receipt.py` shape layer: unchanged, plus `minimum` support. A Step 5 draft with `final_signoff` PENDING is still valid, so the router commands in doc 08 keep working.
  - New release layer: `release_problems()`, `release_check()`, `latest_findings()`, `evidence_problem()`. CLI flag `--release` also checks a receipt against `manifests/tools.json`.
- `build_and_stamp.py`: `receipt_signed(rep, slug, digest, profile, models)` now runs shape and release rules. New `receipt_problems()` returns the reasons. `build()` passes the profile and models it just derived. `profile`/`models` of `None` fail closed.
- `build_deploy.py` `release_problems()` passes `tools.json` profile and models and prints the first reasons.
- `manifests/audit_log_schema.json`: `minimum: 0` on counts, optional `withdrawn` and `reopened`, description of the rules.
- README: one row for validate_receipt.

Release rules:
- `big_5_tests` PASS (`n/a` is not allowed for a tool).
- `fallback_tests` PASS for P1/model tools, PASS or n/a otherwise; never FAIL or PENDING.
- `csp_profile`, `models_used`, `sha256_dist` and `slug` equal the current build.
- Counts nonnegative and `total = fixed + accepted + withdrawn`; `reopened` is 0.
- Latest status per canonical finding id is not `Reopened`. Rows are read in file order (append-only history). A row id such as `S2-2 / Q5-1` names several ids, and the last row mentioning an id decides it.
- Steps 1, 4, 10 OK or CLEAN. No `pending` step. `9_final` PASS and `final_signoff` PASS.
- A `FAIL n` mark on step 2, 3 or 5 needs passing fix/recheck steps after it. `5_qa` FAIL needs `6_fix` and `7_recheck` OK/CLEAN, plus fix_log rows.
- Every signer present, `signers.*.report` is a repo-relative, existing, non-empty file, `final.verdict` PASS, `qa.verdict` CLEAN if present.
- No placeholder (`TBD`, `TODO`, `FIXME`, `XXX`, `PENDING_STAMP`, `PLACEHOLDER` in upper case, or placeholder-only values). Lower-case words are allowed because findings talk about input placeholders.

## The 6 "Reopened" tools, and how I counted
- 18 receipts contain the word Reopened somewhere in their fix_log history.
- Counting rule: take each `fix_log` row's exact `finding_id` string in file order. The last row per string decides it. A string whose last row is `Reopened` is "unresolved by wording".
- Exactly 6 tools have such a string: **image-format-converter** (L3-9), **images-to-pdf** (S2-4, L3-3, L3-5), **pdf-image-extractor** (S2-2, "S2-2 / Q5-1"), **pdf-to-excel** (S2-1, L3-4), **protect-pdf** ("S2-2 / L3-1", "S2-2 / L3-1 / Q5-2"), **trim-video** (several).
- The other 12 have a Reopened row followed by a Fixed row with the identical id.
- All 6 are historical wording: a later row names the same id inside a compound id (for example `Q5-1 / L3-9` Fixed after `L3-9` Reopened), or an owner acceptance row (pdf-image-extractor, 2026-12-28). With canonical ids none of the 6 has an unresolved id. No receipt or ledger was edited, so no PASS was faked. The ledger evidence is already in each receipt's later rows.
- trim-video is also BUILT-NOT-SIGNED because its hash is stale.

## Real receipts against the new rules (`python -I scripts/validate_receipt.py --release reports/*.json`, saved in `fix-T20-receipts-check.txt`)
- 143 receipts: 127 OK, 16 FAIL. The 5 site-page receipts (about, contact, privacy, status, terms) are shape-checked only; they are not tools.
- All 122 PASSING tools pass. No status changed (tools.json counts before and after: 122 PASSING, 16 BUILT-NOT-SIGNED).
- The 16 failures are exactly the existing BUILT-NOT-SIGNED tools, all because of a stale `sha256_dist`: barcode-generator, base64-encoder-decoder, bmi-calculator, compress-pdf, image-to-text, logo-maker, markdown-to-pdf-converter, merge-pdf, movie-maker, pdf-editor, regex-tester, split-pdf, trim-video, video-converter, yaml-json-toml-converter, zip-unzip.
- regex-tester is also a profile mismatch (receipt P0, build P2, after T12-T14).
- These 16 need a new review of the current build. I did not touch their receipts.
- No receipt had FAIL/PENDING tests, negative counts, missing evidence files or placeholders.

## Tests
`python -I scripts/test_receipt_gate.py`: 26 tests, OK (output in `fix-T20-tests.txt`). Mutations of real PASSING receipts (age-calculator P0, audio-to-text P1), each blocked: big_5 FAIL/PENDING/n/a, fallback PENDING/FAIL (and n/a for a P1 tool), negative total/fixed/accepted/fix_rounds, counts that do not reconcile, receipt or build profile mismatch, models mismatch, zero and wrong stale hash, changed build hash, appended Reopened row, nonexistent evidence, evidence outside the repo, final step pending, `5_qa FAIL 3`, pending gate step, TBD/TODO placeholders, missing signer, and the exact HC-007 mutation. Positive checks: a later Fixed row resolves a Reopened row and history is kept; every PASSING tool in tools.json passes; the 6 tools above resolve; a PENDING draft stays shape-valid but not releasable.
`python -I scripts/test_build_deploy_gate.py` (T04): passes, unchanged. Case (d) now prints the new reason.

## Gate
- `python -I scripts/generate_status_report.py`: exit 0
- `python -I scripts/build_and_stamp.py`: exit 0
- `python -I scripts/build_and_stamp.py --verify`: exit 0
- Playwright verify_offline + verify_content: 337 passed
- test_build_deploy_gate.py and test_receipt_gate.py: pass

`src/status.html` was regenerated by the script (7 rows now say BUILT-NOT-SIGNED, matching tools.json, which did not change). It was not edited by hand.

## Files changed
- scripts/validate_receipt.py
- scripts/build_and_stamp.py
- scripts/build_deploy.py
- scripts/test_receipt_gate.py (new)
- manifests/audit_log_schema.json
- README.md
- src/status.html (generated)
- reports/review/fix-T20.md, fix-T20-tests.txt, fix-T20-receipts-check.txt (new)
