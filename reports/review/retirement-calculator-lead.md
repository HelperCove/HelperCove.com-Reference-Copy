# Lead review (blind) — retirement-calculator — Step 3, Claude Sonnet, 2026-12-26
Read: build report, Zone 3 and Zone 4 script (lines 283-1038). Not read yet: security report. CSS/markup/Design B not re-read here (no browser run in this step).

Checked and true: 20 [SEC:] anchors match the build report list; 32 JSDoc blocks present; Number() reads only after regex + isFinite (parseNumber); no innerHTML/eval/new Function/storage/network; textContent only; fixed download name SUMMARY_FILE; copy/download/reset/Escape wiring matches JSDoc; overflow gives tooLarge, never NaN; theme in memory only; file:// hides [data-web-only].

| ID | Sev | Where | Problem | Fix | Status |
| :-- | :-: | :-- | :-- | :-- | :-: |
| L3-1 | Low | build report tag table | Anchor lines drift by 1-5 from the file after line 440 (e.g. parse-money 441 not 440; events-input 779 not 777; export-download 873 not 869; web-only 1023 not 1018). The table is a builder file and may not be edited. | Note only; use Grep `[SEC:` for the true lines. | Open |
| L3-2 | Low | [SEC:parse-money] 456, 462-464; [SEC:parse-rate] 483, 489-491 | Range and "Enter ..." error strings are built inline, not in MSG, despite the "one MSG object" rule. Wording equals the live tool. | Accept: moving them would change no behaviour and risks the parity the builder verified (400 random cases). | Open |
| L3-3 | Low | [SEC:parse-money] 457/484 | Optional blank fields silently count as 0 (same as live). | Accept: intended parity. | Open |

No High or Medium findings. No edit to src needed.
