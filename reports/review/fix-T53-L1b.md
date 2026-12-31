# fix-T53-L1b: Escape guard misses found by T41

Follow-up to fix-T53-L1.md. Branch `fix/T53-escape-misses`, date 2026-12-31.

## What T41 found

The T41 cross-browser keyboard sweep (`reports/review/fix-T41.md`) typed `12345` in the first editable field on every
page and pressed Escape. Three tool pages still wiped or reset the field:

- `graphing-calculator`: the `#calcInput` keydown handler cleared the focused input on Escape.
- `qr-code-generator`: the document Escape handler checked only `SELECT`, so INPUT and TEXTAREA were cleared.
- `wallpaper-calculator`: the document Escape handler reset the form even when focus was in an input (the INPUT check
  on its Enter branch made the static scan think it was guarded).
- `audio-converter` (same class): its Escape handler checked only `SELECT`; now it ignores INPUT, TEXTAREA, SELECT and
  contenteditable like the others.

## Changes

- `src/graphing-calculator.html`: Escape inside `#calcInput` does nothing; the clear-on-Escape branch is removed.
- `src/qr-code-generator.html`: `onEscapeKey` ignores input, textarea, select and contenteditable; comment updated.
- `src/wallpaper-calculator.html`: `onKeydown` ignores Escape inside a form field before `resetAll()`; comment updated.
- `src/audio-converter.html`: `onKeyDown` ignores input, textarea, select and contenteditable; comment updated.
- `scripts/test_T53_escape_guard.py`: now requires a guard that covers INPUT, TEXTAREA and SELECT together (a single
  tag check is no longer enough), ignores Enter-only lines, and treats `.value = ""` and `clearCurrent()` as
  destructive. Proof: with the old four pages copied into a temp tree the check fails all four; on this tree it passes
  (157 pages, 0 failing).
- `scripts/verify_T53_escape.spec.js`: adds `graphing-calculator`, `qr-code-generator` and `wallpaper-calculator`.

## Re-sign-off

4 receipts (`graphing-calculator`, `qr-code-generator`, `wallpaper-calculator`, `audio-converter`): `sha256_dist`
updated, one `resignoffs` row (report `reports/review/fix-T53-L1b.md`), one line appended to `audit/<slug>/AUDIT.md`.
138 PASSING, 0 BUILT-NOT-SIGNED.

## Gate

`reports/review/fix-T53-L1b-gate.txt`.
