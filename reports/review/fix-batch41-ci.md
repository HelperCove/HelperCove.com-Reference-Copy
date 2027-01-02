# batch-41 CI fix (Step 8)

- PR #38 CI run 53299128477 failed: README.md counts stale after the 5 batch-41 pages were added (192 tools, 208 pages).
- Fix by Buffy: ran scripts/generate_readme_counts.py, scripts/build_and_stamp.py and scripts/fill_receipt_headers.py; re-signed the 5 receipts (sha256_dist updated to the stamped dist hash) with a resignoff row and audit re-sign-off line.
- No source content changed by hand; checks after the fix: receipt headers match, site quality 0 problems, README counts match, verify OK.
- Post-sign-off refresh by Buffy after Opus Step 9 PASS: filled receipt headers, stamped, re-signed the 5 receipts to the new dist hash (resignoffs row updated), refreshed README counts (169 PASSING, 23 BUILT-NOT-SIGNED) and status page. Checks: headers match, site quality 0, README counts match, verify OK, 5 receipts valid.
