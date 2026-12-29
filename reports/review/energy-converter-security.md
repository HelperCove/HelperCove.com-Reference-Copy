# Energy Converter — Step 2 SECURITY / BLIND_AUDIT
Model: Codex | Date: 2026-12-27
| ID | Severity | Where | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| S2-1 | Med | [SEC:parse-input]+389-392 | Nonzero input `1e-999` becomes Number zero and is accepted; J to J displays/copies `0 J = 0 J` instead of reporting underflow. | Detect a nonzero decimal significand when Number(text) is zero and return MSG.underflow; preserve literal zero. | Open |
| S2-2 | Med | [SEC:compute]+500-503 | Intermediate joule multiplication underflows to zero: `1e-307 eV` to mJ reports underflow although the final value is representable (about `1.5e-323` mJ). | Retry a scale order that avoids intermediate underflow before accepting zero; retain final finite/underflow guards. | Open |
Checks: all 19 SEC anchors match the tag table; exact P0 CSP; bounded decimal regex and Number/finite checks; fixed factors and bounded rounding reviewed.
Checks: text-only DOM sinks; no eval/new Function, network API or storage; no user-controlled object writes; labelled controls, live regions and keyboard wiring; generated clipboard text and fixed download filename.
Validation: isolated Node execution of tagged Zone 3 reproduced both findings; no browser smoke performed. Intl.NumberFormat omission is documented; native numeric formatting is bounded.
Verdict: FAIL 2

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-27
- Scope: Step 3 diff and the two fixed security blocks only; no source changes.
- S2-1 / L3-1 — Fixed: [SEC:parse-input]+391-393 rejects nonzero mantissas parsed as zero; literal signed/exponent zero remains valid.
- S2-2 / L3-2 — Fixed: [SEC:compute]+501-505 retries zero/subnormal joule products; 1e-307 eV to mJ returns 1.5e-323, including signed equivalent.
- Validation: 22 isolated Node assertions passed against actual changed functions with explicit constant fixtures; covered numeric boundaries and overflow/default regressions. No browser or full-page re-audit.
- Open findings in rechecked scope: none.
CLEAN
