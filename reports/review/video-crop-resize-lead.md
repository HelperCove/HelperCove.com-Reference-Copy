# Lead review — video-crop-resize (batch-35, Step 3 REVIEWER, blind)

Read: spec, build report, page lines 339-757 (constants, MSG, pure helpers), 1108-1302 (export), CSP/title/description/FAQ lines. Spec cases 1-10 run in Node on the page code (temp script, deleted): all match the spec (1919x1079 16:9 gives 1918x1078 at x1,y1; 454x810 at x493; 606x1080 scale 1; 480x480; file name 20261222). Case 11 (browser export) and Design B visual checks (contrast, 320/768/1280, file://) were not run here: no browser.

CSP is P0 (connect-src 'none'). No innerHTML/outerHTML/document.write/eval/new Function/storage/fetch/XHR found by Grep. SEO title, description and 3 FAQs match the spec word for word. MSG holds the spec limit messages. The tag table lists every [SEC:] anchor block it needs (23 anchors found by Grep; the table lists tags, not anchors, which is fine).

| ID | Sev | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| L3-1 | Low | [SEC:pure-helpers] 611-620 formatSizeDecimal | Values that round up at a unit edge show "1000 KB" (999999 B), "1000 B" (999.6 B), "1000 MB" (999999999 B) instead of "1 MB", "1 KB", "1 GB" | Round to 2 decimals first, then step up a unit while the rounded value is >= 1000 | Fixed |

No High or Medium findings.
