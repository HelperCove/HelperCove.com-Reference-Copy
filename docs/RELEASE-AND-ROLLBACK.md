# Release and rollback

Two repos: **Reference Copy** (sources, scripts, receipts) and **Download Copy** (the sealed `dist/` files and `manifests/tools.json`). Never edit the Download Copy by hand: scripts write it.

## 1. Build order (T26)

One command does it in the right order:

```bash
python -I scripts/build_all.py --dist-repo ../HelperCove.com-Download-Copy
```

0. `fill_receipt_headers.py` copies each receipt into the audit header of its page.
1. `build_and_stamp.py` writes the final manifest (`manifests/tools.json` in both repos; statuses come from receipts).
2. `generate_status_report.py` writes `src/status.html` from that manifest.
   Then `generate_home_sizes.py` fills the download sizes on the home page.
3. `generate_category_pages.py` writes the 9 category pages from the home page groups (a page whose tool list did not change keeps its date).
4. `generate_readme_counts.py` fills the numbers marked `<!--hc:key-->n<!--/hc-->` in `README.md`. Never type those numbers by hand.
5. `build_and_stamp.py` runs again so the pages from steps 2 to 4 are stamped into `dist/` (repeats until no source file changes).
6. `build_and_stamp.py --verify`, then `check_build_consistency.py` (status page, category pages, home count, README and manifests agree). `check_site_quality.py` runs between them (titles, descriptions, links, redirects, headers).

The older single commands still work. Run them in this order if you do not use `build_all.py`: `build_and_stamp.py`, `generate_status_report.py`, `generate_category_pages.py`, `generate_readme_counts.py`, `build_and_stamp.py`, `build_and_stamp.py --verify`.

## 2. Deploy build and signed release manifest (T22)

```bash
python -I scripts/build_deploy.py --dist-repo ../HelperCove.com-Download-Copy --out <empty folder> [--staging] [--sign-key <key file>] [--release-id rel-YYYYMMDD-N]
python -I scripts/verify_release_manifest.py <deploy folder> --pubkey manifests/release-signing.pub
```

`release-manifest.json` lists every published file: hosted pages (hash of the hosted bytes), `dist/` downloads (hash of the sealed file, plus the stamp from `tools.json`), models, `sw.js`, `_headers`, `_redirects`, icons, `manifest.json`, `release.json`. It also holds each tool's status and CSP profile and the release ID. `release-manifest.sig` holds the signature.

- **Signed (Ed25519, no pip packages).** The owner makes a key once: `python -I scripts/release_manifest.py keygen --out <path OUTSIDE the repo>` (for example in a password manager folder). The script refuses a path inside the repo. Commit only the printed public key as `manifests/release-signing.pub` (and set it as the Download Copy repo variable `RELEASE_PUBKEY`). Sign with `--sign-key <path>` or the environment variable `HC_RELEASE_SIGNING_KEY`. Never commit the private key.
- **Hash-only (no key yet).** The build prints a warning and writes `"alg": "none"`. `verify_release_manifest.py` then fails unless you add `--allow-unsigned`. This catches a changed or missing file. It does not prove who published, and someone who can rewrite the folder can rewrite the manifest too.
- `build_deploy.py --require-signature` fails if no key is set. Use it for production once the key exists.
- Verification fails on: a changed, missing or extra file; a download whose stamp does not match its body or `tools.json`; a manifest changed after signing; a signature by a key other than the pinned one; an unsigned manifest (unless allowed).

## 3. Tags and the Download Copy

Release ID = git tag, in **both** repos, same name. Use the ID from `release.json` (default `rel-<12 hex of the file hashes>`), or pass your own with `--release-id` (for example `rel-20261230-1`) and use that for both tags.

Publish steps (owner, one release at a time):

1. Reference Copy: merge the PR, `git switch main && git pull`.
2. `python -I scripts/build_all.py`, then a **production** `build_deploy.py` into an empty folder with `--sign-key` and `--release-id rel-…`; run `verify_release_manifest.py` on it.
3. Download Copy: copy `release-manifest.json` and `release-manifest.sig` from the deploy folder into `release/`. Commit `dist/`, `manifests/` and `release/` in one commit. (The `dist/` files come from step 2's `build_and_stamp.py`; do not edit them.)
4. Tag both repos with the same ID and push: `git tag rel-… && git push origin rel-…` (Reference first, then Download). The Download Copy CI checks that the tag equals the release ID in `release/release-manifest.json`.
5. Publish the deploy folder to Cloudflare Pages. An upload made through the API must send `_headers` and `_redirects` as form fields of the deployment, not as files: sent as files they are only published as text and do nothing. Check after publishing: `https://helpercove.com/_headers` must answer 404, and an old address such as `/money-and-insurance/` must redirect.

## 4. Protect `main` in both repos (owner; GitHub settings)

For each of `HelperCove/HelperCove.com-Reference-Copy` and `HelperCove/HelperCove.com-Download-Copy`:

1. Settings, Branches, **Add branch ruleset** (or classic protection rule) for `main`.
2. Turn on: Require a pull request before merging (1 approval; dismiss stale approvals); Require status checks to pass, with the check named **`build-and-verify`** (Reference) or **`verify`** (Download) and "Require branches to be up to date"; Block force pushes; Restrict deletions; Require linear history (optional).
3. Do not add bypass actors, or add only the owner account.
4. Settings, Tags (Rulesets, target tags `rel-*`): block deletion and updates so a published release ID cannot move.
5. Download Copy: add the Actions variable `RELEASE_PUBKEY` (the 64-hex public key).

## 5. Rollback

A bad publish means `dist/` in the Download Copy, or the live site, no longer matches the last good release.

1. Find the last good tag: `git tag --list 'rel-*' --sort=-creatordate` (Download Copy).
2. Verify it before you use it, on a clean checkout: `git switch --detach rel-…` then
   `python -I scripts/verify_release_manifest.py --dist-repo . --manifest release/release-manifest.json --pubkey <public key>` (run from the Reference Copy folder with `--dist-repo` pointing at the Download Copy). It must print `[OK]`.
3. Re-publish that tag: redeploy the matching Reference tag's deploy build to Cloudflare Pages (or promote the previous Pages deployment in the dashboard). For the repo itself, add a revert commit on `main` (`git revert <bad commit>`; never force-push) and tag it with a **new** ID. Do not move or delete the old tag.
4. Run the Download Copy workflow on `main`; it must pass. Check `https://helpercove.com/release.json` shows the rolled-back release ID.

Local rehearsal (no network): `python -I scripts/test_release_manifest.py` builds release 1 and 2 in a temp repo, hand-edits a download (verify fails), checks out release 1 again (verify passes). Output is kept in `reports/review/fix-T28.md`.
