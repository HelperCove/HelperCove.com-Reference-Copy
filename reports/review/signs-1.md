# signs-1 report (2026-12-25) - design B "Signs" on templates, gopass-1 pages and homepage

Done in the Reference Copy; no commit, push or deploy. Build and Playwright checks run on the final files.

## What changed
- `src/template-master.html`, `src/template-ai.html`: shared CSS block (byte-identical to the todo), design B shell (skip link, header brand + "All tools" nav + `#themeBtn`, category band, `.stage`/`.controls`, `.keep` with Download + Inspect Annotated Source + static version line, footer "View Audit Ledger" + two closed panels). Placeholders `{{TOOL_NAME}}`, `{{TOOL_SLUG}}`, `{{TOOL_SLUG_NO_AI}}`, `{{HUE}}`, `{{CATEGORY_NAME}}`, `{{TAGLINE}}` listed next to `<body class="tool hue-{{HUE}}">`. AI template: "local AI" by the H1, `.keep` offers the no-AI twin, model box is a `.controls` box with all ids kept. Zone 4 adds `[SEC:theme]` and `[SEC:web-only]`.
- `src/resize-image.html` (hue-img), `src/image-to-text.html` (hue-pdf), `src/image-to-text-ai.html` (hue-pdf), `src/audio-to-text.html` (hue-av), `src/audio-to-text-ai.html` (hue-av): shared CSS + design B shell, `.btn-main` main action, `.keep` (no-AI twin on AI pages), footer ledger link, static version line, `[SEC:theme]`, `[SEC:web-only]`. All ids, `data-*` hooks, Zone 3 logic, messages and limits kept; Zone 1 receipts and CSP lines unchanged.
- `src/index.html` (new, P0, 4 zones, Zone 1 receipt "HelperCove home", slug `index`): hero search, 3 sign pills, 3 groups with the 5 gopass-1 tools only, count, empty state, Escape clears, `/` focuses the box; footer has version line + two closed panels.
- `scripts/build_and_stamp.py`: one edit - after the dist file is written, `continue` for slug `index` so the homepage is built and stamped but not added to `tools.json`.
- `[DECISION]` homepage `data-name` adds the words "pdf document" on the two PDF-category tools, so a "pdf" search finds them. `[DECISION]` resize-image sr-only `#pageHeading` h2 replaced by `aria-label` on the workspace (`#toolCard` kept). `[DECISION]` image-to-text checkerboard preview backdrop became flat `var(--bg)`; wrapper class renamed `.canvas-wrap` (id `stage` kept). `[DECISION]` twin/fallback links carry `data-home` so a saved copy drops their `href`.

## Check results
- `python -I scripts/build_and_stamp.py`: OK, 16 tools + index.html built. `--verify`: 17/17 OK. `manifests/tools.json` updated.
- `DIST_REPO=../HelperCove.com-Download-Copy npx playwright test scripts/verify_offline.spec.js`: 29 passed (includes the 2 file-based AI "runs" tests and the new index.html test).
- Temp Playwright script on the dist files over http, 6 pages x 320/768/1280 px x light/dark: no sideways scroll, no console/page errors, 0 outside requests, body bg correct, text contrast >= 4.5:1 (3:1 for large text) on every visible text node - all pass.
- Keyboard and theme: first Tab is the visible skip link, Enter moves focus to `#main`; every Tab stop reached has a focus ring; `#themeBtn` flips `data-theme`, label and body bg in both directions - all pass.
- Homepage: count "5 tools", "pdf" -> "2 tools match" (1 group, pills hidden), "speech" -> "1 tool matches", "zzz" -> "0 tools match" + empty state, Escape restores all, `/` focuses `#q` - pass.
- Main flows after restyle: resize-image load + download, image-to-text load, audio-to-text load - pass. Saved copies from `.keep` download (resize-image, image-to-text; AI pages give the no-AI twin): stamp present, opened from `file://` with network off - `.keep` and `[data-web-only]` hidden, no visible links to missing pages, 0 network requests, no errors, main flow still runs - pass.
- Refreshed sizes and tag lines in the 5 gopass-1 build reports (see "signs-1 refresh" in each).

## Not done / [TODO-REVIEW]
- `audit/<slug>/AUDIT.md` does not exist yet, so the footer "View Audit Ledger" links point to a path that will 404 until the ledgers are created (plan step 3). The Reference repo stays private until all 100 tools are done (owner decision), so source and ledger links 404 for visitors until then.
- Templates were checked by build/static checks only (they hold `{{...}}` placeholders and are not built pages); not opened in a browser.
- Not checked: Firefox/Safari, screen reader, 200% text zoom. Contrast and widths were checked by script, not by eye.
- `src/dryrun-*.html` are still built (untouched here); remove before first publish.
