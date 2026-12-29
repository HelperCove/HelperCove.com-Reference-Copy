# Word Counter — Step 2 SECURITY / BLIND_AUDIT
Date: 2026-12-26; Model: Codex; static review only.
| ID | Severity | Where | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| S2-1 | Low | [SEC:parse-wpm]+439 | parseFloat accepts numeric prefixes such as "150junk"; task requires Number() for numeric inputs. Native range sanitization limits current exposure. | Use Number(value), explicitly handle empty input, and retain finite validation, rounding and bounds. | Open |
Reviewed: CSP line 26 matches the stated P0 policy; no network/storage calls or executable/HTML sinks found.
Reviewed: bounded counting regexes, 200,000-character cap before analysis, finite checks, seconds conversion and rounding, fixed comma formatting (no Intl dependency).
Reviewed: textContent/value sinks, fixed plain-text summary/download name, labels/aria, native range keyboard input and Escape exclusions; no prototype mutation or user-key object writes.
Scope note: build tag table omits all 32 [SEC:] anchors; zone ranges supplied review scope. Controller actually ends at 1004, not 1001. Step 3 should record/correct the scope metadata.
No source edits; runtime/browser checks were not run.
Verdict: FAIL 1

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-26
- S2-1 / L3-1 — [SEC:parse-wpm]+439 — Fixed: Number(value), blank-string fallback, finite validation, rounding and bounds confirmed in current source.
- Validation: 14 focused Node assertions passed against the current clampWpm function, covering malformed prefixes, blanks, NaN/Infinity, rounding and speaking/reading bounds.
- L3-3 — [SEC:web-only]+1001 — Fixed: callback parameter is node; controller el is no longer shadowed. Verified by current-source block read.
- No new findings in the fixed blocks. No source edits. Browser/network checks and accepted findings were outside this recheck; no receipt-only fix was listed.
CLEAN
