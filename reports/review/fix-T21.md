# fix-T21 - Strict verifier

**Problem.** `build_and_stamp.py --verify` passed an empty folder (HC-002, HC-015, HC-020, AUD-04, M4, DX R-01).
Reproduced before the change:

```
$ mkdir -p /tmp/empty21b/dist
$ python -I scripts/build_and_stamp.py --dist-repo /tmp/empty21b --verify ; echo exit=$?
exit=0
$ python -I scripts/build_and_stamp.py --dist-repo /tmp/empty21 --verify   # no dist folder at all
FileNotFoundError: ... empty21\dist      exit=1 (traceback)
```

**Cause.** `verify()` only looked at the stamp inside each `dist/*.html` it found. Nothing was compared with `tools.json`, `models.json` or `src/`, and an empty folder had nothing to fail.

**Change** (`scripts/build_and_stamp.py`). `verify_problems()` returns every problem; `verify()` prints them and exits 1. It fails on: missing/empty dist; missing tool or site page; any extra file that is not a source page or a listed model file (html, other files, model strays); stamp not matching body; hash, `size_raw_bytes`, `size_gzip_bytes`, `csp_profile` (read from the CSP in the file), models list different from tools.json; model file size or SHA-256 different from models.json; missing/empty licence file or licence not on the OK list; Reference vs Download `tools.json` drift. Field checks use the Download manifest (the one shipped with dist); drift is reported on its own. New `--ref-root` option (default: this repo).

**Decision for the owner.** gzip size allows 3%: this machine (Python 3.15, zlib-ng, default level 6) and CI (zlib) give different bytes at the same level. Hash and raw size are exact. Pinning is in fix-T25.

**Tests.** `scripts/test_verify_strict.py`, 18 cases on a temp copy of the real Download Copy (hard links, never touches the real one): valid copy passes; missing dist, empty dist, empty folder, missing tool file, extra html, extra non-html, extra model file, body changed without restamp, restamped page with different hash, raw size, gzip size, csp_profile, models list, model file hash, model file size, missing licence, manifest drift - each exits 1 with the matching message. Result: `Ran 18 tests ... OK` (see gate file).
After the change: empty dist -> `[FAIL] dist folder is empty`, exit 1; missing dist -> `[FAIL] dist folder missing`, exit 1; real build -> `[OK] verify: 154 pages, ...`, exit 0.

**Gate.** All steps exit 0 (reports/review/fix-T21-T25-gate.txt).

**Files.** scripts/build_and_stamp.py, scripts/test_verify_strict.py (new), README.md, .github/workflows/audit-and-build.yml.
