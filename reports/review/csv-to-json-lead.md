# csv-to-json Step 3 lead findings (blind, written before the security report)

Read: brief, spec, build report, Zone 3 (265-583), Zone 4 controller blocks 684-882. Not run: browser, theme, a11y (Design B visuals UNVERIFIED).
Anchors: all 26 `[SEC:` anchors in the page match the build report list. Tag table line numbers match the code.

| ID | Sev | Where | Problem | Fix | Status |
| :-- | :-: | :-- | :-- | :-- | :-: |
| L3-1 | Med | [SEC:detect-delimiter] 350-354 | Tie that excludes comma (`;` and `\|` equal, comma 0) picks `;`; spec says tie -> comma | Pick the max; if more than one delimiter has the max count, return comma | Open |
| L3-2 | Med | [SEC:convert] 549 | Header named `extra_1` collides with the generated extra key; setKey overwrites, cell lost | Generate extra keys that avoid every header name | Open |
| L3-3 | Med | [SEC:headers] 462-463 | Duplicate suffix search restarts at 2 for each repeat: N equal headers cost O(N^2) | Keep a next-suffix counter per base name | Open |
| L3-4 | Low | [SEC:parse-csv] 393 | CR-only newline inside quotes is not counted, so the unterminated-quote line number is low for old Mac files | Count `\r` (not followed by `\n`) and `\n` | Open |

Spec match: messages, limits, sample, options, SEO not checked line by line beyond the code above; test cases 1-11 traced by hand and match.
