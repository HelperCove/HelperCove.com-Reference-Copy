# Lead review — typing-test (batch-10, Step 3 REVIEWER / BLIND_AUDIT)
Scope: engine 276-539, copy/download 731-813, input/finish/reset/duration 851-1000 of `src/typing-test.html`. Tag table lists all 30 `[SEC:]` anchors (Grep checked). Written before opening the security report.
Not checked by me: CSS/markup, theme and web-only blocks (1002-1208), Design B visuals, contrast, 320/768/1280 px. Those stay as the builder reported them.

Checked and fine:
- Formulas: `wpm`, `accuracy`, `computeResults` guard non-finite, zero time, negative values. `correct` clamps to 0..typed.
- `validateDuration` uses `Number()` and an allow-list, so no free numeric input. No eval, no `new Function`, no storage, no network in the blocks read.
- Download name fixed (`DOWNLOAD_NAME`); object URL revoked; messages come from `MSG`; limits named in constants.
- Paste and drop blocked; IME composition handled; newlines flattened; input capped.

| ID | Sev | Anchor + line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:render-summary] 815 | Anchor sits above `startTimerIfNeeded` (timer start), not the summary rendering. The notes do not match the code. | Move the anchor to the timer function, or rename it. | Open |
| L3-2 | Low | [SEC:events-input] 851 | One anchor covers `finishTest`, `resetTest`, `setDuration`, `nextPassage`, which are not input events. Summary rendering lives in `finishTest` with no anchor of its own. | Add `[SEC:render-summary]` above `finishTest`. | Open |
| L3-3 | Low | 908-910, 372 | A very fast finish (e.g. one char in 0.05 s) gives an extreme WPM. Same as live; every value stays finite. | None. | Open |
