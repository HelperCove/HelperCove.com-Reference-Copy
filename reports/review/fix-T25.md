# fix-T25 - Clean builds

**Problem.** A removed tool or old file could stay in `dist/`, in `tools.json`, or in the publish folder; gzip and tool versions were not pinned (HC-003, HC-012, M3, DX R-05).
Reproduced (temp dist repo with `removed-tool.html` and `models/ghost/a.bin`, old behaviour = `--no-clean`): build prints 139 OK, `removed-tool.html` stays in dist, and `--verify` then fails on both files. `build_deploy.py --out <non-empty>` copied over whatever was there (`copytree` into an existing folder also threw for `dist/`).
Also found: gzip default level is 6 on this Python 3.15 (zlib-ng) and 9 on older ones, so `size_gzip_bytes` changed with the machine.

**Rules chosen.**
- `build_and_stamp.py`: by default dist ends up with exactly what `src/` builds. Files with no source (pages, stray model files, empty folders) and `tools.json` entries with no `src/<slug>.html` are removed, each logged as `[CLEAN]`. `--no-clean` keeps them (then `--verify` flags them).
- `build_deploy.py`: `--out` must be missing or empty, else `[FAIL] --out is not empty`. `--clean` empties it first, only if it holds `release.json` from an earlier deploy build and is not the dist repo, this repo or the cwd (or a parent of them). Runs after the release gate, so a blocked release still writes nothing.
- gzip: `GZIP_LEVEL = 9`, `mtime=0`, one helper `gzip_size()` used by build and verify. New values in tools.json (all 138 `size_gzip_bytes` changed; nothing else).
- Versions: CI pinned to Python 3.12.8, Node 20.18.0, `@playwright/test@1.66.1`; `.python-version`, `.nvmrc`, `requirements.txt` (stdlib only). CI now runs `-I` on the build step (AUD-07) and the five script test files. `package.json` is git-ignored in this repo, so the Playwright pin lives in the workflow.
- README "Build and test" lists all rules.

**After.** Same temp repo, default build: `[CLEAN] dist/models/ghost/a.bin removed`, `[CLEAN] dist/removed-tool.html removed`, `--verify` -> OK.

**Tests.** `scripts/test_clean_builds.py` (7 cases): prune removes only files without source and empty folders; gzip size pinned; empty `--out` fine; non-empty `--out` refused and untouched; `--clean` without release.json refused; `--clean` over a previous build drops leftovers; `--clean` on the dist repo refused. All pass.

**Gate.** All steps exit 0.

**Files.** scripts/build_and_stamp.py, scripts/build_deploy.py, scripts/test_clean_builds.py (new), .github/workflows/audit-and-build.yml, README.md, .python-version, .nvmrc, requirements.txt (new).
