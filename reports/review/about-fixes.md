# About — fixes (Step 3 FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2026-12-27)
- L3-1: Fixed. Added `[SEC:heading]`, `[SEC:funding-links]`, `[SEC:licence]`, `[SEC:contact]`, `[SEC:footer]` HTML comments before their blocks in src/about.html (the build tag table lines are wrong: page had 165 lines, only `[SEC:theme]` existed). Verified by re-reading the edits; no code changed. Build report left untouched.
- L3-2 / S2-1: Fixed. Footer "Verify privacy" text no longer says "0 requests ... any tool ... Wi-Fi off"; it now says no requests after this page loads (its policy blocks network connections), files and inputs never uploaded. Verified by the edit; no "0 requests" claim about AI model loads remains.
- L3-3: Accepted (Low). Status page wording covers size, status and SHA-256; claim is true.
Not run: browser or gate (per brief).
