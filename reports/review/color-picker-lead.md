# Lead review — color-picker (batch-11, Step 3 REVIEWER / BLIND_AUDIT)

Reviewer: Claude Sonnet, 2026-12-26. Written before opening the security report.
Read: build report, `[SEC:]` grep (34 anchors, matches the tag table), blocks file-check (562-583), copy (1060-1106), pick (1341-1363), file-load (1365-1487), export (1538-1564), CSP line 27.

## Checks
- Tag table lists all 34 `[SEC:]` anchors; line numbers match.
- CSP equals P0 exactly (connect-src 'none'). No innerHTML/outerHTML/eval/new Function/storage/fetch in the page.
- File check runs before decode: empty, SVG, HEIC/HEIF, MIME list, extension fallback. Pixel guard runs after `onload`, before canvas work.
- Pick reads one pixel from natural coords inside try/catch. Download name is the fixed constant `DOWNLOAD_NAME`.
- Object URLs are revoked on stale load, failed dimension check, clear and replace.
- Not run in this step: browser, contrast and 320/768/1280 checks (the builder reports them as passing).

## Findings
None at High or Medium.

| ID | Sev | Anchor + line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:file-check] 573 | A file with size 0 is rejected, but no cap on compressed bytes (builder [DECISION], live parity). | None needed; pixel guard bounds canvas work. | Accepted |
