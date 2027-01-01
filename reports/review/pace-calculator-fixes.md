# pace-calculator — Step 3 fixes (Sonnet)

- S2-1 / L3-1 (Med) Fixed: `MAX_FIELD_CHARS` = 24 cap before regex/Number in parseWholeField and parseDistance; distance regex now `^(?:\d+(?:\.\d*)?|\.\d+)$` (no overlapping runs). Node: 5000-char distance -> {ok:false, distanceRange} in 0 ms; 30 nines in a whole field -> "Enter numbers only"; "0."+21 zeros+"5" (24 chars) -> ok 5e-22; "5." -> 5, ".5" -> 0.5, "1000.5" -> range, "5.5.5" -> "Enter numbers only".
- S2-2 / L3-2 (Med) Fixed: `resultIsFinite()` + `MSG.tooExtreme`; render() hides result, clears splits and copy text and shows the message. Node: compute(pace, 5e-324 km, 1500 s) -> finite=false (pace Infinity), so the message shows. Default 5 km/25:00 -> finite, 5:00 /km, 8:03 /mi; Half at 5:00 -> 1:45:29. No minimum distance invented. With the 24-char cap a full-decimal 5e-324 can no longer be typed; the guard stays as a second layer.
- L3-3 (Low) Accepted: spec hub path vs brief path; not a source defect.
- Not run: browser, layout, theme checks.
