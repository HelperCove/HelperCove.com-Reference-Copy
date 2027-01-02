# Post-QA fix review — batch-42 (floor-plan-maker)

You are the independent reviewer for one small change made after Step 5 QA and Step 7 recheck, to fix a CI script test failure (T53 escape guard) at Step 8.

Change: in `src/floor-plan-maker.html`, inside the Escape branch of `onKeyDown` ([SEC:keyboard]), two lines were added before the drag/selected reset:

```
var escTag = ((e.target && e.target.tagName) || "").toUpperCase();
if (/^(INPUT|TEXTAREA|SELECT)$/.test(escTag)) return;
```

Reason: the existing guard `if (typing) return;` sits earlier in the function, outside the 6-line window that `scripts/test_T53_escape_guard.py` scans; the added lines make the field guard explicit inside the branch (no behavior change for non-field targets; returns early when focus is in a field). Gate was rerun: 455 tests passed, GATE EXIT 0. Receipts re-signed, headers/counts/status refreshed, verify OK.

Read only:
- `reports/review/batch-42-post-qa-fix.md` (change list and evidence)
- `src/floor-plan-maker.html` around the `function onKeyDown` block (search `function onKeyDown`; do not read the whole file)
- `scripts/test_T53_escape_guard.py` (small)

Check: the change is minimal and safe, does not alter Escape behavior for a focused field (already ignored by `typing`), keeps docs/JSDoc true, no new request/storage/sink, and the gate log ends `GATE EXIT 0`.

Write `reports/review/batch-42-post-qa-review.md` (<= 20 lines) with a heading, what you read, findings (or none), and one final line: `Verdict: CLEAN` or `Verdict: FAIL n`. Do not edit any other file, do not commit or push.
