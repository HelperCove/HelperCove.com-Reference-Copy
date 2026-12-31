# Contributing to HelperCove

This repo holds the annotated source, audit ledgers and review reports for [helpercove.com](https://helpercove.com). The clean downloads live in the separate **Download Copy** repo and are generated from here. **Never edit the Download Copy repo by hand.**

## Ground rules

- Every tool runs fully in the browser. No uploads, no accounts, no ads, no trackers, no network connection (P0 and P2 pages use `connect-src 'none'`).
- User data goes into the page with `textContent` only. Never put user data into `innerHTML`, `eval`, or a string built HTML.
- Keep the Zone contract in every source page: Zone 1 metadata and stamp, Zone 2 markup and CSS, Zone 3 pure logic, Zone 4 DOM controller. See `docs/01-CODING-ANNOTATION-RULES.md`.
- Every error and edge case is written down next to the code (`EDGE:` and `WHY:` notes).
- Accessibility: keyboard use, visible focus, labels for inputs, 44 px touch targets, no color-only meaning.

## Add or change a page

1. Edit `src/<slug>.html`. Add the tool to its group in `src/index.html` (the home page count is checked, not typed).
2. Build everything in the right order:
   ```bash
   python -I scripts/build_all.py --dist-repo ../HelperCove.com-Download-Copy --strict-home
   ```
   This builds and stamps `dist/`, writes both `manifests/tools.json`, the status page, the category pages and the README counts, then verifies and checks consistency.
3. Run the checks that cover your change, for example:
   ```bash
   python -I scripts/test_build_transforms.py
   python -I scripts/test_page_injection.py
   python -I scripts/test_verify_strict.py
   python -I scripts/test_T40_shared.cjs
   node scripts/test_T40_pdf.cjs
   DIST_REPO=../HelperCove.com-Download-Copy npx playwright test scripts/verify_offline.spec.js scripts/verify_content.spec.js scripts/verify_T40_content.spec.js
   ```
   The full command list is in `README.md` ("Build and test").

## Review and sign-off

- A tool page is reviewed by models or people who did not build it. The security, quality and QA findings go in `reports/review/`, and each page has an append-only ledger at `audit/<slug>/AUDIT.md`.
- A tool shows `PASSING` only when its receipt `reports/<slug>.json` passes `python -I scripts/validate_receipt.py reports/<slug>.json --release` against the current build hash. **Never change a status in `manifests/tools.json` by hand.** `scripts/build_and_stamp.py` writes statuses from the receipts.
- When a page changes and the change is reviewed, sign the new build the normal way: set `sha256_dist` in the receipt to the new build hash, append one row to `resignoffs` (date, model, report, `prev_sha256_dist`, `sha256_dist`, reason), and append one line to `audit/<slug>/AUDIT.md`. Do not rewrite old rows.
- `scripts/check_manifest_sync.py` and `scripts/test_manifest_sync.py` fail if a status does not match its receipt.

## Pull requests

- One task per branch and PR. Describe what changed and how you checked it.
- `main` requires a pull request and the `build-and-verify` check to pass (both repos). CI runs on pull requests and on pushes to `main`.
- Publishing to the Download Copy is done by the owner after the PR merges: commit the rebuilt `dist/`, `manifests/tools.json` and `README.md` there. The Download Copy CI (`verify`) checks the files against the Reference Copy.
- Release tags are `rel-*`, the same ID in both repos. See `docs/RELEASE-AND-ROLLBACK.md`.

## Reporting bugs and updates

Use the issue templates in `.github/ISSUE_TEMPLATE/`. **Do not paste private files, passwords, personal data, or the contents of real documents into an issue.** Use a made-up example. Security problems go to hello@helpercove.com (see `SECURITY.md`), not to a public issue.

## Licence

Code in this repo is GNU AGPL-3.0 (`LICENSE`). By contributing you agree your contribution is under the same licence. The HelperCove name and logo are not part of the licence (`TRADEMARKS.md`). Third-party components are listed in `THIRD-PARTY-NOTICES.md`.
