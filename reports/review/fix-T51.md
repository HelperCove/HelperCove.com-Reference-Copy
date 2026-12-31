# fix-T51: README and counts

Task: T51 - README and counts. Both say 122 tools; the README claims 122/122 passing. Generate counts from the manifest. [HC-006, H7, I06, AUD-03, M8]

## State found
- Reference `README.md`: numbers already generated between `<!--hc:key-->` markers by `scripts/generate_readme_counts.py` (T26); `check_build_consistency.py` fails on stale counts. No typed "122" was left; verified with `grep`.
- Download Copy `README.md`: still typed: "**122 tool pages and 16 site pages**", badge `tools-122%20published`, "Security profiles: 105 pages are **P0** ... 15 **P2** ... 2 **P1**. All 122 tools show `PASSING` status."

## What changed
- `scripts/generate_readme_counts.py`:
  - `facts()` now also gives `site_pages` (src pages that are not tools or templates) and `pages`.
  - New `render_dl()`: rewrites the typed Download Copy README counts from the same facts (tool pages + site pages, badge count, P0/P2/P1 counts, and the PASSING sentence, which says `N` tools show `PASSING` and `M` are `BUILT-NOT-SIGNED` when any are unsigned instead of "All"). It fails when a count pattern is not found.
  - `--check` checks both READMEs when the sibling Download Copy repo is present (or `HC_DL_README` points to another path); the Reference Copy CI workspace has no sibling, so it is skipped there and only the Reference README is checked.
- Reference `README.md`: numbers remain marker-driven; the Download Copy README is now updated by the script (not by hand): 138 tool pages and 16 site pages, badge 138, P0 118 / P2 18 / P1 2, "All 138 tools show `PASSING` status".

## Check
- `python -I scripts/generate_readme_counts.py --check`: exit 0, prints the facts and "and the Download Copy README".
- Typed counts grep on both READMEs: only generated text or structural words remain (e.g. "9 category pages").
- `python -I scripts/check_build_consistency.py --dist-repo ../HelperCove.com-Download-Copy --strict-home`: exit 0.
- Gate output: `reports/review/fix-T50-T53-gate.txt`.

## Note for the owner
- The Download Copy `README.md` change is in the Download Copy working tree; commit it at the next publish (it is written by the script, not by hand).
