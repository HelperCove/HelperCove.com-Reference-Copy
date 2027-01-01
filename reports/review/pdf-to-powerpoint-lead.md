# PDF to PowerPoint — lead review (Step 3 REVIEWER / BLIND_AUDIT, Claude Sonnet 5.5, 2027-01-01)

Read: brief, spec, build report, Zone 3 (lines 436-800), Zone 4 blocks file-load, limit, render-queue, cancel, reset, events. Security report not opened yet when this was written.

Spec match (Zone 3): messages, parsePageRange cases 1-3, slideLayout, imagePlacement, renderScale, estimate, deckLimit, notes cleaning, filename, SEO title/description, CSP P2 line: all match by reading. Library blocks not read.

| ID | Sev | Where | Problem | Fix | Status |
| :-- | :-: | :-- | :-- | :-- | :-- |
| L3-1 | Med | [SEC:file-load] 1003, [SEC:events-file] 1463 | Drop (or picker) of a new PDF while a conversion runs: handleFile bumps `state.gen`, so convert()'s `finally` (guarded by `gen === state.gen`) never clears `state.converting`. Convert stays disabled (updateLimit keeps `runBtn.disabled = state.converting`), Cancel stays enabled, until Reset. | In handleFile, when a conversion is running, cancel its render task, set `cancel` true, `converting` false, Cancel disabled, before loading the new file. | Fixed (= S2-3) |
| L3-2 | Med | [SEC:limit] 1092 / [SEC:parse-range] 580 | A huge range such as `1-1000000` on a big total builds a full page array before the 100-page cap applies (selection memory/time). | Stop a range expansion once the unique count passes MAX_PAGES + 1; deckLimit still reports the cap error. | Fixed (= S2-2) |
| L3-3 | Low | build report tag table | All line numbers are 9 lines later than the file (e.g. `[SEC:messages]` 477 vs actual 468; `[SEC:web-only]` 1691 vs 1682). | Report is builder-owned; not edited. | Accepted (= S2-4) |

Merged from security report: S2-1 Med (cleanNotes regex is quadratic on long space runs) is new and Fixed; S2-2, S2-3, S2-4 match L3-2, L3-1, L3-3.

Not verified: Design B visuals, 320/768/1280 px, theme, saved copy (no browser run in this step); password and JPX pages.
