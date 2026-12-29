# Fixes — url-encoder-decoder (batch-10 Step 3 FIXER), Claude Sonnet, 2026-12-26

- S2-1 | Fixed | `buildSummary` ([SEC:export-text]) now returns text unchanged up to MAX_DOWNLOAD_CHARS - 1 and otherwise cuts so text + "\n" + marker + the final newline added by `handleDownload` stays within MAX_DOWNLOAD_CHARS. Checked by reading the code; not run.
- L3-1 | Accepted | Sync revoke after click kept; no failure seen, deferral is untested.
- L3-2 | Accepted | Escape clears by design (live and template parity).
- L3-3 | Accepted | Focus move on the fallback copy path is cosmetic.
- Tag table: the build report lists tags, not all 21 anchors; the page has all 21 and they match its lines within one or two. No shared-file change needed.
- Not verified: contrast, 320/768/1280 px layout and file:// behavior (no browser run in this step).
