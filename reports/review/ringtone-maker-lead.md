# Ringtone Maker — Step 3 lead review (REVIEWER / BLIND_AUDIT)

Read: brief, spec, build report, Zone 3 (250-572), Zone 4 blocks (575-1547), markup 120-245. Not run in a browser.
Tag table: all 35 [SEC:] anchors in the page match the table (Grep). Tag lines in the table match.
Spec match: messages, limits, WAV layout (44 B header, 88244 / 529244 totals), parseTime/formatTime, SEO title/description, 3 FAQs all match. CSP/no storage/no innerHTML: none found in the blocks read.

| ID | Sev | Anchor + line | Problem | Fix | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| L3-1 | High | [SEC:events-wire] 1495-1499 | `#format` has only the WAV `<option>` (line 175); no code adds "M4R (iPhone)" when `canEncodeM4r()` is true. M4R export (`recordM4r`, spec test 9, FAQ 2) cannot be reached. | In `initRingtoneMaker`, when supported, create the option with createElement + textContent and append; else keep the note. | Open |
| L3-2 | Low | [SEC:events-load] 1029-1106 | After a failed load, choosing the same file again does not fire `change` (input value kept). | Accept: rare, user can pick another file or reload. | Open |
| L3-3 | Low | [DECISION] fades 433 | Ramp is i/(N-1) not spec i/N; spec test 6 (first sample 0, last ramp sample = source) needs this. Fade-out ends at 0, the spec formula (N-i)/N ends at 1/N. | Accept: decision documented; both meet test 6. | Open |
| L3-4 | Low | [SEC:events-load] 1058 | A file dropped while busy is ignored with no message. | Accept: busy state is short; button state shows it. | Open |

No High/Med found in Design B, contrast or layout by code reading (CSS and 320/768/1280 px not rendered here; left to Step 5 QA).
