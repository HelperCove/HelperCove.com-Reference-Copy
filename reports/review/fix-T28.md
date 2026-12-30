# fix-T28: Download Copy checks

**Problem.** The Download Copy had only `FUNDING.yml`: no CI, no documented branch protection, tagging or rollback (DX).
**Reproduced:** yes. `ls ../HelperCove.com-Download-Copy/.github` shows only `FUNDING.yml`; no doc under docs/ or README describes tags or rollback.
**Change.**
- New `C:/HelperCoveV2/HelperCove.com-Download-Copy/.github/workflows/verify-download-copy.yml` (written only; no commit, no push, no settings change): on push/PR to main and `rel-*` tags it checks out the Reference Copy (main, or the same-named tag), runs `build_and_stamp.py --dist-repo ../download-copy --ref-root . --verify` (dist and tools.json against sources and models.json), then `verify_release_manifest.py --dist-repo ... --manifest release/release-manifest.json` (pinned key from the repo variable `RELEASE_PUBKEY`, hash-only with a warning if unset), and on a tag checks the tag equals the manifest's release ID. Pinned action SHAs, `contents: read`.
- `docs/RELEASE-AND-ROLLBACK.md` and a README section "Release and rollback": build order, key and signing, publish steps, tag both repos with the same ID, protect main, rollback.
- The release manifest has a downloads-only mode so the Download Copy can be checked without the deploy folder (`release/release-manifest.json` + `.sig` are copied in at publish time).
**Rollback rehearsal (local temp git repo, no network), from `python -I scripts/test_release_manifest.py`:**
```
[rehearsal] rel-2 published, verify: [OK] release manifest: signature and every listed file match
[rehearsal] after the bad publish, verify: [FAIL] dist/signed-one.html: size 417 differs from manifest 399
[rehearsal] rolled back to rel-1, verify: [OK] release manifest: signature and every listed file match
```
Finding from the rehearsal: with `core.autocrlf=true`, a checkout rewrote the manifest's line endings and broke the signature. Both real repos have `.gitattributes` `* -text`, which prevents it; the test repo now sets the same rule, and the doc says so.
**Real data:** `verify_release_manifest.py --dist-repo ../HelperCove.com-Download-Copy --manifest <staging deploy>/release-manifest.json --allow-unsigned` is `[OK]`; `build_and_stamp.py --dist-repo ../HelperCove.com-Download-Copy --ref-root . --verify` is `[OK] 154 pages`.

**Steps only the owner can do (GitHub settings):**
1. In both repos: Settings > Rules > Rulesets > New branch ruleset, target `main`: require a pull request (1 approval), require status check `build-and-verify` (Reference) / `verify` (Download) with up-to-date branches, block force pushes, restrict deletions. No bypass actors except the owner.
2. In both repos: new tag ruleset for `rel-*`: block deletion and updates.
3. Download Copy: Settings > Secrets and variables > Actions > Variables: add `RELEASE_PUBKEY`.
4. Once: `python -I scripts/release_manifest.py keygen --out <path outside the repo>`; commit the printed public key as `manifests/release-signing.pub` in the Reference Copy; use `--sign-key` on production deploy builds.
5. Commit the new workflow in the Download Copy (it is written but uncommitted there), and the new files here (package.json, package-lock.json, scripts, docs).
6. First tags (same ID in both repos) at the next publish.
**Gate:** all five exit 0. **Files:** Download Copy `.github/workflows/verify-download-copy.yml` (new); docs/RELEASE-AND-ROLLBACK.md (new); README.md.
