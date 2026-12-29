# password-generator fixes (Step 3 FIXER / DEPENDENT_REVIEW, Claude Sonnet, 2026-12-26)
Verified by static re-read only (no browser or Node run): all results below are UNVERIFIED at runtime.

- L3-1 (Med, [SEC:copy]): copy failure now unmasks `#out` before selecting, so Ctrl+C copies the real text. Fixed.
- S2-1 / L3-3 (Med, [SEC:export]): `csvCell` prefixes `'` to cells starting with = + - @; JSDoc updated; a prose line on the page explains it and points to TXT for exact text. Fixed.
- L3-2 (Low, [SEC:events-generate]): `change()` sets "Settings changed" only after a successful regenerate and only if a list existed. Fixed.
- L3-4 (Low, [SEC:markup]): `aria-live="off"` added on `#out`. Fixed.
- L3-5 (Low): Hide/Show label plus aria-pressed matches the template chip pattern. Accepted.
- L3-6 / S2-2 (Low): build report tag table lacks the `[SEC:]` anchors and counts 19 (18 anchors plus one JSDoc reference at `makeNew`). The report is outside this step's edit scope and no behaviour is affected. Accepted; Step 4/9 may refresh it. Anchor lines now: constants, messages, random, parse-password-options, compute-password, compute-passphrase, compute-strength, parse-check, export, state, render, copy, render-check, events-generate, events-batch, events-check, init, theme, web-only.
- Shared changes needed: none.
