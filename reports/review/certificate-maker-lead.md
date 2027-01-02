# certificate-maker — Step 3 lead review (batch-40, REVIEWER / BLIND_AUDIT, Claude Sonnet 5.5, 2027-01-01)

Read: brief, spec, build report, page blocks: constants, text helpers, date/geometry, names, normalize, validate, batch-parse, layout, svg-build, validate-ui, render, image-input, signature-pad, export-*, print-reset, theme, web-only, events, init. Not read yet: security report (blind rule).
Spec match: test cases 1-14 logic read as correct (formatDate, pagePixels, pdfPoints, validate labels, parseBatch cap 200, exportName, ZIP label, escaping, data-URL allowlist). No innerHTML/eval/storage/network. CSP P0. Tag table lines match the code (LIMIT 394, DECISION 412, SEC anchors 8 of 29 listed as risk tags; table lists risk tags only, Accepted as correct).

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:signature-pad] L1302, CSS L129-130 | Pad stroke colour is read from `--ink`. In dark theme `--ink` is #ffffff, so a drawn signature is white on a transparent PNG and is invisible on every light certificate (preview and all exports). Pad background also follows the theme, so a fixed dark ink would vanish on the dark pad. | Use a fixed dark stroke `#111111` and a fixed white pad surface in both themes. | Open |
| L3-2 | Med | [SEC:export-batch] L1522, [SEC:export-pdf] L1465 | The export reads the live `model` per page/after async steps while inputs, file pickers and the pad stay editable during a run (only buttons are disabled). Editing title/page size/template mid-batch mixes certificates or gives a page whose pt size differs from its image; the file name date can also change. | Snapshot `normalizeState(model)` once at export start and use it for pages, page points, stamp and file name. | Open |
| L3-3 | Low | [SEC:image-input] L1273 | "Signature added." / "Logo added." are literals outside the single MSG object. | Add `statusSigAdded`, `statusLogoAdded` to MSG. | Open |
| L3-4 | Low | [SEC:signature-pad] L1335 | A click or tap with no movement stores a blank pad image as the signature. | Accepted: harmless, invisible, Remove signature clears it. | Open |
| L3-5 | Low | [SEC:date-geometry] L620 | `Date.UTC(y, ...)` treats years 0-99 as 1900+y, so year `0000`/`0004` leap-day checks are wrong. Not reachable from a date input (min year 1000 in browsers). | Accepted: no user path. | Open |
