# Lead review — privacy (Step 3 REVIEWER / BLIND_AUDIT), 2026-12-27
Scope: src/privacy.html lines 1-166 (full page, 166 lines). Tag table checked: all 9 `[SEC:]` anchors (90-118, 139) listed.

Rubric 1-7: CSP = P0 exact (L25); one H1; 8 H2; no storage/network/sink tokens; theme IIFE with JSDoc; tokens only; no web fonts, gradients, shadows. Checklist lines all present and true. Links: about, contact, terms, status, index exist in src/; mailto and 3 https support links have rel="noopener noreferrer". No Gmail, no rival names or prices.

Findings
- L3-1 | Med | [SEC:local-ai] L108 | Unverifiable claim "Each AI page names the model, its size and its licence, and links to a no-AI version" is not in the approved checklist; a false privacy-page statement is a trust risk | remove the sentence | Open
- L3-2 | Low | footer L132 (no SEC anchor) | "You will see 0 requests" for any tool contradicts the AI section (model files load from helpercove.com/models/); checklist bans a 0-requests claim about AI loads | shared template footer text; reword on every page, not here alone | Open
- L3-3 | Low | Zone 1 L13-16 | Audit receipt still pending: expected, ledger and later steps stamp it | none | Open

Notes: tag table line numbers match the file. No High findings.
