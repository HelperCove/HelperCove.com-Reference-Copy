# pdf-redactor — fixes log

## Step 3 (Claude Sonnet, 2026-12-31)
Only `src/pdf-redactor.html` was edited. Checked by reading the code paths; no browser run in this step.

- S2-1 (High): Fixed. `renderCurrentPage` now sets `pageBitmap = null` right after taking the render token, so every canvas gesture handler (which returns when `pageBitmap` is null) is blocked until the new page has rendered. Confirmed first: `goToPage` changed `currentPage` and awaited `getPage` while the old bitmap stayed live.
- S2-2 (Med): Fixed. `cancelPassword` now does `openToken += 1`; an unlock in flight then hits the existing `token !== openToken` check and destroys its document instead of reopening it.
- S2-3 (Med): Accepted. The spec says the export is disabled with the message; the page keeps the button clickable and shows `MSG.noBoxes` (recorded as `[DECISION]` at `[SEC:export]`) so keyboard, touch and screen reader users see the reason. Export with zero boxes is blocked either way, and no output is produced.
- S2-4 (Med): Fixed. `drawBoxesOn` now grows each box by 1 px on every side after floor/ceil, clipped to the canvas, as the spec says.
- L3-1 (Low): Fixed. Removed the dead statement `$("pendingPw") ? null : null;` in `loadDocument`.
- L3-2 (Low): Accepted. `formatBytes(9.97 KB)` prints "10.0 KB"; cosmetic, outside the spec's cases (1.5 KB, 1 MB, 0 B all correct).

Shared files: none needed. Build report tag table checked: all 14 `[SEC:]` anchors listed; line numbers shifted by +1 or -1 after these edits.

## Step 6 FIXER / DEPENDENT_REVIEW, round 1 (Claude Sonnet, 2026-12-31)
Only `src/pdf-redactor.html` was edited. Checked by reading the code paths; no browser run in this step.

- S2-1 (High): Fixed. `renderCurrentPage` now draws into a local `nextBitmap` and assigns `pageBitmap = nextBitmap` only after `task.promise` resolves and the render token is still current. `pageBitmap` stays null from the start of the render (set after the token) through getPage and rendering, and stays null if the render fails or is superseded, so all gesture handlers (which return on null `pageBitmap`) stay blocked until the current page has painted. Rapid page changes: a superseded render returns before publishing.
- S2-2, S2-4: Fixed in Step 3, confirmed Fixed in Step 7; unchanged. S2-3: Accepted in Step 3; unchanged.
