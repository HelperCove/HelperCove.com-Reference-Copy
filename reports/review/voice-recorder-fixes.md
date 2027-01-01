# voice-recorder — Step 3 fixes (FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2027-01-01)

- S2-2 (Med, [SEC:silence] `detectSilenceTrim`): Fixed. Windows now `Math.ceil(len / win)`, the scan is bounded by the real channel length, and the trailing trim point comes from sample boundaries (`tailStart / sr`). JSDoc EDGE line updated. Node results on the changed code:
  - 882 quiet samples + 1 audible sample at 44.1 kHz: wholeQuiet false, start 0, end 0.02 (was wholeQuiet true).
  - Spec test 3 (1.0 s silence, 1.0 s tone at -12 dBFS, 1.5 s silence, -45 dBFS, 0.3 s): start 1, end 2, 175 windows.
  - 2.0 s clip + 500 quiet tail samples, tone at 0.5 s to 1.5 s: start 0.5, end 1.5, partial window counted (101 windows).
  - Loud last sample in a partial window: end 2.011 (tail kept).
  - 1.0 s mono: 50 windows (spec test 2). All-zero 883 samples: wholeQuiet true.
- S2-1 (Low, tag table scope): Accepted. Not a source defect. The build tag table lists annotation lines only. The lead review checked all 29 `[SEC:]` anchors against the page (constants through init) and the table's line numbers are correct. The anchor list is in the ledger Entry #3. Browser checks stay with Step 5.
- L3-1 (Low, `processChannels` `engine` parameter): Accepted. JSDoc already says reserved and unused; the behaviour is true to the note.
- L3-2 (Low, browser checks not run): Accepted. Headless step; microphone, drag, theme, 320/768/1280 px and file:// checks belong to Step 5 QA.
- Shared files: no change needed. Only `src/voice-recorder.html` edited.
