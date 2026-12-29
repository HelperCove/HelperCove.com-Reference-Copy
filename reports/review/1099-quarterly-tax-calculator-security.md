# Step 2 SECURITY / BLIND_AUDIT — 1099-quarterly-tax-calculator
Model: Codex | Date: 2026-12-26 | Source reviewed in full; no source edits.
ID | Severity | Where | Problem | Fix | Status
---|---|---|---|---|---
S2-1 | Med | [SEC:parse-money]+492-495; [SEC:format]+809-811 | Binary floating-point multiplication breaks the promised half-away rounding: parseMoney("1.005", "x") yields 1 and formatMoney(1.005) yields $1.00 instead of $1.01. | Use decimal-safe cent rounding for accepted decimal strings and a consistent tested rounding strategy for computed values; cover positive/negative ties. | Open
S2-2 | Low | [SEC:parse-money]+510 | The 40-character parsing limit is a literal rather than a named constant, contrary to the step requirements. | Define MAX_MONEY_TEXT_LENGTH in [SEC:constants] and reference it here. | Open
Checks: exact P0 meta at line 25; no active network/storage APIs, dynamic code execution, HTML injection sinks, or user-controlled object-key writes found.
Checks: Number() plus finite check, bounded regex input, fixed status allowlist, bounded dollar values, guarded divisors, annual/quarter/month factors, Intl formatters reviewed.
Checks: textContent/value output, labels/error associations/native radio keyboard behavior, Escape wiring, fixed text/plain download name and Blob URL cleanup reviewed.
Validation: Node script syntax compilation and isolated engine probes; malformed/exponential/oversized/injection strings rejected; __proto__ status rejected; default quarterly projection 4534.683402500001.
Scope: all 23 unique SEC anchors read; build report lists their names, but its tag table does not map each anchor. No reliance on scoped reading.
Limits: no browser/clipboard/download runtime or external tax-source verification; no network requests or full gate run.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-26
Scope: fixes.md and fixed [SEC:constants]+343-390 / [SEC:parse-money]+485-530 only; isolated Node probes, no browser or full audit.
S2-1 | Med | [SEC:parse-money]+494-498,523-525 | Open: toPrecision(15) fixes true ties but promotes below-tie values; parseMoney("1.004999999999999", "x").value is 1.01, expected 1.00. Use decimal-safe parsing/rounding that preserves the side of the tie; include this regression.
S2-2 | Low | [SEC:constants]+346-347; [SEC:parse-money]+513 | Fixed: named MAX_MONEY_TEXT_LENGTH=40 is used before regex; valid 40-character input accepted and 41-character input rejected.
Evidence: 13 probes, 11 matched expected results; two failures are helper/parser reproductions of S2-1. Positive/negative 1.005 and 2.675 ties, ordinary adjacent values and negative-zero normalization passed. Fixes: none.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 2 — Codex — 2026-12-26
Scope: fixed [SEC:parse-money]+485-534 and supporting constants/messages only; fixes.md read; no wider audit or browser/gate run.
S2-1 | Med | [SEC:parse-money]+494-498,523-529 | Open (partial fix): decimal-text parsing now correctly returns 1.00 for "1.004999999999999" and 1.01 for "1.005". The retained computed-value helper still returns 1.01 for roundHalfAway(1.004999999999999,100), expected 1.00; negative counterpart returns -1.01, expected -1.00. Remove the precision snap's below-tie promotion for computed rounding before closing this finding.
S2-2 | Low | [SEC:parse-money]+513 | Fixed: named length guard retained; valid 40-character input accepted and 41-character input rejected.
Evidence: 25 isolated Node probes, 23 matched expectations. All 21 parser/guard probes passed, including .005, 2.675, grouped/currency input, cent carry to $1 billion, malformed/over-cap/negative rejection and negative-zero normalization. Two true-tie helper checks passed; two below-tie helper checks failed. Fixes: none.
FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 3 — Codex — 2026-12-26
Scope: fixed [SEC:parse-money]+485-545, supporting constants/messages and fixes.md only; no wider audit, browser or gate run.
S2-1 | Med | [SEC:parse-money]+494-509,534-540 | Fixed: decimal-text rounding preserves true ties and below-tie values for both signs; parser and computed-value helper regressions pass for the calculator's supported numeric range and factors 100/10/1.
S2-2 | Low | [SEC:parse-money]+524 | Fixed: named length guard retained; 40-character valid input accepted, 41-character input rejected.
Evidence: 48 isolated Node probes: all 46 applicable helper/parser/guard checks passed, including 1.005, 1.004999999999999, negatives, 2.675, .005, cent carry, tiny exponent values, negative zero, factors 10/1, and rounding the prior default projection value to 4534.68 (engine not rerun).
Limit: two additional +/-1e21 probes lose precision in exponent fallback (magnitude becomes 999999999999999900000); these are outside the bounded calculator paths, not an unresolved supported-range finding. No source edits. Fixes: none.
CLEAN
