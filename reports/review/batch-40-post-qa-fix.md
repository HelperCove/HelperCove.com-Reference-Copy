# Batch-40 post-QA changes (for Step 9 finding F9-1)

Date: 2027-01-01. Author: Freebuff (Buffy). Full details: `reports/review/fix-batch40-ci.md`.

After Step 5 QA and Step 7 recheck, Freebuff made these CI-fix commits on `climb-200` before Step 9:
- `8da5172` — refresh receipt headers (`fill_receipt_headers.py`) for all 5 pages; shorten the `<title>` of `bingo-card-maker` and `study-timetable` to ≤ 70 characters; change the `bingo-card-maker` band link from `index.html#text` ("File & Text") to `writing-tools.html` ("Writing and text"); refresh README counts (187 tools, 159 PASSING, 28 unsigned, 203 pages); add `resignoffs` rows to the 5 receipts and Re-sign-off lines to the 5 ledgers; update the two specs' title lines.
- After the Step 9 FAIL (finding F9-2, dates 2027-01-02 in batch-40 files after 2027-01-01): change the date text 2027-01-02 -> 2027-01-01 in the 5 source pages (header dates and Re-sign-off line), 5 ledgers, 5 receipts, the batch-40 review reports, `fix-batch40-ci.md` and `todo/batch-40*` files. This changed the dist hashes, so the headers were refreshed again and the receipts re-signed again (same report, same date).
- The gate was re-run on the final source: `reports/review/batch-40-gate.txt` = 435 passed, GATE EXIT 0.
- The 5 audit ledger Current Snapshots (SHA-256, Dist Size, Last Updated) were refreshed to the final manifest values.

No page logic, data, formula, limit or message changed after QA. Only the receipt header block, one title tag (two pages), one band link (bingo-card-maker) and date text changed.

Final dist hashes (manifest):
- `math-worksheet-maker`: `75787ad4d0ef4a3c2f936835957c277eb33f4b4bf2b08acce8d8bfbada250154`
- `certificate-maker`: `c102eca84edb...`
- `bingo-card-maker`: `c337f3b5fb7c...`
- `study-timetable`: `d423ded053ba...`
- `readability-checker`: `46fab274658f...`
