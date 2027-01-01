# HelperCove.com — Reference Copy

HelperCove is a free website with **<!--hc:listed-->138<!--/hc--> tools that run fully in your browser**. This repository holds the annotated source, audit ledgers and review reports behind [helpercove.com](https://helpercove.com). Your files and inputs stay on your device: no uploads, no accounts, no ads, no trackers. No tool or main page shows sponsor content. There are no sponsors at this time.

[![Status](https://img.shields.io/badge/status-live%20table-brightgreen)](https://helpercove.com/status.html) [![Licence](https://img.shields.io/badge/licence-AGPL--3.0-blue)](LICENSE)

Clean, stamped downloads live in the **Download Copy** repo: <https://github.com/HelperCove/HelperCove.com-Download-Copy>. Live downloads are served from `https://helpercove.com/dist/<slug>.html`.

## Screenshots

All screenshots use the light theme.

**Main menu.** The home page groups all <!--hc:listed-->138<!--/hc--> tools into 9 task groups and has a search box. Each group has its own page (for example `pdf-tools`).

![HelperCove home page with the tool menu](docs/screenshots/home-light.png)

| PDF and documents | Images and design |
|---|---|
| ![Compress PDF to a Target Size](docs/screenshots/tool-compress-pdf.png) | ![Compress Image](docs/screenshots/tool-compress-image.png) |

| Money and insurance | File and text |
|---|---|
| ![Mortgage Calculator](docs/screenshots/tool-mortgage-calculator.png) | ![QR Code Generator](docs/screenshots/tool-qr-code-generator.png) |

Each tool page shows what the tool does, the input area, and a "Download this tool" button for offline use.

## What HelperCove is

- **Local:** every tool runs in your browser. Nothing is uploaded. Files stay on your device.
- **Private:** no ads, no accounts, no trackers, no analytics. No tool, the home page or any other main page shows ads or sponsor content. HelperCove has no sponsors at this time. If HelperCove gets sponsors in the future, their logos would appear only at the end of the About page and on the Sponsors page. Each page has a strict Content Security Policy (CSP). <!--hc:nonet-->136<!--/hc--> of the <!--hc:listed-->138<!--/hc--> pages block all network connections (`connect-src 'none'`). The <!--hc:p1-->2<!--/hc--> AI tools load one small model from this site or HelperCove's own model host, and each has a no-AI twin that blocks the network.
- **Free:** no paywalls, no sign-up, no limits on free use. Funded by donations (no sponsors at this time).
- **Open to check:** each tool has an annotated source file, a clean stamped download, and an append-only audit ledger. Every page is reviewed by models that did not build it, then signed off.

Three security profiles:

| Profile | Count | Meaning |
|---|---|---|
| **P0** | <!--hc:p0-->118<!--/hc--> | No AI, no network (`connect-src 'none'`). |
| **P2** | <!--hc:p2-->18<!--/hc--> | No AI. WASM or workers allowed; still `connect-src 'none'`. |
| **P1** | <!--hc:p1-->2<!--/hc--> | Small local AI model loaded from this site or HelperCove's R2 model host (`connect-src 'self'` plus that host). Every AI tool has a no-AI twin. |

## What is in this repo

| Path | Contents |
|---|---|
| `src/<slug>.html` | Annotated source for every tool page, plus the site pages (home, about, privacy, contact, terms, status, sponsors, and 9 category pages such as `pdf-tools` and `image-tools`) and templates. |
| `src/_shared/` | Shared engines (PDF, image, ZIP) inlined at build. |
| `audit/<slug>/AUDIT.md` | Append-only audit ledger per tool and per site page. |
| `reports/` | Build, security, lead, QA and sign-off reports; receipts in `reports/<slug>.json`. |
| `manifests/` | `tools.json` (sizes, SHA-256 stamps, profiles, status), `models.json`, `source-commit.txt` (commit that the status page Source/Ledger links pin to) and `release-signing.pub` (release manifest public key). |
| `SECURITY.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, `THIRD-PARTY-NOTICES.md` | How to report a vulnerability (never send private files), how a page is built/reviewed/signed, the change list, and the licences of bundled libraries and models. |
| `scripts/` | `build_and_stamp.py`, `build_deploy.py`, `generate_status_report.py`, `validate_receipt.py`, Playwright checks. |
| `scripts/build_deploy.py` | Deploy builder with a release gate. Production (default) fails before writing anything if any tool is unsigned: `python -I scripts/build_deploy.py --dist-repo ../HelperCove.com-Download-Copy --out <folder>`. Test build with unsigned tools: add `--staging` (writes `release.json` with `mode: staging`, logs NOT FOR PRODUCTION). Tests: `python -I scripts/test_build_deploy_gate.py`. |
| `scripts/validate_receipt.py` | Two layers. Shape: `python -I scripts/validate_receipt.py reports/<slug>.json` (a Step 5 draft with `final_signoff` PENDING is valid). Release: add `--release` to also check the receipt against `manifests/tools.json`. `build_and_stamp.py` marks a tool PASSING only if both layers pass: big 5 tests PASS, fallback PASS for model tools, exact build hash, profile and models, findings reconciled and nonnegative, no unresolved Reopened id (latest `fix_log` row per id wins, history stays append-only), final step PASS, evidence files exist, no placeholders. Tests: `python -I scripts/test_receipt_gate.py`. |
| `deploy/` | Cloudflare Pages files: `_headers`, `_redirects`, `sw.js`, `manifest.json`, `404.html`, icons. |
| `docs/` | Coding rules, audit strategy, review process, scope and CSP notes; screenshots in `docs/screenshots/`. Start with `docs/AUDIT_STRATEGY.md`. |

## How a tool page is checked

1. The page is written with an annotated source file that explains each part.
2. `scripts/build_and_stamp.py` builds one self-contained HTML file, adds the CSP, computes the SHA-256 stamp, and updates `manifests/tools.json`.
3. Reviewers that did not build the page check security, quality, and offline use. Their findings and fixes go in `reports/`.
4. When all checks pass, the page status becomes `PASSING` and the stamp locks the released file.

Current state (generated by `scripts/generate_readme_counts.py`): <!--hc:total-->176<!--/hc--> tools in `manifests/tools.json`, <!--hc:passing-->153<!--/hc--> `PASSING`, <!--hc:unsigned-->23<!--/hc--> not yet signed (`BUILT-NOT-SIGNED`); <!--hc:listed-->138<!--/hc--> are listed on the home page. Every download stamp must match `manifests/tools.json` (`--verify`). See the [status page](https://helpercove.com/status.html) for the live table.

## Verify a download

Take any file from the Download Copy repo:

1. Replace the 64-hex stamp after `SHA-256 (dist):` with `PENDING_STAMP`.
2. Compute the SHA-256 of the result.
3. It must equal the stamp. The same hash is in `manifests/tools.json` and on the status page.

Or run `python -I scripts/build_and_stamp.py --dist-repo ../HelperCove.com-Download-Copy --verify`.

## Build and test

Run everything in the right order with one command (T26). The status page, category pages and README numbers must be generated after the manifest is final, and stamped into `dist/` afterwards:

```bash
python -I scripts/build_all.py --dist-repo ../HelperCove.com-Download-Copy   # build_and_stamp, status page, category pages, README counts, build_and_stamp again, --verify, consistency check
```

The single commands:

```bash
python -I scripts/build_and_stamp.py --dist-repo ../HelperCove.com-Download-Copy          # build, stamp, update tools.json
python -I scripts/build_and_stamp.py --dist-repo ../HelperCove.com-Download-Copy --verify # strict re-check of the whole dist folder
python -I scripts/generate_status_report.py                                               # rebuild src/status.html
python -I scripts/test_build_deploy_gate.py                                               # release gate tests
python -I scripts/test_verify_strict.py                                                   # strict verifier tests (needs a built dist)
python -I scripts/test_build_transforms.py                                                # minifier and stamp tests
python -I scripts/test_page_injection.py                                                  # hosted page injection tests
python -I scripts/test_clean_builds.py                                                    # clean build tests
python -I scripts/test_release_manifest.py                                                # signed release manifest + rollback rehearsal
python -I scripts/test_build_all.py                                                       # orchestrator and consistency check (runs a full build in a temp dist repo)
python -I scripts/check_build_consistency.py                                              # status page, category pages, README and manifests agree
python -I scripts/test_T50_status_page.py                                                 # T50: status page links (saved copy + hosted /dist/), pinned commit, hash steps
python -I scripts/test_compare_dist.py                                                    # T27: drift check ignores only gzip size
python -I scripts/compare_dist.py <fresh build repo> ../HelperCove.com-Download-Copy      # drift between a fresh build and the Download Copy
DIST_REPO=../HelperCove.com-Download-Copy npx playwright test scripts/verify_offline.spec.js scripts/verify_content.spec.js
DIST_REPO=../HelperCove.com-Download-Copy npx playwright test scripts/verify_T40_content.spec.js     # T40 money, health, PDF and budget content tests, plus every tool with empty input
node scripts/test_T40_shared.cjs                                                        # T40 shared code: zip, PDF make/core/render guards, image helpers
node scripts/test_T40_pdf.cjs                                                           # T40 PDF pages: copy, extract, reorder, rotate and page ranges
```

Every page must build, pass `--verify`, and open from `file://` with the network off. Never edit the Download Copy by hand.

Build rules:

- **Strict `--verify`.** Fails (exit 1, every problem listed) on: a missing or empty `dist/`; a missing tool or site page; any extra file that is not a source page or a listed model file; a page whose stamp does not match its body; a hash, raw size, gzip size, `csp_profile` or model list that differs from `manifests/tools.json`; a model file whose size or SHA-256 differs from `manifests/models.json`; a missing or empty licence file; and Reference vs Download `manifests/tools.json` drift. The gzip size may differ by up to 3% (zlib and zlib-ng compress the same bytes a little differently); the hash and raw size must match exactly.
- **One stamp field.** The build writes the SHA-256 only into the first `SHA-256 (dist): PENDING_STAMP` field. The hash rule is: the file text with that 64-hex value replaced by `PENDING_STAMP`.
- **No global whitespace rewriting.** Whitespace between tags and line indentation is trimmed in markup only. `<pre>`, `<textarea>`, template literals, strings, regex literals and non-JS `<script>` blocks (`text/plain`, JSON-LD, ...) are copied unchanged. A comment that contains a line break keeps the line break.
- **Hosted pages (`build_deploy.py`).** A small tokenizer finds the real `<head>`, `</head>`, `</body>`, CSP meta and download-link tags, ignoring comments and script/style text. Missing or duplicate tags stop the build with the page name. Each download-link rewrite is logged (`[LINK]` lines, count and example).
- **Clean builds.** `build_and_stamp.py` removes any `dist/` file with no source (pages, stray model files) and any `tools.json` entry with no `src/<slug>.html`; `--no-clean` keeps them (and `--verify` then flags them). `build_deploy.py` refuses a non-empty `--out`; `--clean` empties it first, only if it holds a `release.json` from an earlier build and is not the dist repo, this repo or the current folder.
- **Pinned versions.** gzip level 9, header time 0. Python 3.12.x (CI uses the latest 3.12 patch) and Node 20.18.0 (`.python-version`, `.nvmrc`, CI), `@playwright/test` 1.66.1, and no pip packages (`requirements.txt`). A newer local Python may use a different default gzip level or zlib build; that is why gzip size has the 3% allowance.

## Release and rollback

- **Order.** `scripts/build_all.py` runs: final manifest, status page, category pages, README counts, stamp again, verify, consistency check. Counts in this README are generated (`scripts/generate_readme_counts.py`); do not type them. The same script updates the Download Copy README counts when the sibling repo is present.
- **Pinned links (T50).** The status page Source and Ledger links point to the commit in `manifests/source-commit.txt`, not to `main`. Update that file to the published commit at each publish (or leave it: the links stay valid at the older pinned commit).
- **Signed release manifest.** `scripts/build_deploy.py` writes `release-manifest.json` and `release-manifest.sig` next to the deploy output: every published file (hosted pages, downloads, models, `sw.js`, `_headers`, icons) with SHA-256, size, tool status and the release ID. Check it with `scripts/verify_release_manifest.py`. With `--sign-key` (an Ed25519 key kept outside the repo) it proves who published; without a key it is hash-only and says so.
- **CI.** `.github/workflows/audit-and-build.yml` runs on pushes to `main` and on pull requests, with pinned actions and `npm ci`. It builds, verifies, builds the deploy output, verifies its release manifest and fails if a fresh build differs from the Download Copy on `main`. The Download Copy has its own workflow (`verify-download-copy.yml`).
- **Tags, branch protection and rollback steps:** [docs/RELEASE-AND-ROLLBACK.md](docs/RELEASE-AND-ROLLBACK.md). Tag both repos with the same release ID.

## Live pages

- All tools (main menu): <https://helpercove.com/>
- Status, sizes and stamps: <https://helpercove.com/status.html>
- About, funding and AI disclosure: <https://helpercove.com/about.html>
- Sponsors (no sponsors at this time; future sponsor logos): <https://helpercove.com/sponsors.html>
- Category pages (9, one per home page group; e.g. PDF and Image): <https://helpercove.com/pdf-tools>, <https://helpercove.com/image-tools>
- Clean downloads: <https://github.com/HelperCove/HelperCove.com-Download-Copy>

## Funding

HelperCove is funded by donations. It has no sponsors at this time. There are no ads anywhere, and there are no affiliate links. If HelperCove gets sponsors in the future, their logos would appear only at the end of the About page and on the Sponsors page. They would never appear on a tool or in the main areas of the site. Sponsors would have no say over the tools, results or content.

- Ko-fi: <https://ko-fi.com/helpercove>
- GitHub Sponsors: <https://github.com/sponsors/HelperCove>
- Open Collective: <https://opencollective.com/helpercove>

## Licence and contact

GNU AGPL-3.0 (`LICENSE`). Copyright (c) 2026 David Roberts / HelperCove. The HelperCove name and logo are not part of the licence (`TRADEMARKS.md`). The Open Trust Kit is MIT.

Public contact: <hello@helpercove.com>.
