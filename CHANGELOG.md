# Changelog

All notable changes to HelperCove (Reference Copy and Download Copy). Dates are UTC.

## 2026-12-30 — audit fixes (fix list T01–T53)

### Trust and releases
- Signed release manifest (`scripts/release_manifest.py`, `verify_release_manifest.py`): Ed25519 (pure Python), key kept outside the repo; public key in `manifests/release-signing.pub` and the Download Copy variable `RELEASE_PUBKEY`. Rollback steps in `docs/RELEASE-AND-ROLLBACK.md`.
- GitHub rulesets on both repos: `protect-main` (pull request + required CI check, no force push, no delete) and `protect-release-tags` (`rel-*` tags cannot be deleted or moved).
- CI rewrite: runs on push to `main` and pull requests, pinned action SHAs, `npm ci`, reproducible build date (`SOURCE_DATE_EPOCH`), deploy build + release manifest check, drift check against the Download Copy. New Download Copy workflow `verify-download-copy.yml`.
- Strict verify (`build_and_stamp.py --verify`): status must come from receipts, unknown statuses fail, CRLF-safe stamps, clean-build rule.
- Receipts: shape and release rules split (`validate_receipt.py --release`); stale receipts block `PASSING`.
- All 138 tools re-checked and signed: **138 PASSING, 0 BUILT-NOT-SIGNED**.

### Tools
- T06: patch 1 fixes across 9 tool pages (reviewed and re-signed).
- T10: Markdown to PDF accents, exact Latin-1 widths and xref.
- T11: YAML/JSON/TOML number range and duplicate key errors.
- T12/T13: BMI child targets and boundary; regex tester worker timeout and CSP P2.
- T14/T14b/T15: raster PDF warning narrowed to pages the preview cannot draw; OCR PDF warning.
- T16: ZIP/DOCX without `CompressionStream`. T17: barcode generator empty batch. T18: HEIC limits (5 MB, 6 MP, 4 files). T19: 1099 dates, audio metadata, budget locale, EXIF orientation. T20/T23/T24/T25: safer build transforms and clean builds.
- T21–T29: strict verifier, safe transforms, safe injection, clean builds.

### Site and docs
- T26: home page lists all 138 tools; category pages, status page and README counts are generated (`build_all.py`, `check_build_consistency.py`, `generate_readme_counts.py`).
- T50: status page download links work live and in a saved copy; Source/Ledger links pinned to `manifests/source-commit.txt`; clear hash-check steps.
- T51: README counts generated; Download Copy README counts updated by the same script.
- T52: added `SECURITY.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, `THIRD-PARTY-NOTICES.md`; issue templates warn not to paste private data.
- T40: content tests for 10 money tools, 8 health tools, PDF merge/split, shared helpers, and an empty-input check for every tool page (`scripts/verify_T40_content.spec.js`, `test_T40_shared.cjs`, `test_T40_pdf.cjs`).
- T05c: re-check and sign 35 tools (later 3 more), 138 PASSING.

## 2026-12-27 — v2 launch baseline

- 122 tools live, audit ledgers, receipts and status page.
