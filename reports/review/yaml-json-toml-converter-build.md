# yaml-json-toml-converter — build report (Step 1 BUILDER / SELF_SMOKE, Freebuff, 2026-12-30)

- File: `src/yaml-json-toml-converter.html` — 1,861 lines; 87,398 B raw / 22,730 B gzip.
- Zones: Zone 1 receipt Y · Zone 2 CSS + Markup Y · Zone 3 pure logic Y · Zone 4 DOM Y (exact markers).
- Functions: 63. `[SEC:]` anchors: 19 unique (`constants, messages, errors, limits, parse-json, parse-yaml-lines, parse-yaml-scalar, parse-yaml-flow, parse-yaml, parse-toml-lines, parse-toml-value, parse-toml, serialize-yaml, serialize-toml, detect, compute, controller, theme, web-only`).
- CSP: exact P0 meta line from `src/template-master.html` (`connect-src 'none'`). Body class `tool hue-text`. Design B shell: band, two-card workspace, `.keep`, prose, footer with ledger link and 2 closed `<details>`.
- No libraries: own YAML and TOML parsers and serializers, `JSON.parse` / `JSON.stringify` for JSON. No storage, no network, no worker/wasm, no AI.

## Tags (line numbers)
| Tag | Line | Note |
|---|---|---|
| `[LIMIT]` | 230 | `MAX_INPUT_BYTES = 1048576` (1 MB input cap) |
| `[LIMIT]` | 231 | `MAX_DEPTH = 64` (container nesting cap) |
| `[LIMIT]` | 232 | `MAX_ITEMS = 100000` (array length / table key cap) |
| `[DECISION]` | 239 | Default target is YAML: spec sample input is JSON and target JSON would show the same-format error at load |
| `[DECISION]` | 240 | Numbers are IEEE-754 doubles like JSON; integers over 2^53 can lose precision |
| `[DECISION]` | 241 | YAML plain-safe rule is a little stricter than the spec text (quotes leading `- ? : ,` and a trailing `:`) so values read back the same |
| `[DECISION]` | 242 | Load sample loads YAML when the target is JSON so the pair always differs |
| `[SECURITY]` | 361 | Sanitizer: untrusted keys/values, null-prototype tables block prototype pollution |
| `[SECURITY]` | 396 | JSON.parse on untrusted text; error text cleaned, shown through textContent |
| `[SECURITY]` | 795 | YAML parser: size, depth and item caps; null-prototype own keys |
| `[SECURITY]` | 1116 | TOML parser: duplicate keys and path conflicts throw; null-prototype own keys |
| `[SECURITY]` | 1719 | Blob object URL from output text only; URL revoked after the click |
| `[TODO-REVIEW]` | — | none |
| `[ASSUME]` | — | none |

## Built vs the spec
- Inputs: source Auto/JSON/YAML/TOML, target JSON/YAML/TOML (default YAML, see line 239), JSON indent 2/4/0, Quote-all-strings for YAML, textarea with the spec sample, live Convert (200 ms debounce), Swap, Clear, Load sample, Copy, Download (`converted.json|yaml|toml`).
- Outputs: read-only output textarea, stats line (`N lines · B bytes · JSON → YAML`), one error line `Line N: message` under the input with output cleared and Copy/Download disabled.
- YAML subset v1: block mappings/sequences, nesting by spaces (tab in indent throws), flow `[...]` / `{...}` (single or multi-line), single/double-quoted strings, YAML 1.2 core scalars, comments, one leading `---`; anchors/aliases, tags, block scalars, complex keys, multiple documents, `...` throw with a line. Keys always strings.
- TOML subset v1: keys, dotted keys, `[table]`, `[[array-of-tables]]`, bare/quoted keys, basic strings with escapes, literal strings, integers (underscores, 0x/0o/0b), floats, booleans, arrays (single or multi-line, trailing comma), inline tables; dates/times and multi-line strings throw with a line; duplicate keys and path conflicts throw.
- JSON: `JSON.parse`/`stringify`; indent 0 = compact; error line from engine "line N" or "position N" (counted).
- Serializers: YAML 2-space, nested blocks on the next line, quoting rules as the spec; TOML plain keys first, then `[path]` and `[[path]]` blocks with a blank line between blocks, `null` → "TOML cannot represent null values", non-table top level → "TOML document must be a table".

## Self-check (run on temp copies outside the repo)
- Node (vm) on the extracted Zone 3: all spec test cases 1–10 pass (14 checks), plus 23 extra checks: same-format error, empty input, tab indent line, anchor line, multiple documents, block scalar, TOML date, TOML multi-line string, flow maps, quote-all, YAML and TOML round trips, `__proto__` key safety, bad JSON line number, underscores, `[[fruits]]` + `[fruits.physical]`, multi-line arrays, multi-line flow, nested tables, depth limit. 35/37 automated checks passed; the 2 reported mismatches were wrong expectations in the test script (empty parent `[a]` header is valid TOML; the round-trip check had a bad test literal and passed when re-run).
- Headless Chromium (Playwright) on `file://`: default load shows JSON → YAML result; TOML → JSON live; same-format error disables Copy; anchor error shows `Line 2: ...`; Load sample with JSON target converts; Swap swaps formats and text; Copy shows the fallback hint without Clipboard API; Download saves `converted.yaml`; Clear focuses the input; Escape clears; theme toggles light → dark; 320 px viewport has 0 px horizontal overflow; **0 network requests, 0 console errors, 0 page errors**.
- Static: no `innerHTML`, `eval`, `document.write`, no storage, no external resources; only outbound links are GitHub repo links and `sponsors.html` (same as template).

## Notes for review
- Spec test 10 says `{"a":"true"}` → YAML gives `a: "true"` — done via the core-schema lookalike check in `yamlPlainSafe`.
- `[DECISION]` line 239 is the one visible change from the spec defaults; reviewers should confirm the default pair (Auto → YAML with the JSON sample) is acceptable.
- Numbers are doubles; very large integers keep JSON behaviour (see line 240).
