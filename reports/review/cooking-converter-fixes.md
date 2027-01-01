# cooking-converter — Step 3 fixes (Claude Sonnet)

Merge: S2-1 = L3-1 (same defect), S2-2 = L3-4 (same defect). Examples run in Node on the changed Zone 3 code (temp script, deleted).

- **L3-1 / S2-1 (Med) — Fixed.** Removed `MAX_DENSITY_CHARS` (40); density box now uses the spec's 80-character limit (`parseDensity` + `maxlength="80"`). Run: `1.` + 39 zeros (41 chars) → `{ok:true,value:1}`, 1 US cup → `1` g. 81 characters → rejected (`ok:false`).
- **L3-4 / S2-2 (Low) — Fixed.** Mixed-number separator is now one space or one hyphen. Run: `1 1/2` → 1.5; `1-1/2` → 1.5; `1--1/2` → badNumber; `1 - 1/2` → badNumber. Regression: `2 1/2` US cups → `591.4705912` mL; `0` → 0; `-1` → negative message; `1/0` → zero-denominator message; `abc` → badNumber; blank → blank message.
- **L3-3 (Low) — Fixed (trivial).** Moved the `[DECISION]` comment next to the `needTwoVolume`/`needTwoWeight` messages in `MSG`. Tag table line numbers in the build report are now stale by a few lines (build report not edited; anchors unchanged).
- **L3-2 (Low) — Accepted.** Only inputs near the denormal range (about 1e-320 mL) make a non-selected table row underflow; the "too small" message is still truthful and nothing wrong is shown. Not patched.

Shared changes needed: none. Design B at 768/1280 px, dark-theme contrast and file:// render: UNVERIFIED, left for Step 5.

## Step 6 FIXER / DEPENDENT_REVIEW — round 1 (security recheck findings)

- **S2-1 / L3-1 (Med) — Fixed.** The amount limit (80) does not authorize a density limit, so the density cap is removed entirely: `parseDensity` no longer checks length, `maxlength="80"` is removed from `#density`, `MAX_AMOUNT_CHARS` comment and JSDoc now say it applies to the amount only. The general rule (positive finite number via the numeric regex) is unchanged. Run in Node on the changed parser block: `1.`+39 zeros (41 chars) → `{ok:true,value:1}`; `1.`+79 zeros (81 chars) → `{ok:true,value:1}`; `1.`+500 zeros (502 chars) → `{ok:true,value:1}`. Regression: `125` → 125; `0` → densityZero; `-1` → densityZero; `abc` → densityNaN; blank → densityZero.
- **S2-2 / L3-4 (Low) — no action:** already Fixed (Fix #10).

Shared changes needed: none. Receipt check in gate log: OK.
