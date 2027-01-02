# readability-checker — security review (batch-40, Step 2 SECURITY / BLIND_AUDIT, Antigravity (Gemini) fallback)

- **Target:** `src/readability-checker.html` (P0 plain page, no live copy)
- **Checks:** CSP exact P0 (`connect-src 'none'`, L28); 0 network/storage/API sinks; 0 `innerHTML`/`outerHTML`/`document.write`/`eval`/`new Function`; all DOM writes use `textContent`/safe attributes; `MAX_CHARS = 200000` cap enforced; linear regexes (no ReDoS); `SYLLABLE_EXCEPTIONS` frozen + `hasOwnProperty` lookup (no prototype pollution); formulas, rounding, abbreviations, bands and status match spec except S2-1.

| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Low | `[SEC:render]` L648 | Grade card renders bare number (`4.3`) instead of spec format `Grade 4.3` (Outputs + Test 9 `Grade 4`). | Prefix displayed grade with `Grade ` from `MSG` when `has` is true (`"Grade " + fmtFixed(a.grade, 1)`). | Open |

Verdict: FAIL 1

## Recheck — Step 7 SECURITY / RE_VERIFY (round 1, Antigravity (Gemini) fallback, 2027-01-01)

- **Diff checked:** `reports/review/readability-checker-diff-step3.md` (`[SEC:messages]` L299, `[SEC:render]` L649) and `reports/review/readability-checker-fixes.md`.
- **S2-1:** Fixed — `MSG.gradePrefix` (`"Grade "`) added to frozen `MSG` and prepended via `textContent` in `renderResult` when `has` is true; placeholder `—` preserved; no new sinks or regressions.

CLEAN
