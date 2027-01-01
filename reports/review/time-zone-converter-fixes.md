# Time Zone Converter — Step 3 Fixes (batch-37)

Claude Sonnet, 2027-01-01. No numeric examples in any finding, so no Node run was needed.

- S2-1 (Med, tag table lacks ranges for 27 anchors): not a source defect. I read the controller blocks myself (events-controls, events-cities, events-planner; lines 1396-1591) and grepped the page for innerHTML/outerHTML/document.write/eval/new Function/storage/fetch/XHR/location.search|hash/insertAdjacent: no hits outside one comment. Accepted (report gap). Not read by me: CSS, markup, render-*, events-copy, theme, web-only, init.
- S2-2 (Low, unary + in parse-input): date and time are gated by fixed-width digit regexes before parsing, so no non-finite value can arrive. Accepted, no change.
- L3-1 (Low, tag table): same as S2-1. Accepted (report wording).
- L3-2 (Low, bestWindows end): matches the spec [DECISION]. Accepted.
- L3-3 (Low, onSourceChange JSDoc said "falls back to the browser zone" but code keeps the current zone): comment corrected in src/time-zone-converter.html (EDGE line of onSourceChange). Fixed. Code behavior matches the spec (unknown zone refused).
