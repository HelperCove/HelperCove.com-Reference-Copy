# Batch-40 CI fixes (PR #37)

Date: 2027-01-01. Agent: Freebuff (Buffy).

Batch-40 pages: `math-worksheet-maker`, `certificate-maker`, `bingo-card-maker`, `study-timetable`, `readability-checker`.

## CI run 53238439720 (Step 8) — failed

- Fail 1: README counts were stale. Ran `generate_readme_counts.py` and `build_and_stamp.py` (187 tools, 159 PASSING, 28 unsigned, 203 pages).
- Fail 2: the audit receipt header in all 5 pages still held the draft ("pending") lines. Ran `fill_receipt_headers.py`, then `build_and_stamp.py`.
- Fail 3 (site quality): `bingo-card-maker` title was over 70 characters and its category link pointed to missing anchor `index.html#text`; `study-timetable` title was over 70 characters. Titles shortened (also in the two specs) and the bingo band link changed to `writing-tools.html` with text "Writing and text", as on the other writing tools.

## Receipt re-sign (sha256_dist refresh)

The header refresh and the two title fixes moved the dist hashes. Each of the 5 receipts gets a `resignoffs` row (previous hash, new hash, reason, this report). Each ledger gets a Re-sign-off line. Status is set by `build_and_stamp.py`.

## Checks

- `fill_receipt_headers.py --check`: OK
- `check_site_quality.py`: OK
- `build_and_stamp.py --verify`: OK
- `generate_readme_counts.py --check`: OK
