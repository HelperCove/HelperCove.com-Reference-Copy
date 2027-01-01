# Batch-36 CI fixes (PR #32)

Date: 2027-01-01. Agent: Freebuff (Buffy).

Batch-36 pages: `cooking-converter`, `meal-planner`, `blood-pressure-log`, `pace-calculator`, `home-affordability-calculator`.

## CI run 53166554811 (Step 8) — failed

- Fail: `README.md` counts are stale (`scripts/check_build_consistency.py`).
- Fix: `python -I scripts/generate_readme_counts.py` (commit `92a2971`).

## CI run 53170509312 (after count fix) — failed

- Fail: `site quality: 187 pages, 264 redirects, 5 problem(s)` — audit receipt headers in `src/<slug>.html` did not match `reports/<slug>.json` for all 5 pages.
- Fix: `python -I scripts/fill_receipt_headers.py` (5 headers updated), then rebuild with `python -I scripts/build_and_stamp.py`.

## Receipt re-sign (sha256_dist refresh)

The rebuilt pages moved the dist hash. `reports/<slug>.json` is updated with a `resignoffs` row (previous hash, new hash, reason, this report). Each `audit/<slug>/AUDIT.md` gets a Re-sign-off line. Status stays `BUILT-NOT-SIGNED` (set by `build_and_stamp.py`). Final sign-off is still pending.

## Checks

- `fill_receipt_headers.py --check`: OK
- `check_site_quality.py`: OK
- `test_T42_accessibility.py`: OK
- `build_and_stamp.py --verify`: OK
