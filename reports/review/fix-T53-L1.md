# fix-T53-L1: Escape key never wipes typed input

Task: T53 L1 (from fix-T53.md). Branch `fix/T53-escape-guard`, date 2026-12-31.

## Change

One rule for tool pages that reset or clear a form on Escape: Escape does nothing when focus is in a form field
(`INPUT`, `TEXTAREA`, `SELECT`, or a `contenteditable` element). Outside a form field, Escape still runs the same
reset as before. A running job can still be cancelled with Escape.

Guard added in each Escape handler:

```js
if (e.key !== "Escape") return;
var escTarget = e.target || document.activeElement;
var escTag = escTarget && escTarget.tagName ? escTarget.tagName : "";
if (/^(INPUT|TEXTAREA|SELECT)$/.test(escTag) || (escTarget && escTarget.isContentEditable)) return;
```

Each handler's doc comment (`EDGE:`) was changed in the same edit where it claimed "Escape resets from anywhere".

## Pages changed (65 tools + 2 templates)

- The 69 pages listed in fix-T53.md were checked one by one. 61 needed the guard.
- 4 more pages had an unguarded Escape reset and got the guard too: `compound-interest-calculator` (only excluded its
  fallback text box), `fence-calculator` (Escape branch after the Enter check), `topsoil-calculator` (same pattern),
  `html-to-pdf-converter` (inline reset, no check).
- 2 templates guarded for new pages: `src/template-master.html`, `src/template-ai.html`.
- In total 65 tool pages changed + 2 templates.

### Listed pages that were left as they are (8)

- `barcode-generator`: already guarded (event.target tag check).
- `retirement-calculator`: already guarded (INPUT/TEXTAREA/SELECT/isContentEditable).
- `word-counter`: already guarded (ignores its textarea and both sliders).
- `layered-image-editor`: its keydown handler already exits for INPUT/TEXTAREA/SELECT; its only Escape use cancels an
  inline layer rename (does not clear the form).
- `flashcard-maker`: Escape closes an open panel, cancels an inline edit, or flips the card back; it does not clear
  the study form.
- `gif-maker`: Escape only cancels a running encode.
- `pdf-to-word`: Escape only cancels a running conversion.
- `rent-vs-buy-calculator`: Escape only hides the copy fallback message.

Other Escape uses that stay: cancel branches of `mp4-to-mp3`, `powerpoint-to-pdf`, `video-compressor` (Escape inside a
field also cancels a running job when one is active; the reset branch is guarded).

## Check (new)

`scripts/test_T53_escape_guard.py`: scans every inline script in `src/*.html`. For each Escape decision, it fails if
the next lines call a reset/clear/sample without a field guard. It reports 157 pages checked, 0 failing. It is added to
the CI "Script tests" step and to the coordinator gate. `scripts/verify_T53_escape.spec.js` checks the built pages in
Chromium: typing in a field then pressing Escape keeps the value; Escape outside the field resets it.

## Re-sign-off

65 receipts: `sha256_dist` updated to the new build hash, one `resignoffs` row (report `reports/review/fix-T53-L1.md`,
reason: T53 L1 Escape guard in `src/<slug>.html`, gate output in `reports/review/fix-T53-L1-gate.txt`), one line
appended to `audit/<slug>/AUDIT.md`. No status was set by hand; statuses come from `scripts/build_and_stamp.py`.
Before: 138 PASSING. After: 138 PASSING, 0 BUILT-NOT-SIGNED.

## Gate

`reports/review/fix-T53-L1-gate.txt`.
