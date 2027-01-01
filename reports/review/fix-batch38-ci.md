# Batch-38 CI fixes (PR #34)

Date: 2027-01-01. Agent: Freebuff (Buffy).

Batch-38 pages: `time-card-calculator`, `calendar-maker`, `label-maker`, `chart-maker`, `quiz-maker`.

## CI run 53215078839 (Step 8) — failed

- Fail 1: `README.md` counts are stale; run `python -I scripts/generate_readme_counts.py`.
- Fail 2 (found at the same time): audit receipt headers in `src/<slug>.html` did not match `reports/<slug>.json` for all 5 pages (`check_site_quality.py`).
- Fail 3 (found by `check_site_quality.py` after the header fix): `calendar-maker`, `chart-maker` and `time-card-calculator` had a category link to a missing anchor `index.html#text`. Fixed to `writing-tools.html` ("Writing and text"), the same as other File & Text pages. Then rebuilt, refreshed headers and re-signed.
- Fix: `generate_readme_counts.py`, then `fill_receipt_headers.py`, then rebuild with `build_and_stamp.py`.

## Receipt re-sign (sha256_dist refresh)

The header refresh moved the dist hash. `reports/<slug>.json` gets a `resignoffs` row (previous hash, new hash, reason, this report). Each `audit/<slug>/AUDIT.md` gets a Re-sign-off line. Status is set by `build_and_stamp.py`.

## Checks

- `fill_receipt_headers.py --check`: OK
- `check_site_quality.py`: OK
- `test_T42_accessibility.py`: OK
- `build_and_stamp.py --verify`: OK
- `generate_readme_counts.py --check`: OK
