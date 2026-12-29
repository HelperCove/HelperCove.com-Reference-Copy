# Lead review: image-to-text-ai (Step 3 REVIEWER / BLIND_AUDIT, Claude Sonnet, 2026-12-25)
Written before opening the security report. Source read in full (1,137 lines). Static review only: no browser, no build, no gate rerun.

Rubric (static): CSP P1 line exact in source PASS; hc-models / hc-fallback metas present PASS; no innerHTML/eval/document.write PASS; size + SHA-256 before worker PASS (L385-389); blob worker only PASS; theme memory-only PASS; Design B shell order PASS; contrast / 320-768-1280 px / file:// run UNVERIFIED (no browser).

| ID | Sev | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | High | [SEC:web-only] L1122-1126, #fallback-link L178 | On file:// `applyWebOnly` strips href from every `a[data-home]`, including `#fallback-link`, and the model button stays live. A saved copy shows a dead fallback and tries a model fetch that cannot work. Brief: saved copy must show the fallback twin link instead of the AI. | Drop `data-home` from `#fallback-link` so its href survives; on file: disable `#model-load-btn` and the OCR button and show a message. | Open |
| L3-2 | Med | [SEC:output-text] L528 | `/[ \t]+$/` on each line is quadratic on long space runs followed by a non-space char (hang on hostile OCR text). | Trim trailing spaces/tabs with an index loop. | Open |
| L3-3 | Low | [SEC:ocr-scale] L414-418 | `Math.round` can push the result above 12 MP (3001 x 3999 = 12,000,999) or above 6,000 px. | Use `Math.floor` (still min 1). | Open |
| L3-4 | Low | build report / Zone 1 | Build report says 15 `[SEC:]` anchors; source has 24. Zone 1 Lead/Security/QA receipt lines are placeholders (stamped later). | Notes only; no code change. | Open |
| L3-5 | Low | H1 L162 | Inline `style="font-weight:400"` on `<small>`; rest of page uses tokens/classes. | Polish only. | Open |

Notes true: JSDoc present on every function, tag lines match refreshed table, one MSG object, named constants, textContent only.
Verdict: FAIL 5 (1 High, 1 Med, 3 Low).
