# T11: YAML / JSON / TOML numbers and duplicate keys

## Problem and reproduction

Branch: fix/T11-yaml-numbers. Both reported bugs reproduced before editing. YAML decimal/hex/octal and TOML decimal/hex/octal/binary scalars go through Number or parseInt, then finiteNumber. JSON.parse rounds numeric tokens before sanitize. Serializers subsequently emit the rounded Number via JSON.stringify or String. YAML block and flow mappings assigned directly to null-prototype objects, overwriting earlier keys. TOML tomlSet already rejects duplicate keys, including dotted keys and inline tables.

Captured original output (also rechecked against HEAD):

```jsonl
{"source":"yaml","input":"big: 9007199254740993","ok":true,"output":"{\n  \"big\": 9007199254740992\n}\n","target":"json"}
{"source":"yaml","input":"a: 1\na: 2","ok":true,"output":"{\n  \"a\": 2\n}\n","target":"json"}
{"source":"toml","input":"big = 9007199254740993","ok":true,"output":"{\n  \"big\": 9007199254740992\n}\n","target":"json"}
{"source":"toml","input":"a = 1\na = 2","ok":false,"error":"Line 2: Duplicate key 'a'"}
{"source":"json","input":"{\"big\":9007199254740993}","ok":true,"output":"big: 9007199254740992\n","target":"yaml"}
{"source":"json","input":"{\"a\":1,\"a\":2}","ok":true,"output":"a: 2\n","target":"yaml"}
```

## Change and chosen rule

Reject integer-valued numbers outside the inclusive safe range -9007199254740991 through 9007199254740991 in all three formats. This includes float/exponent spellings whose Number value is an unsafe integer. Ordinary finite fractional values retain browser double semantics; this is not arbitrary-precision decimal arithmetic. The error explains that quoting the value preserves it as a string. Quoted large digits remain exact in all conversion paths.

The shared finiteNumber check now guards safe integers as well as finiteness; sanitize applies it defensively. JSON tokens are scanned outside quoted strings before JSON.parse, with a linear line-number scan. YAML/TOML scalar paths use the same guard. JSON auto-detection still recognizes the format so unsafe JSON reaches the same clear rejection.

YAML block and flow mappings check own keys before assignment. Duplicate errors name the decoded key and line. Multiline YAML flow tokenization retains newlines, including blank/comment lines, for accurate duplicate locations. TOML duplicate checks remain intact. JSON duplicate behavior was checked and remains last-key-wins; the requested duplicate rejection is for YAML and TOML.

## Focused test and output

Run: `node scripts/test_yaml_json_toml_t11.cjs`

The check extracts the real pure logic engine without a DOM. It covers signed unsafe integers, safe boundaries, float/exponent spellings, normal fractions/exponents, supported base prefixes, TOML underscores, quoted large digits, nested and sequence YAML duplicates, quoted-equivalent keys, prototype-like keys, multiline flow duplicate lines, TOML plain/dotted/inline/table keys, and semantic equivalence through all six conversion directions with explicit and auto source selection. No existing tests were removed or weakened.

