# motion-studio — Step 3 lead review (REVIEWER / BLIND_AUDIT, Claude Sonnet, 2027-01-02)

Scope: `src/motion-studio.html` vs spec `motion-studio.md`. Read: head/CSP, Zone 3 limits and MSG, audio math, export helpers, safeComp/transformAt, apply-comp-settings, handle-transform-input, prose and footer. Not run: browser, contrast, 320/768/1280 layout (taken from build report; not re-measured here).

## Checked, no defect
- Title and description equal the spec text. CSP is the exact P2 line. No gradient, shadow, purple, web font or `@font-face` in the source.
- Shell order: band (category link `audio-video-tools.html`), workspace, `.keep` (Download + Inspect Annotated Source, `data-web-only`), prose, footer with ledger link and 2 closed details. Body is `tool hue-text`.
- Limits match spec: 24 layers, 20 files, 100/200 MB, 40 MP, 1800 s, 16..4096 px, 1..600 s, 24/30/60 fps, 180 s export, 1920 px long edge, 500 chars, 128 MB / 64 entries, gain -24..12 dB, fades 0..10 s, min scale 0.0001.
- Audio mix (dB to linear, fades, PCM16 clamp, WAV header 44.1 kHz stereo) and `resolveExportSize` (even sides) read correct.

## Findings
| ID | Sev | [SEC:] + line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:apply-comp-settings] 3446 | `clamp` turns NaN/blank into the minimum, so the `MSG.BAD_NUMBER` guard never fires for width/height/duration. A blank Width silently becomes 16 px. | Test the raw field values for blank/non-finite before clamping. | Open |
| L3-2 | Low | [SEC:handle-transform-input] 3479 | A blank transform field is `Number("")` = 0, so clearing Opacity sets it to 0 instead of showing the error. | Treat a blank field as invalid: message and restore the value. | Open |
| L3-3 | Low | Zone 1 receipt L19 | Lead line still says `pending`. | Update to this step's counts. | Open |
| L3-4 | Low | build report tag table | Risk-tag line numbers are stale (the report says so). Anchor index is current. | Not patched (builder report is read-only for this step). | Open |
| L3-5 | Low | JSDoc blocks, e.g. [SEC:is-num] 731 | `// [SEC:x]` lines sit inside `/** */` comments. Harmless, anchors still greppable. | None. | Open |

No High or Medium findings. Final status after the fixer pass: L3-1, L3-2, L3-3 Fixed; L3-4, L3-5 Accepted. Security report (read after this file was written): CLEAN, 0 findings.
