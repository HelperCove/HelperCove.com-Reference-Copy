# HelperCove.com — Reference Copy

Annotated source, audit ledgers and review reports for [HelperCove](https://helpercove.com): **122 free tools that run fully in your browser**. Your files and inputs never leave your device. No ads, no accounts, no trackers, no uploads.

[![Status](https://img.shields.io/badge/tools-122%20published-brightgreen)](https://helpercove.com/status.html) [![Tests](https://img.shields.io/badge/gate-284%2F284%20passed-brightgreen)](#build-and-test) [![Licence](https://img.shields.io/badge/licence-AGPL--3.0-blue)](LICENSE)

## Screenshots

| Home (light) | Home (dark) |
|---|---|
| ![Home light](docs/screenshots/home-light.png) | ![Home dark](docs/screenshots/home-dark.png) |

| Tool page (tested, stamped, offline-ready) | Status and transparency (`/status`) |
|---|---|
| ![Tool page](docs/screenshots/tool-light.png) | ![Status page](docs/screenshots/status-light.png) |

## What HelperCove is

- **Local:** every tool runs in your browser. Nothing is uploaded.
- **Private:** no ads, no accounts, no trackers, no third-party requests. Each page has a strict Content Security Policy; most pages block all network connections (`connect-src 'none'`).
- **Free:** no paywalls, no sign-up, no limits on free use. Donations only.
- **Open to check:** each tool has an annotated source file, a clean stamped download, and an append-only audit ledger. Every page is reviewed by models that did not build it, then signed off.

Three security profiles:

| Profile | Meaning |
|---|---|
| **P0** | No AI, no network (`connect-src 'none'`). |
| **P2** | No AI. WASM or workers allowed; still `connect-src 'none'`. |
| **P1** | Small local AI model loaded from this site or HelperCove's R2 model host (`connect-src 'self'` plus that host). Every AI tool has a no-AI twin. |

## What is in this repo

| Path | Contents |
|---|---|
| `src/<slug>.html` | Annotated source for every tool page, plus the site pages (`about`, `privacy`, `status`, ...) and templates. |
| `src/_shared/` | Shared engines (PDF, image, ZIP) inlined at build. |
| `audit/<slug>/AUDIT.md` | Append-only audit ledger per tool and per site page. |
| `reports/` | Build, security, lead, QA and sign-off reports; receipts in `reports/<slug>.json`. |
| `manifests/` | `tools.json` (sizes, SHA-256 stamps, profiles, status) and `models.json`. |
| `scripts/` | `build_and_stamp.py`, `build_deploy.py`, `generate_status_report.py`, `validate_receipt.py`, Playwright checks. |
| `deploy/` | Cloudflare Pages files: `_headers`, `_redirects`, `sw.js`, `manifest.json`, `404.html`. |
| `docs/` | Coding rules, audit strategy, review process, scope and CSP notes. Start with `docs/AUDIT_STRATEGY.md`. |

Clean, stamped downloads live in the **Download Copy** repo: <https://github.com/HelperCove/HelperCove.com-Download-Copy>. Live downloads are served from `https://helpercove.com/dist/<slug>.html`.

## Live pages

- All tools: <https://helpercove.com/>
- Status and transparency: <https://helpercove.com/status.html>
- About, funding and AI disclosure: <https://helpercove.com/about.html>

## Build and test

```bash
python -I scripts/build_and_stamp.py --dist-repo ../HelperCove.com-Download-Copy          # build, stamp, update tools.json
python -I scripts/build_and_stamp.py --dist-repo ../HelperCove.com-Download-Copy --verify # re-check stamps
python -I scripts/generate_status_report.py                                               # rebuild src/status.html
DIST_REPO=../HelperCove.com-Download-Copy npx playwright test scripts/verify_offline.spec.js
```

Every page must build, pass `--verify`, and open from `file://` with the network off. Never edit the Download Copy by hand.

## Funding

HelperCove is funded by donations only. No paid sponsors, no affiliate links, no ads.

- Ko-fi: <https://ko-fi.com/helpercove>
- GitHub Sponsors: <https://github.com/sponsors/HelperCove>
- Open Collective: <https://opencollective.com/helpercove>

## Licence and contact

GNU AGPL-3.0 (`LICENSE`). Copyright (c) 2026 David Roberts / HelperCove. The HelperCove name and logo are not part of the licence (`TRADEMARKS.md`). The Open Trust Kit is MIT.

Public contact: <hello@helpercove.com>.
