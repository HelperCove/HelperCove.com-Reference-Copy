# Lead review — about (batch-22 Step 3, REVIEWER / BLIND_AUDIT) — Claude Sonnet, 2026-12-27
Read: brief, build report tag table, src/about.html L1-165 (whole page). Security report not yet opened.

Rubric: CSP = P0 exact (L25); no storage/network sinks; textContent only; 1 H1; skip link, aria-current, closed details; tokens only (no purple/gradient/shadow/web font); links resolve (index, about, privacy, contact, terms, status); external links https + rel; no Gmail; no /verify/ link; licence line and contact match the checklist; Last updated 2026-12-27 present twice. Content truth vs checklist: all items present.

## Findings
| ID | Sev | [SEC] + line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Med | build report tag table | Table says 183 lines and lists anchors at L82, L112-113, L115, L118, L122-133; page has 165 lines and only `[SEC:theme]` (L138) exists in source. Funding links are L109-111, licence L115, contact L118, footer L122-133. | Add true `[SEC:heading]`, `[SEC:funding-links]`, `[SEC:licence]`, `[SEC:contact]`, `[SEC:footer]` comments in the page at the right blocks. Build report not edited (not mine). | Open |
| L3-2 | Med | [SEC:footer] L131 | "You will see 0 requests ... each tool also works with Wi-Fi off" is a blanket claim; brief forbids a "0 requests" claim that covers AI model loads. | Scope the claim to this page / pages without AI models. | Open |
| L3-3 | Low | [SEC:heading] L101 | Says Status shows size, status and SHA-256 for every published tool; depends on the status generator output (status.html mentions SHA-256 and size). | Accept; true per status.html wording. | Open |

Verdict: FAIL 2 (L3-1, L3-2) + 1 Low.
