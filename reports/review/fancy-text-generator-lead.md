# fancy-text-generator — Step 3 lead review (BLIND_AUDIT, Claude Sonnet)

Scope read: spec, build report, Zone 3 (L223-622: all 19 tables, codeSlot, applyStyle, isPartial, applyAll, copyAllRows, compute). Zone 2 CSS and Zone 4 controller not re-read in full (blind pass, low effort). 45 `[SEC:]` anchors counted, matches the build report.

| ID | Sev | Block / line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | [SEC:table-subscript] L393-397 | Subscript `x` (U+2093) sits in slot 50 (`y`), not slot 49 (`x`). `x` stays plain and `y` becomes a subscript x. | Put 0x2093 at slot 49, null at slot 50. | Open |

Checked and correct against the spec:
- Holes: Italic h U+210E; Script B/E/F/H/I/L/M/R and e/g/o; Fraktur C/H/I/R/Z; Double-Struck C/H/N/P/Q/R/Z.
- Table slots for Bold, Bold Italic, Sans, Script, Fraktur, Double-Struck, Monospace, Small Caps and Superscript line up with A-Z, a-z, 0-9.
- Small Caps Q and X are null, as the spec allows.
- `applyStyle` (code points, unknown style throws), `isPartial` (letters only, combining never partial), `compute` (2,000 cut, empty and blank states, filter) and `copyAllRows` match the spec.
- `MAX_CHARS` and `DEBOUNCE_MS` are named constants; no eval, no storage, no network in Zone 3.

Not verified: rendering, contrast and layout (left to the browser QA step).
