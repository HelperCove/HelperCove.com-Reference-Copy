# Time Zone Converter — Step 3 Lead review (batch-37, blind)

Reviewer: Claude Sonnet, 2027-01-01. Read: brief, spec, build report, page lines 502-1075 (zones, formatters, parse-input, resolve-wall, planner, summary). Zone 4 controller (1075-1743) and CSS/markup NOT read in full; controller/design claims rest on the builder's Playwright run.

## Spec match (Zone 3)
- Offset, offsetLabel, wall-time resolution (18 h probes, ok/overlap/gap, gap = wall UTC - offset before): match spec.
- periodFor 540-1020 green, 420-540 and 1020-1320 amber: match. slotIsGood (same day, weekday, start >= 09:00, end <= 17:00): match.
- validDateString 1970-2100 real date; validTimeString HH:MM 00-23/00-59: match.
- bestWindows end = hour after last good column: matches spec decision.
- Zone list merges FALLBACK_ZONES and validates each with Intl: match.

## Findings
| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | build report tag table | Table lists 11 tags but has no per-anchor line ranges for the 27 [SEC:] anchors (same gap as S2-1) | Not a source defect; accept | Open |
| L3-2 | Low | [SEC:planner] 972 | bestWindows treats a hour-by-hour run as one window; with 90 min duration the window end is last start + 1 h, not + duration | Spec-consistent [DECISION]; accept | Open |

| L3-3 | Low | [SEC:events-controls] 1424 | onSourceChange JSDoc says it falls back to the browser zone; code keeps the current zone | Correct the comment | Open |

No High or Medium source defects found in the blocks read (Zone 3 plus controller lines 1396-1591; sink grep clean). Not verified by me: Zone 4 wiring, CSS contrast, 320 px layout, file:// saved copy.
