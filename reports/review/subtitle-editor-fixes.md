# Step 3 FIXER — subtitle-editor (Claude Sonnet 5.5, 2027-01-01)
- L3-1: `snapshot()` now sets Undo enabled and Redo disabled. Read-checked only. Fixed.
- L3-2: `parseShiftInput` uses trim + Number(); `1.5abc` and empty give MSG.shiftBad. Read-checked only. Fixed.
- L3-3: Accepted: spec says an export mismatch blocks the download.
- S2-1: Accepted: tag table (build report) omits [SEC:] anchors; not source. All 49 anchors were found by Grep and their blocks read.
- S2-2: tag pattern changed to `/<[^<>]*>/g` (linear). Fixed.
- Node runs: NOT done. The session blocked running node on a script in the system temp folder (permission). Planned examples: `Hello <b>VTT</b>` -> 9; `a<b` -> 3; 5 MB of `<` fast; shift `1.5` -> 1500, `-2` -> -2000, `1.5abc`, empty and `0` -> rejected. A leftover script `se_t.js` sits in the system temp folder (outside the repo) and could not be deleted.
- Shared change needed: none.

# Step 6 FIXER — round 1 (Claude Sonnet 5.5, 2027-01-01)
- L3-2: `parseShiftInput` now converts to milliseconds first, then bounds the result to [-MAX_MS, MAX_MS] (a non-finite product maps to +/-MAX_MS by sign). `shiftCues` already clamps cue times to [0, MAX_MS], so a huge shift behaves like the largest shift. Fixed.
- Node run on the real function extracted from src/subtitle-editor.html: `1.5` -> 1500; `-2` -> -2000; `1.5abc` -> null (rejected); empty -> null (rejected); `0` -> null (rejected); `1e308` -> 3599999999 (was Infinity); `-1e308` -> -3599999999; `5000000` -> 3599999999.
- Temp script self-deleted from the system temp folder. The old leftover `se_t.js` could not be checked or removed from this session; it is outside the repo.
- Shared change needed: none.
