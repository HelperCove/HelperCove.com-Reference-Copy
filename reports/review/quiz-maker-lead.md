# Lead review — quiz-maker (batch-38, Step 3 REVIEWER, blind)

Scope: build report tag table (21 anchors, matches `[SEC:` grep exactly), spec, engine Zone 3 (404-1613), controller handlers (2053-2430), markup 160-295, print CSS 144-151. Security report not read before this file.

Checked and matching the spec: limits/constants, parsePoints (regex, cents), totalPointsOf, sanitize/validate rules and `Question N:` prefix, normalizeSettings, cryptoRng (rejection sampling, no Math.random), buildVersions retry 12, buildPlan reuse/force, versionView letters and answerLines, key lines, JSON export/import rejections, file names, sample totals (12 / 10), P0 CSP, no innerHTML/eval/storage/network in our script, data-web-only hide on file://, theme toggle, two-click delete.

| ID | Sev | Anchor + line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | Zone 2 print CSS, line 149 | Print text is 11pt Courier (6.6 pt/char): 82 chars = 541 pt (A4) and 86 chars = 568 pt (Letter) are wider than the default printable width, so lines wrap, pages overflow and a near-blank spill page follows each sheet. | Add `@page{margin:12mm}` and 10pt Courier (6 pt/char: 492 / 516 pt, 46 lines x 14 pt fits both papers). | Open |
| L3-2 | Med | [SEC:pagination] 1070-1099, 1133-1137 | Student continuation pages always show `Version A` even with one version; spec says `Version X` only when more than one version. | Pass an empty version line for a single-version student sheet and skip it in the continuation head. | Open |
| L3-3 | Med | [SEC:pdf-build] 1528-1546 | PDF continuation pages (flow overflow) lack the `Title (continued)` heading the spec requires on student sheets. | Draw the continued heading on overflow pages for student PDFs. | Open |
| L3-4 | Low | SEO title line 26 | Title is 59 chars, not the spec string (81 chars); builder decision for the 70-char limit. | none | Accepted |
| L3-5 | Low | [SEC:json-import] 1245 | Size check on `text.length` counts characters; the controller already checks `file.size` in bytes first. | none | Accepted |

Tag table: correct (anchors 21, all present, no missing). No spec number mismatches found.
