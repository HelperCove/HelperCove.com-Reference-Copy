# Step 2 SECURITY / BLIND_AUDIT — ai-text-cleaner
Static review: P0 CSP exact (L25); all 28 SEC anchors match the build index. Reviewed scoped markup, pure logic and controller.
No storage, network APIs, eval/new Function, HTML output sinks or user-controlled object keys found; clipboard and fixed-name text Blob download match the spec.
Labels, native keyboard controls, defaults, named limits/messages and pipeline order reviewed. No numeric form inputs or unit formulas apply.
Node ordinary-text checks confirmed the findings below; default sample output is 188 code points. Browser clipboard/download and runtime network behavior not tested.
| ID | Severity | Where | Problem | Fix | Status |
|---|---|---|---|---|---|
| S2-1 | Med | [SEC:punctuation]+420 | `a–b–c` becomes `a - b-c`; expected `a - b - c`. Consuming both neighbors skips the shared middle word character. | Inspect adjacent word characters without consuming the right neighbor. | Open |
| S2-2 | Med | [SEC:pdf-breaks]+439 | `a-\nb-\nc` becomes `ab- c`; expected `abc` with two hyphen rejoins. Adjacent split-word matches share a consumed letter. | Join every eligible letter-hyphen-newline-letter boundary, including adjacent boundaries. | Open |
| S2-3 | Med | [SEC:html-strip]+357 | No-DOM fallback collapses existing spaces even with collapseSpaces off: `<p>a    b</p>` yields `a b`, rather than preserving the four internal spaces required by the HTML fallback rules. | Remove unconditional whitespace collapse from HTML fallback; leave it to the whitespace switch. | Open |
| S2-4 | Med | [SEC:emojis]+469 | `👍\uFE0F🏽` leaves `🏽`; the spec requires an emoji sequence to include its optional variation selector and optional skin-tone modifier. Current alternation accepts only one. | Allow selector and modifier independently for every pictographic component. | Open |
Verdict: FAIL 4

## Step 7 SECURITY / RE_VERIFY — round 1 — Codex — 2027-01-02
Scope: S2-1–S2-4 changed blocks only, based on Step 3 diff and round 1 fixes; no source edits.
| Finding | Source | Recheck evidence | Status |
|---|---|---|---|
| S2-1 | [SEC:punctuation] L419 | Node: a–b–c -> a - b - c; dashes 2; spec case 4 regression passed. | Fixed |
| S2-2 | [SEC:pdf-breaks] L438 | Node: a-\nb-\nc -> abc; hyphenRejoins 2; spec case 6 regression passed. | Fixed |
| S2-3 | [SEC:html-strip] L355-356 | Node: four internal spaces preserved; named Hello world regression passed. | Fixed |
| S2-4 | [SEC:emojis] L468 | Node: thumbs-up + FE0F + modifier removed as 1 emoji; case 10 passed; ©®™ retained. | Fixed |
Checks used extracted current functions; unchanged entity decoder stubbed as identity for entity-free S2-3 cases only. Initial test extraction missed a closing brace; corrected extraction passed all assertions. Browser behavior, unchanged blocks and full gate not rerun. No remaining findings in recheck scope.
CLEAN
