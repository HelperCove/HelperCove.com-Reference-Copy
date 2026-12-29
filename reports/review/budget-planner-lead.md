# budget-planner — lead report (batch-14, Step 3 REVIEWER / BLIND_AUDIT, Claude Sonnet)

Scope: tag table matches the 37 `[SEC:]` anchors (Grep). Read parse-money, backup, download, copy; static greps for sinks, storage, network, Number() uses.
Clean: CSP equals P0; no innerHTML/outerHTML/eval/new Function; no storage or fetch; only external hrefs are the Inspect and ledger links; Number() inputs go through regex-checked strings; download names fixed; clipboard has a fallback.

| ID | Sev | Where | Problem | Fix | Status |
| :-- | :-: | :-- | :-- | :-- | :-: |
| L3-1 | Med | [SEC:backup] L1212-1243 | `parseBackup` checks `app` but never `version`, though the build report says "app id + version check". | Reject a non-matching or missing version with a MSG text. | Open |
| L3-2 | Med | [SEC:backup] L1217-1222 | Row cap counts only top-level rows. `income` and `categories` inside each budget are not counted or capped. | Count nested rows in the cap; slice nested lists. | Open |
| L3-3 | Low | [SEC:backup] L1224,1239 | Dates are matched by regex only, so `2026-13-45` passes. | Validate with the dates helper. | Open |

Not run: browser, real clipboard, real file picker.
