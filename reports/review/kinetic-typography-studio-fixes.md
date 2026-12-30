# kinetic-typography-studio — Step 3 fixes (Claude Sonnet, 2026-12-30)

- L3-1: Escape handler returns early when the event target is a TEXTAREA, INPUT or SELECT. Checked by code read. Fixed.
- L3-2: clamp JSDoc EDGE note reworded. Fixed.
- L3-3: Accepted. The `[SEC:time]` anchor sits above `[SEC:preset]`; it covers the next block and the build report lines are correct.
- L3-4: Accepted. Changing duration during export is a user action; the recording still stops and saves a consistent final frame.
- S2-1: stagger, duration and size handlers use Number() with the existing isFinite check and clamp. Fixed.
- S2-2: captureStream and MediaRecorder construction share one try; rec.start() has its own try. Both failure paths stop tracks, clear exporting, re-enable buttons and show MSG.unsupported. Checked by code read; failure injection not run. Fixed.

Build report tag table: anchor lines now shift by about +12 below the export block; anchors and order unchanged. No shared-file change needed.
