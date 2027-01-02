# ai-text-cleaner — Step 3 fixes (FIXER / DEPENDENT_REVIEW, Claude Sonnet)

Only `src/ai-text-cleaner.html` changed. Node checks ran on the changed code (temp copy, no network, nothing left in the repo).

- L3-1 (Low, [SEC:html-strip] L328): Accepted. The spec table says htmlTags 3 but `<[^>]*>` counts 4 tags; the spec row is wrong, not the code. No patch.
- S2-1 (Med, [SEC:punctuation] L419): `(\w)[–—](?=\w)` no longer consumes the right neighbour. Node: `a–b–c` -> `"a - b - c"`, dashes 2. Fixed.
- S2-2 (Med, [SEC:pdf-breaks] L438): the letter after the newline is a lookahead now. Node: `a-\nb-\nc` -> `"abc"`, hyphenRejoins 2; spec case 6 still gives `This line ends with a broken PDF line break, and a hyphenated word.`. Fixed.
- S2-3 (Med, [SEC:html-strip] L355): removed the unconditional space collapse in `fallbackStripHtml`. A run of tags becomes one space only when no whitespace sits next to it, so spec case 9 still gives `Hello world`. Node: `<p>a    b</p>` -> `"a    b"`, `<p>Hello <b>world</b></p>` -> `"Hello world"`. Fixed.
- S2-4 (Med, [SEC:emojis] L468): variation selector and skin tone are now independent optional parts of every component. Node: 👍+U+FE0F+🏽 -> `""`, emojis 1; spec case 10 `Hi 😀!` -> `"Hi !"`. Fixed.

Regression: spec case 4 `word—word ; end—` -> `"word - word ; end-"`.
Shared changes needed: none. Not run: browser checks.
