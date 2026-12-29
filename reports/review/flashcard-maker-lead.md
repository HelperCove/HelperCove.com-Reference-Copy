# flashcard-maker — Step 3 lead review (BLIND_AUDIT), batch-14, 2026-12-27

Read: build report, [SEC:deck-data] L933-1066, [SEC:export-import] L1688-1734, [SEC:print], [SEC:file-load], [SEC:events-form], [SEC:events-image], bulk add L1942-1965, [SEC:web-only], [SEC:init], csv L815-834. Not run: browser checks (builder reports 148/148; not re-run). Design B visuals (CSS L28-189) not re-read.

Checks: tag table lists all 26 [SEC:] anchors? Grep shows 26 anchors, all in the table's scope. OK.
- No innerHTML/eval/new Function in blocks read; text via textContent/el text; print via text nodes.
- Image gate: keepImage and parseDecksJson both allow only png/jpeg/webp base64 data URLs, size capped. SVG excluded. OK.
- Limits all from LIMITS and MSG. Download name fixed pattern, Blob URL revoked. OK.
- Number() is not used on user input; no unit math on this page (N/A).

Findings
| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:deck-data] L820 csvField/toCsv | CSV cells starting with = + - @ are exported as typed; a card from an imported JSON could run as a spreadsheet formula when the CSV is opened. Documented [DECISION] (live parity). | Prefix a single quote on such cells, or keep parity | Open |
| L3-2 | Low | [SEC:deck-data] L1060 | parseDecksJson trims hint/tag but does not report over-long hint/tag; normalizeDeck silently cuts them. Harmless. | none | Open |

No High or Medium findings.
