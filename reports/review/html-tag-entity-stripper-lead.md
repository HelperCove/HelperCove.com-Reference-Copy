# Lead review (Step 3 REVIEWER, BLIND_AUDIT) — html-tag-entity-stripper, batch-20

Read: all of Zone 3 and Zone 4 (lines 205-986), `[SEC:` Grep (26 anchors, matches the build report count), markup lines 127-170 by Grep. Security report not opened yet.
Notes check: JSDoc present on every function read; tag-table line numbers (335, 525, 544, 746, 208, 218, 636, 872) match the code; anchors match the blocks.
Not run: no browser or shell in this session (Bash disabled); Design B contrast, 320/768/1280 px and file:// checks rely on the Step 1 smoke (81 pass) and were not re-verified.

No High or Medium findings.

| ID | Sev | Anchor + line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:strip-parse] 526 | The `<noscript ...>[\s\S]*?</noscript>` pre-pass scans to the end of input for every unclosed `<noscript`. Many unclosed tags in a 2 MB paste can freeze the tab (self-inflicted only, no network). Same pattern at [SEC:fallback-strip] 547. | Would need a different noscript strategy; no safe one-line fix. | Open (accept) |
| L3-2 | Low | [SEC:events-reset] 900 | Escape anywhere on the page clears input with no undo, so a stray Escape loses a long paste. Documented [DECISION] copied from the template. | None. | Open (accept) |
| L3-3 | Low | [SEC:ui-messages] 686 | Stats text reads "1 lines" for a single line. MSG keeps the fixed " lines" suffix. | Would change MSG and a tested string; leave. | Open (accept) |

Merge (after security report opened): S2-1 (Med, quadratic noscript/comment/skip-tag regex, L526 and L546-547) is the same defect as L3-1; severity raised to Med, one fix covers both. Security's note that the build table omits some anchors is true; the 26 anchors were all found by Grep.

Rubric rows 1-7: no failure found by reading. Inputs are never evaluated; output reaches the page only through textarea.value and textContent; no storage, network, eval or innerHTML in the blocks read.
