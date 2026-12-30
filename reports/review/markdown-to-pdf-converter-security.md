# Step 2 SECURITY / BLIND_AUDIT — Codex — 2026-12-30

| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | High | [SEC:measure]+329–333; [SEC:layout-pages]+837–849 | WinAnsi codes index ASCII-only width arrays; bullet width is NaN, so even `- a` emits NaN text coordinates; `€ **bold**` also reproduces. | Supply finite AFM widths for supported WinAnsi glyphs in both fonts and verify all emitted coordinates. | Open |
| S2-2 | High | [SEC:parse-inline]+473–474 | Every unmatched `[` rescans the remaining suffix with a regex: 10k/20k/40k brackets took 64/276/1213 ms; quadratic work runs synchronously on live input up to 200k. | Scan link delimiters with bounded total work; verify adversarial scaling at the existing limit. | Open |
| S2-3 | Med | [SEC:parse-blocks]+556–559 | parseInt lacks finite/safe-integer checks: a 400-digit ordered marker becomes Infinity in the PDF and a non-finite DOM li.value. | Use Number and finite/safe-integer validation; preserve unrepresentable markers literally without inventing a numeric cap. | Open |
| S2-4 | Med | [SEC:convert]+983–985 | Limit is checked after normalization and after empty detection: 200,001 spaces returns empty success; valid raw input can fail after tab expansion. | Check the raw input character count before normalization/empty handling; use the existing MAX_CHARS and error. | Open |
| S2-5 | Med | [SEC:parse-blocks]+542–550,610–623 | Nested lists are flattened rather than kept literal; nested lists and reference links never trigger the required unsupported note. | Preserve unsupported structures literally and include them in unsupported detection per spec. | Open |
| S2-6 | Med | [SEC:events-files]+1184–1194 | FileReader reads the entire arbitrary-size file before the character limit; drop also accepts arbitrary extensions despite the stated file types. | Enforce the specified extensions and stop bounded UTF-8 reading when MAX_CHARS is exceeded; reuse named messages and avoid inventing a byte cap. | Open |

Checks: all 23 anchors match; P0 CSP present with connect-src 'none'; no active network/storage, HTML/eval sinks or user-key object writes found. DOM text and PDF escaping are safe; fixed markdown.pdf, labels and keyboard wiring inspected. Node checks confirmed Hello/xref/escaping and findings above; browser/a11y runtime checks not run.
Verdict: FAIL 6

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-30

| ID | Severity | Where | Recheck result | Status |
|---|---|---|---|---|
| S2-1 | High | [SEC:measure]+335–340 | All 12 WinAnsi extras have finite F1/F2/F3 widths; bullet = 3.85 pt at 11 pt. | Fixed |
| S2-2 | High | [SEC:parse-inline]+480–490 | Actual scanner handles 40k/100k/200k unmatched brackets in 2/4/7 ms; ordinary link output preserved. | Fixed |
| S2-3 | Med | [SEC:parse-blocks]+567–572; [SEC:render-preview]+1126 | 400-digit and unsafe-integer markers retain literal digits and null num; diff guards li.value assignment. | Fixed |
| S2-4 | Med | [SEC:convert]+1004–1008 | 200,001 spaces rejected before normalization/empty detection; in-limit tab inputs accepted. | Fixed |
| S2-5 | Med | [SEC:parse-blocks]+553–561,633–641 | Warning appears, but `- outer` followed by `  - inner` becomes two sibling ul items, losing literal markers/indentation. Preserve unsupported nested-list text literally per spec. | Open |
| S2-6 | Med | [SEC:events-files]+1207–1225 | Wrong extension and >800000 bytes rejected before read; uppercase .MD accepted at the bound. | Fixed |

Evidence: focused Node execution of source functions; converter layout/writer and FileReader mocked. Diff inspected for numeric DOM guard. No source changes, browser/full-PDF rerun, or receipt-only finding. Five findings closed; S2-5 remains unresolved despite prior QA closure.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2026-12-30

| ID | Severity | Where | Recheck result | Fix | Status |
|---|---|---|---|---|---|
| S2-5 | Med | [SEC:parse-blocks]+553–590 | Same-type nested ul/ol retain child markers after a break, but `1. a` then `   - b` becomes separate ol/ul blocks containing a/b, losing literal `- b`; reverse mixed nesting loses `1. b`. New branches also trim indentation. | Preserve unsupported nested lines literally across mixed marker types and indentation while retaining the warning. | Open |

Evidence: actual parseMarkdown executed in Node with simple inline/run helpers stubbed for six plain-text list cases. Same-type nested ul/ol improved; flat ul/ol unchanged; both mixed nesting directions fail. Only S2-5 rechecked; no source edits or browser/full-PDF/receipt rerun. Earlier five closed security findings remain unchanged.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 3 — Codex — 2026-12-30

| ID | Severity | Where | Recheck result | Status |
|---|---|---|---|---|
| S2-5 | Med | [SEC:parse-blocks]+553–590 | Actual parser preserves mixed/same-type nested markers and leading indentation, including 4+ spaces and deeper nesting; multiple nested lines remain literal before a later sibling; flat ul/ol unchanged. All 10 focused cases passed. | Fixed |

Evidence: Node executed actual parseMarkdown (lines 520–600), with unchanged inline/run helpers stubbed for plain parent text. Checked literal nested inline markup, indented parents, both mixed nesting directions, same-type nesting and flat lists. Diff leaves unsupported detection unchanged. No browser, full-PDF, receipt or broader audit rerun; earlier five closed security findings retain their prior status. Source unchanged.
CLEAN
