# remove-background build report (rank 6, P0, no AI)

Builder+Annotator: Freebuff Desktop (Claude) 2026-12-24 reports/review/remove-background-build.md
Base: old top-10 pilot src (plain-JS cutout, no model), brought to the v2 standard. Behaviour unchanged.

## Size and shape
- src: 116,506 B raw / 32,652 B gzip (dist size not measured here; build not run by this agent).
- Zones: 1 Y, 2 Y, 3 Y, 4 Y (markers exact). Named functions: 49, all with JSDoc headers. `[SEC:]` anchors: 49, unique.
- One MSG object (all status, error and warning text). Named constants for every cap. CSP meta: exact P0, unchanged.
- Design B "Signs": shared CSS pasted from todo/signs-1.md; body `tool hue-img`; header, .band, .controls, .keep, .prose, .foot.

## Tag table (line numbers in src/remove-background.html)
| Tag | Lines |
|---|---|
| [SECURITY] | 532, 1004, 1075, 1126, 1355, 1448, 1546, 1626, 1739, 1858 |
| [LIMIT] | 432-448 (constants), 548, 842, 1448, 1626 |
| [DECISION] | 128, 451 |
| [ASSUME] | none |
| [TODO-REVIEW] | none |
| [PERF] | 19 mentions (seeds, colour cost, flood fill, masks, brush, strips) |

## Features vs live tool (from pilot report)
- Kept: drop + picker, JPG/PNG/WebP, 40 MB cap, original/result panes, Transparent/White/Custom/Blur, feather, keep-largest, crop-to-subject, erase/restore brushes, reset mask, PNG/JPG export, phone block above 12 MP, guide, FAQ + JSON-LD, theme toggle.
- Added by pilot: Tolerance slider, Blur background, Remove background retry, progress + Cancel, plain error messages.
- Dropped: AI subject detection (old 4.6 MB U-2-Net ONNX). [DECISION] No-AI cutout ships now; the AI twin (remove-background-ai, P1) is a later follow-up.
- Tightened: working/output cap 12 MP, mask computed at 1.2 MP.

## Self-check (temp Playwright script outside the repo, Chromium, temp copy with image-io inlined)
- 58/58 checks passed: auto cutout, fill modes, feather, brush + reset, PNG download name, Big 5 (empty, wrong type, corrupt, >40 MB, emoji + `<script>` file name), 320/375/768/1280 no sideways scroll, theme toggle, zero outside requests, no console/page errors, file:// hides .keep and drops link targets.
- CSP meta present and equal to P0. No innerHTML use (only the word in a comment). No storage, no network.
- Not checked: build/stamp (not run by this agent), Cancel mid-run, phone-width 12 MP block, real dist minify, Firefox/Safari.

## [IMPROVE] / [DECISION]
- [IMPROVE] AI twin (P1, remove-background-ai) with a real local model; this page stays the no-AI fallback.
- [DECISION] The old header privacy badge and old CSS/DOM were replaced by the Signs shell; all ids, hooks, messages and limits kept.
