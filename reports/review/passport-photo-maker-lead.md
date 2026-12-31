# passport-photo-maker — lead review (Step 3 REVIEWER, BLIND_AUDIT, Claude Sonnet, 2026-12-31)

Read: brief, spec, build report, whole page in 200-line blocks. Security report not opened before this was written.

Checked OK: CSP equals P0; 24 `[SEC:]` anchors match the tag table (anchor and tag lines all correct); JSDoc on every function; no innerHTML/eval/storage/network; spec messages, limits, presets, sources and date line, FAQs, SEO title and description match; all 11 spec cases hold by reading the pure functions (base crop 544.44x700, clampPan 200/-200, sheet 6 x 588 with cuts 600 and 600/1200, filenames, colours); shell order, hue class, .keep block, footer with ledger link and 2 closed panels, theme button, `[data-web-only]` hidden on file://.

Findings (ID | sev | anchor+line | problem | fix | status)

- L3-1 | Med | [SEC:events-pointer] 1565 | The 61st brush stroke does `state.strokes.shift()`, then `replayMask()` redraws only the kept strokes. The oldest stroke's erase/restore therefore vanishes from the preview and export, so the picture changes by itself. | Fold the dropped stroke into a base mask canvas (`state.maskBase`) before shifting; `replayMask` starts from that base; `resetMask`/`resetAll` clear it. | Open
- L3-2 | Low | [SEC:export] 1207 | Spec says export from original pixels; the page exports from the 2000 px working copy. Output is at most 4000 px, so quality loss is small for common sizes. | Accept; working-copy cap is the spec's own memory limit. | Open
- L3-3 | Low | [SEC:events-controls] 1428 | Status strings ("Photo rotated...", "Photo flipped...", "Undo.", "Redo.") are literals, not in the MSG object. | Accept; copy is short and fixed, no behaviour effect. | Open
- L3-4 | Low | Zone 2 line 162 | `role="button"` drop zone contains a real button (nested interactive). Keyboard works once (keydown handler prevents the second click). | Accept; screen-reader noise only. | Open
- L3-5 | Low | Zone 2 line 172 | `#preview-empty` is never shown (dead markup). | Accept; harmless. | Open

Tag table: correct, nothing to report.
