# electricity-cost-calculator — Step 3 lead review (Claude Sonnet, 2026-12-30, batch-30)

Blind pass: written before opening the security report. Read: brief, spec, build report, page lines 270-594 (Zone 3), SEC anchor list, sink/CSP grep. No browser run; Design B and 320/768/1280 px not re-checked here.

## Checks
- Tag table lists all 18 `[SEC:]` anchors found by Grep; line numbers match the page.
- CSP meta equals P0 (`connect-src 'none'`); grep finds no innerHTML, outerHTML, document.write, eval, new Function, storage, fetch, XHR; only links are the two GitHub footer links.
- LIMITS, PRESETS (12), DEFAULTS, MSG match the spec. Formula, month x days, year = month x 12 match. Cases 1-7 and 9 trace correctly by hand; case 10 errors all fire.
- SEO title matches spec text from the build report; FAQ and meta text not re-read.

## Findings
| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:compute] 519-521, [SEC:rounding] 410 | Cost is a binary float product (kWh x price) rounded from its shortest decimal text, so a true half-cent can land just under .005 and round down. | Compute cost from exact decimal integers (scaled BigInt) before rounding. | Fixed |
| L3-2 | Low | [SEC:parse-number] 377 | 4-decimal cap on power and price is narrower than the spec text (spec states ranges, not a decimal cap). Marked [DECISION] in source. | Same as S2-2 below; fixed there. | Fixed |

## Merge with security report (read after the lead findings above)
- S2-1 (Med) confirms L3-1 (100 W, 1 h, $0.35 gives 0.034999... shown $0.03, spec needs $0.04). Fixed: exact BigInt maths in [SEC:exact-math] and [SEC:compute].
- S2-2 (Med) confirms L3-2. Fixed: power/price decimal cap removed; hours keep 2 dp; new INPUT_MAX_CHARS 24 length cap.
- L3-1 and L3-2 close with S2-1 and S2-2. No browser or Node re-run in this session (Bash was off); the new maths is checked by hand only.
