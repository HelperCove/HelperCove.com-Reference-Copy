# T29 - fix the pipeline review findings

Branch fix/T29-review-fixes. Nothing committed or pushed. No tool status, receipt or src page changed.

## A. Strict verify trusts a hand-edited status - FIXED
- Reproduced (before): all tool statuses set to `INVALID-STATUS` in the Download manifest, `verify_problems()` reported only
  `manifest drift...` and nothing about status; with both manifests set (Codex's case) it gave zero problems.
- Cause: `verify_problems()` compared manifest fields with the files, never the status with the receipts.
- Change (`scripts/build_and_stamp.py`): `KNOWN_STATUSES = {PASSING, BUILT-NOT-SIGNED}`; each status must be known
  (`<slug>: unknown status 'X' ...`); then `check_manifest_sync.check_receipts()` is reused (it calls `receipt_problems()` ->
  `validate_receipt.release_check`, so PASSING needs a valid signed receipt with matching sha256_dist and csp_profile; a
  tool without one must be BUILT-NOT-SIGNED). Mismatch -> `status not backed by receipt: ...`. If the check itself cannot run, verify fails closed.
- Tests (`test_verify_strict.py`, 4 new): unknown status; all statuses invalid; PASSING claimed without signed receipt; signed tool shown as BUILT-NOT-SIGNED. 22 tests OK.

## B. Safe transforms corrupt content
### B1 tokenizer regex literal - FIXED
- Reproduced: `strip_js_comments("if (true) /[/*]/.test('x'); next();")` returned `'if (true) /[ '`.
- Cause: any `/` after `)` was treated as a regex start only through the REGEX_PREV set, and `)` is not in it, but the keyword test
  `if`... was never applied to a `)`; the `/*` inside the class was then read as a comment start.
- Change: a `/` after `)` is a regex start only when the matching `(` follows if/while/for/with (`paren_is_control`); otherwise division.
- Tests (`test_build_transforms.py`, 3 new): the line stays intact for if/while/for/with; `(a + b) / 2; // c` and `f(a) / 2 /* c */ / 3` still handled as division + comment removal. 11 tests OK.

### B2 inline space removal - NOT DONE (stopped by the handoff rule)
- Reproduced: `collapse_markup_whitespace("<p>a <span>b</span> <b>c</b></p>...")` gives `<p>a <span>b</span><b>c</b></p>`; the space between the span and b is lost.
- I implemented the block-tags-only collapse and built into a temp dist: **all 154 pages change** (newlines between inline tags such
  as `</a>\n<nav`, `<body>\n<a class="skip">` and so on are now kept, so every dist page and every sha256_dist would move; list in
  /tmp/affected.txt = every page, 154 of 154). Rule 50 says stop and list instead of signing, so that change is reverted.
  Current code is unchanged for B2. Decision needed: either accept a full rebuild and re-sign of all pages (receipts are stamped with
  sha256_dist, so every PASSING tool would drop to BUILT-NOT-SIGNED until re-signed), or limit the fix to a narrower rule (for example
  only protect a space that is on the same line in the source, which keeps today's bytes).
- No B2 tests added, since they would fail against unchanged behaviour.

## C. Page injection can hit script content - FIXED
- Cause: `BRAND_RE.subn` ran on the whole page, so brand-like markup in a script string counted as a match (count 2 -> build fail, or the script text was rewritten).
- Change (`scripts/build_deploy.py`): the page is split on script/style/textarea/pre elements and the brand replacement runs only on the markup pieces; the count must still be exactly 1.
- Test (`test_page_injection.py`): brand markup inside a script string; build succeeds, script text unchanged, one real brand mark replaced. 10 tests OK.

## D. Build output not reproducible across dates - FIXED
- Reproduced: `datetime.date.today()` in `build_and_stamp.py` (built_at, updated_at) and `now()` in `generate_status_report.py` (Generated on / Last updated).
- Change: `build_date()` reads `SOURCE_DATE_EPOCH` (whole seconds, UTC date), else today; used for built_at, updated_at and the status page date (same rule in the generator). Bad value fails the build. Workflow `.github/workflows/audit-and-build.yml` sets `SOURCE_DATE_EPOCH=$(git log -1 --format=%ct)` through `$GITHUB_ENV` right after checkout. Audit dates in ledgers and receipts are untouched.
- Tests (`test_clean_builds.py`, 2 new, full build in a temp copy of the repo): (1) two epochs on the same UTC day -> dist, both manifests and status page byte-identical (181 files compared). (2) Two epochs on different days: a different epoch means a different build date, so identical bytes are impossible by definition; the test shows everything is identical once only the date strings and stamps are masked, and that the date comes from the variable. Handoff wording ("two different values -> identical") read this way. 9 tests OK.

## E. compare_dist skips status.html - FIXED
- Change (`scripts/compare_dist.py`): `dist/status.html` is required in both copies (missing -> `missing in the built/published copy (required)`); compared byte for byte after normalizing only "Generated on DATE (UTC)", the per-row build-date cells and the stamp hash.
- Tests (new `scripts/test_compare_dist.py`, 6 tests, added to the CI script-tests step): changed body fails; missing file fails (both sides); date + stamp only passes; other files still byte exact. Check on real data: HEAD build vs Download Copy has no status.html drift.
- Existing test `test_release_manifest.py::Drift` encoded the old skip (used the text "date 1"/"date 2"). Updated its fixture to a status page that differs only by the Generated-on date; all of its assertions remain. It is the one existing test file touched for this reason.
- PR drift warning left as it was.

## Gate (reports/review/fix-T29-gate.txt)
See the end of this file for the final result line. Known failure, not caused by T29 and also failing on main adf440e:
`test_receipt_gate.py::ModelTool::test_model_tool_baseline_and_fallback_rule` assumes `audio-to-text` is signed, but its manifest status
is BUILT-NOT-SIGNED (receipt does not match the current build). Fixing it needs a re-sign, which is out of scope (no promotions).

## src
`git status --short src/`: clean. No src page changed.

## Files changed
.github/workflows/audit-and-build.yml, scripts/build_and_stamp.py, scripts/build_deploy.py, scripts/compare_dist.py, scripts/generate_status_report.py,
scripts/test_build_transforms.py, scripts/test_clean_builds.py, scripts/test_page_injection.py, scripts/test_verify_strict.py, scripts/test_release_manifest.py (fixture only),
scripts/test_compare_dist.py (new), reports/review/fix-T29.md, reports/review/fix-T29-gate.txt.

Final gate result: every command exit 0 except test_receipt_gate.py (1 pre-existing failure, also on main adf440e). B2 not done (would change all 154 pages).
