# Lead review — audio-noise-remover (batch-32, Step 3 REVIEWER / BLIND_AUDIT)

- Reviewer: Claude Sonnet 5.5, 2026-12-31. Page `src/audio-noise-remover.html`, spec `audio-noise-remover.md`. Blind: written before the security report was opened.
- Read: head/CSP/SEO (L1-27), markup (L152-381), constants, messages, format, validate (L404-650), analysis/profile/denoise (L748-1031), filters/normalize/process (L1046-1145), options, clean loop, cancel (L1408-1500, L1766-1914), export and download (L2033-2185), events and init (L2296-2417).
- Not read: lamejs inline block (L385-399), Zone 4 decode/record/canvas/playback bodies, WAV writer body.

## Checks
- Tag table: all 17 tags and 29 `[SEC:]` anchors match the page lines; table is correct.
- CSP is exact P0. Grep: no innerHTML, outerHTML, document.write, eval, new Function, storage, fetch, XHR. Only `createObjectURL` (download blob, spec-required).
- Spec match: limits (100 MB, 300 s), all MSG texts for tests 1-3, 5-7; reduction 0-40 default 24, sensitivity 0.5-3 default 2.2, hum 0/50/60, range clamp to min(duration, start + 10), min 0.1 s; STFT 1024 / hop 256 periodic Hann; gain formula, 3-bin and 0.6/0.4 smoothing, window-squared overlap-add; notch Q 8 at f, 2f, 3f; high-pass 80 Hz Q 0.7071; normalize 0.891 skipped on silence; floor = quietest 10% (min 4) mean power; file names `helpercove-clean-audio-YYYYMMDD`; SEO title, description and 3 FAQs identical to the spec.
- Design B: body `tool hue-av`, band, workspace, `.keep` (Download + Inspect Annotated Source), prose, footer with ledger link and 2 closed panels. CSS tokens only, no gradients, shadows or web fonts. Both themes have token colours.
- Cancel: job ids checked before each chunk and stage; Cancel keeps the last result; export Cancel downloads nothing.
- Not run (read-only review): browser contrast and 320 px scroll were covered by the builder smoke only.

## Findings
| ID | Sev | Anchor + line | Problem | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| L3-1 | Low | markup L305 | Inline `style="margin-top:14px"` on the boundary note | Style is allowed by the P0 `style-src`; moving it to CSS adds no value | Accepted |
| L3-2 | Low | [SEC:canvas] L1333-1334 | Amber range shade uses an rgba tint (alpha 0.30-0.32) | Spec requires an amber shaded range; the legend text names it, so it is not colour-only | Accepted |
| L3-3 | Low | build report | Self-check drops (21.2 dB, 45.1 dB) differ from the spec's "about 12 / 39 dB" | Different fixtures; larger drop is not a defect. QA should rerun test 8 and 9 | Accepted |

No High or Medium findings. No edits to the page are needed.