```text
REJECT yaml "big: 9007199254740993" => Line 1: Integer is outside the safe range (-9007199254740991 to 9007199254740991). Quote it to preserve it as a string.
REJECT yaml "big: -9007199254740993" => Line 1: Integer is outside the safe range (-9007199254740991 to 9007199254740991). Quote it to preserve it as a string.
REJECT yaml "big: 9007199254740992" => Line 1: Integer is outside the safe range (-9007199254740991 to 9007199254740991). Quote it to preserve it as a string.
REJECT yaml "big: 9007199254740993.0" => Line 1: Integer is outside the safe range (-9007199254740991 to 9007199254740991). Quote it to preserve it as a string.
REJECT yaml "big: 9.007199254740993e15" => Line 1: Integer is outside the safe range (-9007199254740991 to 9007199254740991). Quote it to preserve it as a string.
REJECT yaml "big: 1e100" => Line 1: Integer is outside the safe range (-9007199254740991 to 9007199254740991). Quote it to preserve it as a string.
REJECT toml "big = 9007199254740993" => Line 1: Integer is outside the safe range (-9007199254740991 to 9007199254740991). Quote it to preserve it as a string.
REJECT toml "big = -9007199254740993" => Line 1: Integer is outside the safe range (-9007199254740991 to 9007199254740991). Quote it to preserve it as a string.
REJECT toml "big = 9007199254740992" => Line 1: Integer is outside the safe range (-9007199254740991 to 9007199254740991). Quote it to preserve it as a string.
REJECT toml "big = 9007199254740993.0" => Line 1: Integer is outside the safe range (-9007199254740991 to 9007199254740991). Quote it to preserve it as a string.
REJECT toml "big = 9.007199254740993e15" => Line 1: Integer is outside the safe range (-9007199254740991 to 9007199254740991). Quote it to preserve it as a string.
REJECT toml "big = 1e100" => Line 1: Integer is outside the safe range (-9007199254740991 to 9007199254740991). Quote it to preserve it as a string.
REJECT json "{\"big\":9007199254740993}" => Line 1: Integer is outside the safe range (-9007199254740991 to 9007199254740991). Quote it to preserve it as a string.
REJECT json "{\"big\":-9007199254740993}" => Line 1: Integer is outside the safe range (-9007199254740991 to 9007199254740991). Quote it to preserve it as a string.
REJECT json "{\"big\":9007199254740992}" => Line 1: Integer is outside the safe range (-9007199254740991 to 9007199254740991). Quote it to preserve it as a string.
REJECT json "{\"big\":9007199254740993.0}" => Line 1: Integer is outside the safe range (-9007199254740991 to 9007199254740991). Quote it to preserve it as a string.
REJECT json "{\"big\":9.007199254740993e15}" => Line 1: Integer is outside the safe range (-9007199254740991 to 9007199254740991). Quote it to preserve it as a string.
REJECT json "{\"big\":1e100}" => Line 1: Integer is outside the safe range (-9007199254740991 to 9007199254740991). Quote it to preserve it as a string.
REJECT yaml "a: 1\na: 2" => Line 2: Duplicate key 'a'
REJECT yaml "a: 1\n\"a\": 2" => Line 2: Duplicate key 'a'
REJECT yaml "outer:\n  a: 1\n  a: 2" => Line 3: Duplicate key 'a'
REJECT yaml "- a: 1\n  a: 2" => Line 2: Duplicate key 'a'
REJECT yaml "{a: 1, a: 2}" => Line 1: Duplicate key 'a'
REJECT yaml "outer: {a: 1,\n a: 2}" => Line 2: Duplicate key 'a'
REJECT yaml "outer: {a: 1,\n # comment\n\n a: 2}" => Line 4: Duplicate key 'a'
REJECT yaml "__proto__: 1\n__proto__: 2" => Line 2: Duplicate key '__proto__'
REJECT toml "a = 1\na = 2" => Line 2: Duplicate key 'a'
REJECT toml "a.b = 1\na.b = 2" => Line 2: Duplicate key 'b'
REJECT toml "x = {a = 1, a = 2}" => Line 1: Duplicate key 'a'
REJECT toml "[x]\na = 1\na = 2" => Line 3: Duplicate key 'a'
REJECT yaml "n: 0x20000000000001" => Line 1: Integer is outside the safe range (-9007199254740991 to 9007199254740991). Quote it to preserve it as a string.
REJECT yaml "n: 0o400000000000000001" => Line 1: Integer is outside the safe range (-9007199254740991 to 9007199254740991). Quote it to preserve it as a string.
REJECT toml "n = 0x20000000000001" => Line 1: Integer is outside the safe range (-9007199254740991 to 9007199254740991). Quote it to preserve it as a string.
REJECT toml "n = 0o400000000000000001" => Line 1: Integer is outside the safe range (-9007199254740991 to 9007199254740991). Quote it to preserve it as a string.
REJECT json "{\n  \"big\": 9007199254740993\n}" => Line 2: Integer is outside the safe range (-9007199254740991 to 9007199254740991). Quote it to preserve it as a string.
REJECT auto "{\"big\":9007199254740993}" => Line 1: Integer is outside the safe range (-9007199254740991 to 9007199254740991). Quote it to preserve it as a string.
PASS: 82 T11 checks (all six conversion directions, explicit and auto source).
```

## Required gates

- `python -I scripts/generate_status_report.py`: exit 0; [OK] Generated src/status.html (138 tools, 110937 B).
- `python -I scripts/build_and_stamp.py`: exit 0; 138 tool builds passed. Final converter: P0 raw=52723B models=0B sha=c52a6a005842.
- `python -I scripts/build_and_stamp.py --verify`: exit 0; all 154 generated HTML stamps verified, including yaml-json-toml-converter.html.
- `DIST_REPO='../HelperCove.com-Download-Copy' npx playwright test scripts/verify_offline.spec.js scripts/verify_content.spec.js` (PowerShell equivalent using `$env:DIST_REPO`): exit 0; **336 passed (1.9m)**. Converter HTTP and file:// offline cases both passed against the final rebuilt converter.

## Files changed

Hand-edited: src/yaml-json-toml-converter.html; scripts/test_yaml_json_toml_t11.cjs; reports/review/fix-T11.md (this requested report).
Generated by required scripts: src/status.html; manifests/tools.json. Download-Copy outputs were generated only by build_and_stamp.py, never edited by hand. No receipts or audit statuses were manually edited. No commit, push, or branch switch.

Additional review: final branch remains fix/T11-yaml-numbers. `git diff --check` reports CRLF trailing-whitespace warnings only on four generated manifests/tools.json lines; generated files were left as emitted by the required build script. No required gate failed.
