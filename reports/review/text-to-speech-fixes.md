# Fixes — text-to-speech (batch-25 Step 3 FIXER / DEPENDENT_REVIEW)

- S2-1 (High) [SEC:voices] 605, [SEC:speak] 703-707: `loadVoices` now keeps only `localService === true` voices; `speakChunk` aborts with new `MSG.NO_LOCAL` (shown as error) when the selected voice is missing, not local, throws on assignment, or `u.voice !== voice`; no browser-default fallback. NO_VOICES text now says online voices are not used. Verified by reading the edited blocks (static only, no browser run; `node --check` not run). Fixed.
- L3-1 (Low) [SEC:speak] 713: status set before `speakChunk` in `onend`. Fixed.
- L3-2 (Low) [SEC:voices] 628: voice index kept by position after a late `voiceschanged`. Accepted: rare, Stop/Play recovers, and the new local-voice check in `speakChunk` still blocks non-local voices.
- Build report tag table lists 7 of 21 anchors (all 7 lines correct). Not wrong, only partial; builder report left unedited.
- Shared file needs: none.

## Step 6 round 1
- Q5-1 (Med) [SEC:speak] 703-705: voice select value now used only if it matches `/^\d+$/`; empty or invalid selection gives no voice, so `speakChunk` ends with `MSG.NO_LOCAL` and never calls speak. Reopened S2-1 closed. Static read only. Fixed.


Freebuff fix needed: Playwright Chromium launch fails with spawn EPERM before navigation; restore browser process launch and rerun Q5-1 empty/invalid and valid-local selection checks.
