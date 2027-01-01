# Batch-37 CI fixes (PR #33)

Date: 2027-01-01. Agent: Freebuff (Buffy).

Batch-37 pages: `mortgage-payoff-calculator`, `savings-goal-calculator`, `net-worth-tracker`, `break-even-calculator`, `time-zone-converter`.

## CI run 53191289429 (Step 8) — failed

- Fail 1: `README.md` counts are stale; run `python -I scripts/generate_readme_counts.py`.
- Fail 2 (found at the same time): audit receipt headers in `src/<slug>.html` did not match `reports/<slug>.json` for all 5 pages (`check_site_quality.py`).
- Fix: `generate_readme_counts.py`, then `fill_receipt_headers.py`, then rebuild with `build_and_stamp.py`.

## Receipt re-sign (sha256_dist refresh)

The header refresh moved the dist hash. `reports/<slug>.json` gets a `resignoffs` row (previous hash, new hash, reason, this report). Each `audit/<slug>/AUDIT.md` gets a Re-sign-off line. Status is set by `build_and_stamp.py`.

## Checks

- `fill_receipt_headers.py --check`: OK
- `check_site_quality.py`: OK
- `test_T42_accessibility.py`: OK
- `build_and_stamp.py --verify`: OK
- `generate_readme_counts.py --check`: OK
