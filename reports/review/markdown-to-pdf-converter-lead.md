# markdown-to-pdf-converter — Step 3 lead review (Claude Sonnet, 2026-12-30, BLIND_AUDIT)

Read: spec, build report, page lines 1-1417 (all tagged blocks). Security report not opened when this was written. No shell available: findings come from reading the code, nothing was run.
Tag table check: all 23 `[SEC:]` anchors on the page are in the build table (lines match). Zones, JSDoc, one MSG object, P0 CSP, SEO title/description and 3 FAQs match the spec.

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | High | [SEC:measure] `glyphWidth` 329-334 | `winAnsiCode` returns 128-176 for bullet, quotes, dashes, ellipsis, euro, pound, copyright, degree, but `WIDTH_HELVETICA[code-32]` only has 95 entries, so the width is `undefined` and `measureText` gives NaN. The list marker bullet (149) makes `markW`, `xText` and `maxW` NaN: list text x prints as `NaN` in the PDF, and wrapping never triggers. The same happens for any smart quote or dash in body text. The comment says "bullet uses 350" but no such code exists. | Add AFM width tables for the 12 extra codes (Helvetica and Bold); look them up in `glyphWidth`. | Open |
| L3-2 | Med | [SEC:parse-inline] `scanInline` 473-481 | `/^\[([^\]]+)\]\(...)/.exec(s.slice(i))` runs from every `[`; a long line of `[` with no `]` is quadratic (about 2e10 steps at 200,000 chars) and freezes the tab. | Compute `s.lastIndexOf("]")` once and skip the regex when `i` is past it. | Open |
| L3-3 | Med | [SEC:convert] `convertMarkdown` 983-985 | The 200,000 limit is checked after tabs expand to 4 spaces and CRLF shrinks, and after the empty check. 100,000 tabs is rejected although the input is under 200,000; 200,001 chars with CRLF can pass; 200,001 spaces says "Nothing to convert" instead of the error. Spec: over 200,000 characters is an error. | Check the raw string length first, then normalize. | Open |
| L3-4 | Low | [SEC:parse-blocks] `detectUnsupported` 620-622 | Image and HTML regexes (`![...]`, `<a...`) are quadratic on a long line of `![` or `<a` with no closer. | Accept: needs a single pathological line; bounded by 200,000 chars. | Open |
| L3-5 | Low | [SEC:layout-pages] code lines 826-831 | A code line wider than the page is drawn past the right margin (spec: no wrapping rule for code). | Accept: spec is silent; same as "long word overflows". | Open |
| L3-6 | Low | CSS `.fields` 81 | Two columns at 320 px (select and file input) not checked in a browser here. | Accept as UNVERIFIED; QA Step 5 checks 320/768/1280. | Open |

Design B / rubric: shell order, hue class (`hue-text`), tokens only, no gradient/shadow/web font seen in CSS; contrast values look sound by token (light and dark) but no contrast tool was run: UNVERIFIED. Theme button, `[data-web-only]` file:// hiding, no storage, no network, textContent only: PASS by reading.
