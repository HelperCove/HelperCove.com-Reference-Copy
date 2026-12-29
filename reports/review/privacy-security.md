# Privacy — Step 2 SECURITY / BLIND_AUDIT
Model: Codex | Date: 2026-12-27 | Static source audit; no network requests or runtime tests.
| ID | Severity | Location | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:contact]+120 | mailto link lacks required rel="noopener noreferrer". | Add the required rel attribute. | Open |
| S2-2 | Med | [SEC:local-ai]+108; footer+132 | Footer promises 0 requests and blocked connections for every tool, contradicting AI model loads and the approved checklist. | Scope verification wording to P0 pages and disclose P1 model requests. | Open |
| S2-3 | Low | [SEC:inputs-local]+90; CSP+25; build tag table lines 16-24 | Tag table gives CSP as line 21 and excludes the content paragraphs at 92/96/100/104/108/112/116/120. | Correct the review scope mapping in the permitted later workflow. | Open |
Checks: P0 CSP matches expected policy, including connect-src 'none'; all nine SEC anchors are listed.
Checks: no network/storage/API sinks, forms, meta refresh, unsafe HTML/eval sinks or user-data DOM sinks; theme uses textContent and fixed attributes.
Checks: internal files and #main exist; HTTPS support links have required rel; both footer details are closed and support links are plain.
Checks: hello@helpercove.com only; no Gmail, rival names or prices; approved content present except the footer contradiction above.
Fixes: none.
Verdict: FAIL 3

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2026-12-27
Scope: Step 3 diff and round 1 fixes; static recheck of changed security blocks only.
- S2-1 — Fixed: [SEC:contact]+120 has rel="noopener noreferrer" on mailto:hello@helpercove.com.
- S2-2 / L3-2 — Fixed: footer+132 scopes 0 requests to non-AI pages and names helpercove.com/models/ requests for AI pages; details remains closed.
- L3-1 — Fixed: [SEC:local-ai]+108 removes the unverified metadata/no-AI link sentence; approved model origin and SHA-256 wording retained.
- S2-3 remains Accepted per existing disposition; unchanged build report not reopened.
No new security issue in the rechecked blocks. No source edits or runtime tests; no receipt-only open finding requiring validation.
CLEAN
