# Post-QA fix list — batch-42 (Step 8 CI)

- Trigger: PR #39 CI run 53321757647 failed at the script test step: `T53 escape guard: 216 pages checked, 1 failing` → `floor-plan-maker.html` Escape branch.
- Change: `src/floor-plan-maker.html` [SEC:keyboard] `onKeyDown` Escape branch: added `var escTag = ((e.target && e.target.tagName) || "").toUpperCase(); if (/^(INPUT|TEXTAREA|SELECT)$/.test(escTag)) return;` before the drag/selected reset. The earlier `if (typing) return;` already skipped fields; this makes the guard visible inside the 6-line test window. No behavior change for non-field targets.
- Evidence: `python -I scripts/test_T53_escape_guard.py` → 216 pages checked, 0 failing; gate rerun → 455 passed, `GATE EXIT 0` (`reports/review/batch-42-gate.txt`).
- Post-change refresh: ledger snapshot for floor-plan-maker updated (new SHA/size); receipt re-signed via `resign_batch42_fix.py`; headers, README counts (197 tools, 169 PASSING, 28 unsigned, 213 pages), status page and verify all pass. Independent review: `reports/review/batch-42-post-qa-review.md`.
