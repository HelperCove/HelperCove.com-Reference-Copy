# Batch-39 CI fixes (PR #36)

Date: 2027-01-02. Agent: Freebuff (Buffy).

Batch-39 page: `motion-studio`.

## CI run 53225675447 (Step 8) — failed

- Fail 1: the audit receipt header in `src/motion-studio.html` still held the Step 1 draft ("pending") lines; QA had written the real receipt `reports/motion-studio.json`.
- Fix: `fill_receipt_headers.py` wrote the real receipt block into the header, then `build_and_stamp.py` rebuilt and stamped the page. The build moved the dist hash, so the receipt got a `resignoffs` row and the ledger a Re-sign-off line.

- Fail 2 (CI run 53226574220, Playwright `verify_fixes.spec.js`): the category link in the band (`.band a`) was under the 24 px minimum height on a phone. Added `display:inline-block;min-height:28px;line-height:28px` to `.band a`, the same as `src/template-master.html`. Then rebuilt, refreshed the header and re-signed.

## Receipt re-sign (sha256_dist refresh)

The header refresh moved the dist hash. `reports/motion-studio.json` gets a `resignoffs` row (previous hash, new hash, reason, this report). `audit/motion-studio/AUDIT.md` gets a Re-sign-off line. Status is set by `build_and_stamp.py`.

## Checks

- `fill_receipt_headers.py --check`: OK
- `check_site_quality.py`: OK
- `build_and_stamp.py --verify`: OK
- `generate_readme_counts.py --check`: OK
- `validate_receipt.py --release reports/motion-studio.json`: OK
