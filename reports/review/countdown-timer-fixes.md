# countdown-timer — fixes (batch-13)
- S2-1 (Low): added `MAX_LAPS = 500` with [LIMIT] tag, `MSG.lapLimit`, cap check in `swLap`, status message in `addLap`. Known by code read only; no browser or Node run this step. Fixed.
- L3-1 (Low): `formatInputParts` now treats non-finite ms as 0, so JSDoc is true. Code read only. Fixed.
- L3-2 (Low): `?duration=` below 0.0005 s rounds to a 0 ms countdown. Only a hand-edited link can cause it; it ends in the normal "Time is up" state with no crash. Accepted.
- Build report tag table: line numbers and all 27 anchors checked, correct (new lines shift later tags by about 6; the table is the builder's and was not edited).
