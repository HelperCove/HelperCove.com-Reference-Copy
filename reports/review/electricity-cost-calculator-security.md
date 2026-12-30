# Step 2 SECURITY / BLIND_AUDIT — Codex — 2026-12-30

| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:rounding]+412; [SEC:compute]+519-524; [SEC:render]+566 | Binary multiplication error survives decimal-text rounding: 100 W, 1 h, 1 unit, $0.35 yields 0.034999999999999996 and displays $0.03/day; spec half-up requires $0.04. | Compute from exact input decimals through display rounding; verify half-cent ties including 100 W/$0.35 and 11 W/$5. | Open |
| S2-2 | Med | [SEC:parse-number]+380; [SEC:compute]+472,508 | Invented 4-decimal caps reject in-range power 0.10001 W and price $0.12345; spec caps decimals only for hours. | Remove unsupported power/price decimal restrictions while retaining Number(), finite/range checks and the specified hours precision. | Open |

Checked all 18 SEC anchors against the build table; P0 CSP has connect-src 'none'. No network/storage, dynamic evaluation, markup injection or prototype mutation sinks found. Fixed download name and text-only clipboard summary; labels, error ARIA, native buttons and Escape wiring inspected.
Node checks: defaults, kW conversion and zero hours match; both findings reproduced. Parsers use linear regexes and finite/range checks; no explicit input-length cap. No browser run or full gate suite performed.
Fixes: none
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-30
- S2-1 / L3-1: Fixed. [SEC:exact-math]+431 and [SEC:compute]+557-570 use exact scaled BigInt products; 100 W/1 h/$0.35 -> $0.04, 11 W/1 h/$5 -> $0.06, 25 W/1 h/$1.40 -> $0.04.
- S2-2 / L3-2: Fixed. [SEC:parse-number]+378-385 and [SEC:compute]+512,547 accept 0.10001 W and $0.12345; named 24-character bound limits BigInt operands; hours still reject 3 decimals. Changed summary formatting inspected at [SEC:render]+621.
- Validation: 21 targeted Node assertions passed, including defaults, kW conversion, zero hours, decimal forms, length bound and invalid inputs. No source changes, browser run or full gate run; receipt-only condition does not apply.
CLEAN
