# sign-pdf — Step 3 REVIEWER (BLIND_AUDIT) — Claude Sonnet — 2026-12-27
Read: engine-boot L1014-1060, file-load L1596-1716, export-pdf/summary L2501-2596, events-upload L2736-2815, CSP/head grep, ledger head. Written before opening sign-pdf-security.md.

Checked: CSP meta (L25) is the P2 line (connect-src 'none', worker-src blob:, media-src blob:). No localStorage/sessionStorage/fetch/XHR in page code; only external URLs are the 2 footer links (rel noopener) and licence comments. No innerHTML/outerHTML/document.write/eval/new Function hits in page code (vendor blobs are long omitted lines, not page code). No shadows, gradients, web fonts in page CSS (grep).
Not run: browser checks (theme, 320/768/1280, file://), so Design B contrast/scroll stay UNVERIFIED.

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | build report tag table | Line numbers are about 7 lines low vs the file: [SECURITY]/[LIMIT] PDF open table L1638-1641, file has L1631-1634; export-pdf table L2509/2510, file L2502/2503; upload table L2744/2745, file L2737/2738. Table is the builder's report (not editable here). | Note in fixes report; Step 5 should use [SEC:] anchors, not table lines | Accepted |
| L3-2 | Low | [SEC:events-upload] L2774 | Pixel-limit refusal sets the global status to MSG.draw.imageTooBig (size text) instead of a pixel-specific status message. Cosmetic wording. | none; behaviour is safe and shown | Accepted |

No High or Medium findings from the blind pass.
