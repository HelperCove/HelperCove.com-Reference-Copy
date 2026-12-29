# word-counter — Step 3 fixes (Claude Sonnet, 2026-12-26)
S2-1: [SEC:parse-wpm] clampWpm now uses Number(value); blank strings fall back; finite check, rounding and bounds kept. Checked by reading. Fixed.
L3-1: same change as S2-1. Fixed.
L3-2: build report says 32 [SEC:] anchors, page has 33 (Grep); Step 2 also found the tag table omits anchors. Build report not editable here. Accepted, for Step 5 and the router to note.
L3-3: [SEC:web-only] callback parameter renamed el to node. Checked by reading. Fixed.
L3-4: Escape clear outside the box is a documented [DECISION]; Clear is disabled when empty. Accepted.
No shared-file changes needed.
