# fix-T04: block unsigned tools from production (HC-008)

## Problem
`scripts/build_deploy.py` deployed every tool in `tools.json`. A run on the real Download Copy built 154 hosted pages and 138 sealed downloads, including 9 BUILT-NOT-SIGNED tools (barcode-generator, base64-encoder-decoder, logo-maker, markdown-to-pdf-converter, movie-maker, split-pdf, trim-video, video-converter, zip-unzip). They reached pages, `dist/` downloads and the offline precache. Reproduced: `reports/review/fix-T04-repro-before.txt`.

## Cause
The script only checked the dist file hash against `tools.json`. It never looked at `status` or the receipt. "Signed" is decided in `build_and_stamp.py` (`receipt_signed`: schema-valid `reports/<slug>.json`, `final_signoff` PASS, slug match, `sha256_dist` equals the build) and recorded as `status` PASSING / BUILT-NOT-SIGNED.

## Change (scripts/build_deploy.py only, plus a test and a README line)
- Default mode is production. Before `--out` is created, `release_problems()` checks each tool: `status == PASSING`, receipt passes `receipt_signed` against `tools.json` `sha256_dist`, dist file hash matches `sha256_dist`. It also rejects a dist page that is neither a tool nor a known site page. Any problem prints the list and exits 1; nothing is written.
- `--staging` skips the gate, builds everything, logs `[STAGING] NOT FOR PRODUCTION` with each problem, and writes `<out>/release.json` (`mode: staging`, `production_ok: false`, problem list). Production writes `release.json` with `mode: production`.
- `--reports DIR` sets the receipt folder (default `reports/`), used by tests.
- CI (`audit-and-build.yml`) does not call `build_deploy.py`, so it is unchanged and stays green.

## Tests (`python -I scripts/test_build_deploy_gate.py`, output in `fix-T04-tests.txt`)
- a: production with one unsigned tool fails, names it, creates no output folder. ok
- b: staging of the same set succeeds, `release.json` mode staging, log says NOT FOR PRODUCTION. ok
- c: production of a signed set passes, `release.json` mode production. ok
- d: status PASSING but receipt sha stale: production fails. ok
4 tests, OK. Real data: production fails with the 9 unsigned tools and no output folder (`fix-T04-real-production.txt`); staging builds 154 pages / 138 downloads and marks them.

## Gate
generate_status_report: OK (138 tools). build_and_stamp: OK. `--verify`: 0 FAIL. Playwright offline + content: 336 passed. No tracked file changed by the rebuild in the Reference repo.

## Files changed
scripts/build_deploy.py, scripts/test_build_deploy_gate.py (new), README.md, reports/review/fix-T04*.{md,txt}.

## How to run
- Staging: `python -I scripts/build_deploy.py --dist-repo ../HelperCove.com-Download-Copy --out <dir> --staging`
- Production: same without `--staging`. It currently fails until the 9 tools above have valid receipts for the current build (T05 owns status mismatches; no receipts or statuses were edited here).

## Notes
- The Download Copy working tree already had modified dist files before this task (25 entries at start); the rebuild rewrites them from the Reference Copy. I did not commit or hand-edit it.
- Test file leaves a few ResourceWarnings (unclosed json files); harmless.
