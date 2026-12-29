# Lead review — text-to-speech (batch-25 Step 3 REVIEWER / BLIND_AUDIT)

Read: build report tag table; page lines 260-1101 (all Zone 3 and Zone 4 blocks) plus CSP/markup greps. Security report not opened before this file was written.

- Tag table: 21 `[SEC:]` anchors in the page (Grep) = 21 in the build report. Table lines 267, 281, 559, 676, 814, 844, 877 match the code. No table error.
- CSP: P2 line present, `connect-src 'none'`. No innerHTML/outerHTML/document.write/eval/new Function/storage in the script. Snippet UI uses createElement and textContent.
- JSDoc present on every named function and handler closure; EDGE/WHY lines match the code.
- Design B: tokens only, no gradients, no box-shadow, no web fonts, light and dark token sets, `[data-web-only]` hidden on file:// and the page still runs. No 320/768/1280 or contrast measurement run here (UNVERIFIED, left to QA).

| ID | Sev | Anchor + line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:speak] 713-716 | In `onend`, `speakChunk()` ran before `setStatus(PART)`. If `synth.speak` threw, the error message from `finishSpeaking` was overwritten by "Reading… part N". | Swap the two lines so the status is set first. | Fixed |
| L3-2 | Low | [SEC:voices] 628 | A late `voiceschanged` during playback rebuilds the list; the saved index is kept only by position, so a changed list could point at another voice for later chunks. | None. Rare, no data loss, and Stop/Play fixes it. | Accepted |

High: 0. Medium: 0. Low: 2.
