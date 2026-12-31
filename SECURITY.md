# Security policy

## Report a vulnerability

Send a private email to **hello@helpercove.com** with "Security" in the subject line. Do not open a public GitHub issue for a security problem.

Please include:
- the tool slug or the file name (for example `merge-pdf` or `scripts/build_deploy.py`);
- the browser and version, or the script command you ran;
- the steps to reproduce;
- what you saw and what you expected.

**Do not send private files, passwords, personal data, or the contents of real documents.** Use a small made-up example or a synthetic file. If a file is needed, describe how to make a harmless test file instead.

## What is in scope

- The tool pages in `src/` and their built copies in the Download Copy repo (script injection, XSS, data leaving the device, unsafe file parsing).
- The build and release scripts in `scripts/` (stamp, receipt, release manifest, deploy builder).
- The CI workflows and the GitHub settings that protect `main` and `rel-*` tags.

## What is not in scope

- Anything that needs an account, a server, or a network upload: HelperCove tools run fully in the browser and upload nothing.
- Reports that only use online scanners with no reproduction steps.
- Problems in third-party libraries that are already known upstream (tell us anyway; we track updates).

## How HelperCove reduces risk

- Every page carries a strict Content Security Policy; most pages block every network connection (`connect-src 'none'`).
- Every download has a SHA-256 stamp that matches `manifests/tools.json`; `--verify` checks all files.
- Releases can be signed with an Ed25519 key (`scripts/release_manifest.py`); the public key is pinned in the Download Copy Actions variable `RELEASE_PUBKEY`.
- `main` in both repos requires a pull request and a passing CI check; `rel-*` tags cannot be deleted or moved.
- No tool runs a server. There is no database and no user data store to leak.

## Our response

This is a volunteer project funded by donations. We read every report and reply when we can. We do not pay a bug bounty. If you report in good faith and do not access other people's data or break the live site, we will not take action against you.

## More detail

- Security and CSP design: `docs/SECURITY_AND_CSP.md`
- Release, rollback and keys: `docs/RELEASE-AND-ROLLBACK.md`
- Licence and third-party components: `LICENSE`, `THIRD-PARTY-NOTICES.md`
