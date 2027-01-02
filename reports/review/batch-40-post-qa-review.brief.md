# Post-QA fix review — batch-40 (Step 9 finding F9-1)

You are an independent reviewer (not Freebuff, not the page builder). Claude Opus Step 9 found F9-1 (Med, process): after Step 5 QA and Step 7 recheck, Freebuff edited the 5 batch-40 source pages in the batch-40 CI fix (commit 8da5172) and again to fix the ledger date (2027-01-01). The gate was re-run on the final source (reports/review/batch-40-gate.txt, 435 passed, GATE EXIT 0). Your job: confirm the post-QA source changes are correct and safe, and write the report.

Pages (all CSP P0, no AI, no storage, no network, no live copy):
- `math-worksheet-maker`
- `certificate-maker`
- `bingo-card-maker`
- `study-timetable`
- `readability-checker`

Read:
- `reports/review/batch-40-post-qa-fix.md` (the CI-fix change list made by Freebuff; also `reports/review/fix-batch40-ci.md`)
- `reports/review/batch-40-gate.txt` (last lines: 435 passed, GATE EXIT 0)
- `reports/review/batch-40-pr.md`
- For each page the tail of `reports/review/<slug>-security.md`, `<slug>-lead.md`, `<slug>-fixes.md`, `<slug>-qa.md`, and `audit/<slug>/AUDIT.md` (last 40 lines only)
- To see the source diff: run `git show 8da5172 --stat` and `git show 8da5172 -- src/<slug>.html`, and `git diff c531900..HEAD -- src/<slug>.html` (read-only git commands are allowed). Do not read the whole pages; inspect only the changed hunks.

Check:
1. Each change after QA is limited to: receipt header block, one `<title>` (bingo-card-maker, study-timetable), bingo-card-maker category link `index.html#text` -> `writing-tools.html` with text "Writing and text", and the date text change 2027-01-02 -> 2027-01-01. No other logic changed.
2. The new titles are ≤ 70 characters, do not say "v2", and still match the page and the spec `C:/WEBSITES/_team/specs/build/<slug>.md` (spec title lines for bingo-card-maker and study-timetable were updated).
3. The category link matches the home page section (Writing and text -> writing-tools.html).
4. CSP lines stayed exact P0, no new network/storage/script sinks.
5. Receipt header matches `reports/<slug>.json` (run `python -I scripts/fill_receipt_headers.py --check`).
6. The gate log is the latest run and ends with GATE EXIT 0 with the final source hashes.
7. Receipts validate: `python -I scripts/validate_receipt.py reports/<slug>.json` for all 5.

Write: `reports/review/batch-40-post-qa-review.md` (≤ 40 lines): date 2027-01-01, model name, a findings table (ID | Severity | Where | Problem | Fix | Status) with IDs R9-1..., and the last line `Verdict: CLEAN` or `Verdict: FAIL n`.
Do NOT edit source pages, receipts, ledgers or any other file. Do not commit or push. No network.

Reply max 3 lines: verdict, file written, blocker.
