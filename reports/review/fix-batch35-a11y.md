# batch-35 accessibility fixes (T42 CI failure)

Date: 2027-01-01
Branch: `climb-200` (PR #31)
By: Freebuff (Buffy)

## Why

CI `build-and-verify` on PR #31 failed in `scripts/test_T42_accessibility.py`
(2 pages, 2 issues). The new batch-35 pages had a Label in Name mismatch
(WCAG 2.5.3): the aria-label on the drop zone did not contain the visible text.

- `src/ringtone-maker.html`: `#drop-zone` (`role="button"`) aria-label was
  "Drop an audio file here, or press Enter to choose a file"; visible text is
  "Drop an audio file here, or use Choose audio file above."
- `src/video-crop-resize.html`: `#dropZone` (`role="button"`) aria-label was
  "Add a video file: drop a file here or press Enter to choose a file"; visible
  text is "Drop a video here or choose a file ...".

## Changes

- `src/ringtone-maker.html`: removed the overriding `aria-label` from
  `#drop-zone` so the visible text names it (same pattern as the T42 drop-zone
  fix in `src/movie-maker.html`).
- `src/video-crop-resize.html`: removed the overriding `aria-label` from
  `#dropZone` for the same reason.
- `src/{mp3-tag-editor,ringtone-maker,subtitle-editor,voice-changer}.html`:
  category breadcrumb linked to missing anchor `index.html#text`; now points to
  `writing-tools.html` ("Writing and text"), same as the batch-31 fix.
  (`scripts/check_site_quality.py` had 4 problems before this change.)
- `src/subtitle-editor.html`: the "Match case" checkbox label was about 22 px high
  on a phone (Playwright `verify_fixes.spec.js`: controls at least 24 px high).
  Added `.fld label[for="match-case"]{display:flex;align-items:center;min-height:1.75em}`.
- Ran `scripts/build_and_stamp.py` to rebuild dist and refresh
  `manifests/tools.json` and `src/status.html`.
- Re-signed `reports/{ringtone-maker,video-crop-resize}.json` (new
  `sha256_dist` plus a `resignoffs` row). The 3 other batch-35 pages
  (`mp3-tag-editor`, `subtitle-editor`, `voice-changer`) got their receipt
  `sha256_dist` refreshed too, because the earlier receipt-header refresh
  commit changed their built hash. All 5 stay `BUILT-NOT-SIGNED`.
- Appended a re-sign-off line to each of the 5 `audit/<slug>/AUDIT.md` files.

## Checks

```text
T42 accessibility: 185 pages checked, 0 failing
```

*(Post-fix run of `python -I scripts/test_T42_accessibility.py`.)*
