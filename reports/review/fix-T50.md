# fix-T50: status page

Task: T50 - Status page. All 138 download links break in a saved copy (dist/dist/...). Pin source links to a commit, keep PENDING_STAMP literal in the instructions, and fix the hash-check steps. [DX D-02, L4, HC-011, L3, CL]

## What changed
- `scripts/generate_status_report.py` (and the generated `src/status.html`):
  - **Download links.** Was `href="dist/<slug>.html"` (broke as `dist/dist/...` in the Download Copy / a saved copy; on the live site it only worked because `status.html` sits at the site root). Now `href="<slug>.html" download="helpercove-<slug>.html"` with `class="pill"`: a sibling link next to the tool file, so it works in the Download Copy and in any saved copy. The hosted page is rewritten to `/dist/<slug>.html` by `scripts/build_deploy.py` (its existing `PIN_RE` rule for tool pages now also matches the status page). Checked end to end by building the deploy into a temp folder.
  - **Source and Ledger links pinned.** New `manifests/source-commit.txt` (holds commit `219d0c5594...`, this repo's SHA-256 git object id). The generator reads it and builds `.../blob/<commit>/src/...` and `.../blob/<commit>/audit/...`. Never `main`. The generator fails if the file is missing or is not a commit hash. The value is a file (not `git rev-parse`) so local and CI builds produce the same links and `compare_dist` sees no drift.
  - **Hash-check steps.** Replaced the one-line note with "How to check a download (hash steps)": find the `SHA-256 (dist):` line, replace only the 64 hex with `PENDING&#95;STAMP`, save a copy, run `certutil -hashfile` / `shasum -a 256` / `sha256sum`, compare with the table, or run `--verify`. The literal is written as `PENDING&#95;STAMP` in the HTML so the stamp replacer cannot match it; the built page has no literal `PENDING_STAMP`.
- `scripts/test_T50_status_page.py` (new): checks the built status page has no `dist/dist` or `dist/...` download link, every Download and tool link target exists in `dist/`, every Source/Ledger link is pinned to the commit in `manifests/source-commit.txt` (no `/blob/main/`), the hash steps use `PENDING&#95;STAMP`, the built page contains no literal `PENDING_STAMP`, `src/status.html` has exactly one stamp field, and the hosted deploy (built into a temp folder) has all 138 links as `/dist/<slug>.html` with existing targets.
- README (test list, pinned-link note) and CI workflow (runs the new test against the fresh CI build `built-download-copy`).

## Check
- `python -I scripts/build_all.py --strict-home`: exit 0 (138 in manifest, 138 listed, 138 PASSING; status page regenerated).
- `python -I scripts/test_T50_status_page.py`: exit 0 (saved-copy links, pinned links, hash steps, hosted /dist/ links).
- Gate output: `reports/review/fix-T50-T53-gate.txt`.

## Notes
- `manifests/source-commit.txt` should be updated to the published commit at each publish (or left as is; links stay valid). Compare/CI builds use the same file, so there is no drift.
- The status page download link now carries `class="pill"`: on the status page no `.pill` CSS rule is defined, so it renders as the same plain text link; on the hosted deploy it gets the tool-page pill style from the site CSS block? (it keeps the page's own CSS; the class is only used as the rewrite marker and matches the link style of tool pages).
