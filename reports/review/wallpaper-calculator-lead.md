# Lead review — wallpaper-calculator (Step 3 REVIEWER / BLIND_AUDIT, Claude Sonnet, 2026-12-29)

Scope: brief, build report, spec, page blocks 257-450 (constants, parse, cut, compute, format, summary), CSP/sink grep. Security report not opened while writing this.

Checks
- Anchors: all 9 `[SEC:]` anchors match the build tag table (257, 306, 325, 339, 394, 433, 457, 792, 841). Table is true.
- CSP is exact P0 (connect-src 'none'); no innerHTML/outerHTML/document.write/eval/new Function/storage/fetch found.
- Formulas, EPS handling, defaults, limits, MSG text, SEO title/description match the spec. Test cases 1-10 agree by reading the code.
- Hue `hue-home` is a logged [DECISION]; body class and CSS rule exist.
- Browser checks (Design B, contrast, 320/768/1280, file://) not run here; the builder's Chromium run is the only evidence.

Findings
| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:format-number] 403-407 | `n + Number.EPSILON` does not make rounding half-up for values above about 4 (for example 1.005-style products drift), so shown area/cost can be off by 0.01. | Round via `Number(n.toPrecision(15))` before scaling. | Open |
| L3-2 | Med | [SEC:compute] 376-384 | Tiny repeat (for example 1e-320) makes height/repeat Infinity, cut length Infinity and a false "shorter than one drop (∞ in)" error; a huge price times rolls can reach Infinity and show "∞". | Return the number error when cut length or cost is not finite. | Open |
| L3-3 | Low | MSG block 290-304 | None found; all text is in MSG. | — | Accepted |
