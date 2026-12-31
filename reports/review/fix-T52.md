# fix-T52: policy files

Task: T52 - Policy files. Add SECURITY.md, CONTRIBUTING, CHANGELOG and third-party notices. Stop issue templates asking for private inputs. [L8, DX]

## What changed
- `SECURITY.md` (new): private report address hello@helpercove.com, what to include, do not send private files/passwords/personal data/real documents, in/out of scope, how HelperCove reduces risk (CSP, stamps, release manifest, rulesets), response note (volunteer, no bounty), safe-harbor line, links to `docs/SECURITY_AND_CSP.md` and `docs/RELEASE-AND-ROLLBACK.md`.
- `CONTRIBUTING.md` (new): ground rules, how to add/change a page, build order (`build_all.py --strict-home`), test commands, review and sign-off rules (never flip a status by hand; receipt `sha256_dist` + `resignoffs` row + ledger line), pull request and CI rules, issue templates warning, licence.
- `CHANGELOG.md` (new): starts with the 2026-12-30 audit fixes (trust and releases, tools, site and docs, T40, T05c), then the 2026-12-27 v2 launch baseline.
- `THIRD-PARTY-NOTICES.md` (new): table of inlined libraries (PDF.js 6.5.438 Apache-2.0; pdf-lib 1.17.1 MIT; SheetJS xlsx 0.20.3 Apache-2.0; fflate 0.8.2 MIT; @breezystack/lamejs 1.2.7 LGPL-3.0; Mediabunny 1.66.8 MPL-2.0; docx 9.17.0 MIT; qrcode-generator MIT; heic2any/libheif MIT/LGPL-3.0; Tesseract.js 6.0.1 and core 6.0.0 Apache-2.0; tessdata_fast Apache-2.0; Whisper tiny.en MIT; @xenova/transformers 2.17.2 Apache-2.0; onnxruntime-web 1.14.0 MIT), the dev/test tool (Playwright Apache-2.0), model licence file locations, and notes (inlined copies unmodified except the noted adapter; Open Trust Kit not bundled; HelperCove name/logo not licensed).
- `.github/ISSUE_TEMPLATE/`: all three templates now start with a warning not to paste private files, passwords, personal data or real document contents (use a made-up example); `broken-calculation.yml` input description says the same; `offline-bug.yml` points security reports to email.

## Check
- Files exist at the repo root and the templates are valid YAML (read back; no `: ` unquoted issues in the added `value:` strings, which are quoted).
- No source or dist page changed.
- Gate output: `reports/review/fix-T50-T53-gate.txt`.

## Notes
- The repo root already had `LICENSE` (AGPL-3.0) and `TRADEMARKS.md`; the audit item "no license file spotted" is addressed by `THIRD-PARTY-NOTICES.md` plus the model licence files under `models/<id>/`.
- The Download Copy repo could get a copy of the notices at the next publish if the owner wants one there.
