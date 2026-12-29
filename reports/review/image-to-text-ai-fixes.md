# Fixes: image-to-text-ai (Step 3 FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2026-12-25)
Checked by reading the edited code only: no shell was available, so no fixture or browser run. Fix IDs merge lead (L3-n) and security (S2-n).

- L3-1 / S2-1 (High, [SEC:web-only] + [SEC:model-load-handler] + #fallback-link): removed `data-home` from `#fallback-link` so its href survives on file:; added `state.fileMode`, set by `applyWebOnly`, which shows `MSG.FILE_MODE` and disables `#model-load-btn` (via `updateModelControls`); `handleModelLoad` also refuses when `fileMode`. The Run button already says "model not loaded". Verified by code read (the flag is set before `updateModelControls(false)` runs). Fixed; real file:// browser check is for Step 5 QA.
- L3-2 / S2-2 (Med, [SEC:output-text] L528): trailing spaces/tabs are now trimmed with one backward index scan, same output, linear time. Verified by code read. Fixed.
- L3-3 / S2-3 (Low, [SEC:ocr-scale]): `Math.round` -> `Math.floor` (min 1), so width x height <= scale-squared x source area <= 12 MP and each side <= 6,000. 3001 x 3999 now floors under the cap. Fixed.
- L3-2 / S2-2 (Step 6, round 1, Med, [SEC:output-text] L534): the Step 7 recheck found `/\n+$/` still quadratic. Replaced the leading and trailing newline regexes with forward and backward index scans over the trimmed line array. Output is the same (whitespace-only lines are already ""), and time is linear. Verified by code read only; no shell run. Fixed, pending Step 7 round 2.
- L3-1 / S2-1, L3-3 / S2-3 (Step 6, round 1): Step 7 rechecked both as Fixed; no change. L3-4, L3-5 stay Accepted.
- Receipt `reports/image-to-text-ai.json`: the gate log reports RECEIPT CHECK OK, so no change. No shared fix is needed.
- L3-4 (Low): build report says 15 anchors, source has 24; Zone 1 receipt lines are stamped later. Notes only; build report and stamp are not for this step. Accepted.
- L3-5 (Low, H1 inline `font-weight:400`): harmless under `style-src 'unsafe-inline'`, would need a new CSS class on a shared-design page. Accepted.
