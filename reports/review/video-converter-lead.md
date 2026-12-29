# video-converter - Step 3 lead review (BLIND_AUDIT, Claude Sonnet, 2026-12-28)

Scope read: Zone 1-2 (lines 1-274), vendor stub tail 336-340, Zone 3 343-1167, Zone 4 1169-1650. Vendor body (276-335) not read (inlined Mediabunny, per build report).
Tag table check: all 25 `[SEC:]` anchors (Grep) match the build report list and lines; tag lines 345/368/691/788/1035-1037/1362 are true. Notes true: JSDoc on named functions, one MSG object, LIMITS constants, textContent only, no storage, P2 CSP exact.
Rubric 1-7: no High or Medium finding. Design B shell order, hue class, keep block, 2 closed details, theme button and file:// web-only hiding match the code. Contrast tokens are the shared ones (not measured here: gate/QA).

| ID | Sev | Anchor + line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:file-load] 1372 | Two files dropped in quick succession: `handleFile` has no loading guard, so the second call can `releaseSource()` while the first `loadSource` is still awaiting; the first result then overwrites state and the second Input handle is leaked. | Add a `state.loading` flag (needs a state field and a MSG line). Not done: rare, no data loss. | Open (Accept) |
| L3-2 | Low | [SEC:load-source] 806-815 | `loadSource` throws UNSUPPORTED after `new MB.Input` without `input.dispose()`; the handle is freed only by GC. | Dispose in a small catch. Not done: Mediabunny holds only a Blob reference. | Open (Accept) |
| L3-3 | Low | [SEC:file-load] 1373 | A file dropped or picked while converting is ignored with no message. | Show a status line. Not done: Cancel is visible and the job keeps its status. | Open (Accept) |
| L3-4 | Low | [SEC:convert] 1052 | Whole output is held in RAM (BufferTarget); a 30-minute 1080p "better" file is about 2.7 GB. Phone warning exists only above 300 MB input. | Same as the live tool (decision [DECISION] in notes); document only. | Open (Accept) |
| L3-5 | Low | [SEC:messages] 409 | `MSG.NO_CLIPS` is unused (leftover from the shared engine). | Delete the line; harmless. | Open (Accept) |
| L3-6 | Low | Zone 2 CSS 112 | `.preview` uses literal `#000000` instead of a token (video letterbox black, same in both themes by design). | Keep; a video frame is black by definition. | Open (Accept) |

Not run here (rule: read-only review, no gate rerun): real conversion, audio track, MP4 encode, 320/768/1280 px screenshots. Build report says they were not run for audio and MP4; QA (Step 5) should cover them.
