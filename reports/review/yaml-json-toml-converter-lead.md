# yaml-json-toml-converter — Step 3 REVIEWER / BLIND_AUDIT (Claude Sonnet, 2026-12-30)

Scope read: build report, spec, page Zone 1/2 head + markup (1-227), [SEC:errors], parse-yaml-flow, parse-yaml (sequence), parse-toml value, detect, compute, controller, theme, web-only. Not run in a browser; no Node run this step (builder's 14 spec checks taken as given, not re-verified).

Tag table check: all 19 `[SEC:]` anchors from Grep are listed in the build report summary; the Tags table lists only the [LIMIT]/[DECISION]/[SECURITY] lines (no SEC line ranges), so read ranges came from Grep.

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | prose block (line 204-209) | The 3 spec FAQs (data uploaded? supported features? why TOML rejects my JSON?) are missing from the page. | Add an FAQ section with the 3 spec Q&As to the prose block (plain text, no new ids). | Open |
| L3-2 | Med | [SEC:errors] formatError 318 / flowValue 699 / parseYamlSequence 838 / parseTomlValue 1066 | Parsers recurse with no depth guard; the 64 cap runs only in sanitize() after parsing. Deep input (e.g. 1 MB of `[`, or `- - - -`) hits the JS stack limit and shows the generic "Something went wrong" instead of the depth message. Caught, no crash. | In formatError map RangeError to MSG.tooDeep. | Open |
| L3-3 | Low | [DECISION] line 239 / select#dst-fmt line 154 | Default target is YAML, spec says JSON. Spec sample is JSON with Auto source, so target JSON would show "Pick two different formats" on load. | Accept: builder's reasoning holds, Load sample covers the JSON target. | Open |
| L3-4 | Low | build report Tags table | Table has no [SEC:] ranges. | Accept: ranges are found by Grep. | Open |

Design B: shell order (skip link, band, workspace, .keep with Download + Inspect, prose, footer with ledger link + 2 closed details), hue-text body class, tokens only, system fonts, no gradients/shadows found in the lines read. Contrast and 320/768/1280 layout not measured by me (builder reports 0 px overflow at 320). CSP meta equals P0. No innerHTML/eval/storage in the blocks read. Theme button and [data-web-only] hiding present in code.
Spec match: inputs/buttons/ids, download name `converted.<ext>`, limits constants, SEO title and description match the spec exactly.
