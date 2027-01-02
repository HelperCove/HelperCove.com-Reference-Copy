# batch-42 CI fix (Step 8)

- PR #39 CI run 53320727636 failed: README.md counts stale after the 5 batch-42 pages were added.
- Fix by Buffy: ran scripts/generate_readme_counts.py, scripts/build_and_stamp.py and scripts/fill_receipt_headers.py; re-signed the 5 receipts (sha256_dist updated to the stamped dist hash) with a resignoff row and audit re-sign-off line.
- No source content changed by hand; checks after the fix: receipt headers match, site quality 0 problems, README counts match, verify OK.
