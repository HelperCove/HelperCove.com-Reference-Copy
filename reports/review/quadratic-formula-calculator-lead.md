# quadratic-formula-calculator — lead report (batch-41, Step 3 REVIEWER / BLIND_AUDIT, Claude Sonnet)

Read: brief, spec, build report, page L264-538 (Zone 3), head/SEO/CSP/shell anchors by Grep. Security report not opened before this was written.

## Spec check
- Formulas (D, stable roots, vertex, conjugate pair with |2a|), rounding (4 dp, +1e-9, -0 to 0), limits (12 chars, 1e9) and MSG wording match the spec. Test cases 1-10 are covered by `runSelfTest`.
- SEO title and meta description match the spec. CSP is P0 exact. Body class `tool hue-text`, band link `writing-tools.html`, three spec FAQs, `data-web-only` hidden on file://.
- Not run by me in this blind pass: browser layout, contrast, theme (build report says checked).

## Findings
L3-1 | Low | [SEC:equation] L344-359 | A coefficient that rounds to 0 at 4 dp (a = 0.00001, b = 0.00001) prints as `0x²` / `0x` because the zero test uses the raw value and the text uses the rounded one | leave; very rare and the spec does not cover it | Open
L3-2 | Low | [SEC:parse-input] L298-306 | `Number()` accepts `0x10`, `0b1`, `0o7` as 16, 1, 7 | leave; harmless, inside the 12-char and 1e9 limits, build report already notes Number() behaviour | Open
L3-3 | Low | [SEC:format-roots] L419 | A complex imaginary part that rounds to 0 shows the same real root twice | leave; already a build-report [DECISION], only for tiny negative D | Open

No High or Medium findings. Tag table and [SEC:] anchor index look consistent with the code read.
