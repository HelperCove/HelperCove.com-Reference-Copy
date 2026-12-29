# Lead review — prime-number-calculator (batch-18, Step 3, Claude Sonnet, blind)

Read: tag table, all 25 `[SEC:]` anchors (Grep matches the anchor table), Zone 3 and Zone 4 (L222-775), input markup (L145-173).
Not run: browser, gate, Design B visual check (no tool run this step; build report claims 85/85 smoke, not re-verified).

Checks: parse (trim, strip commas/spaces, `^\d+$`, 16-digit and 2^53-1 cap, BigInt) OK; Miller-Rabin bases 2..37 exact; trial division bounded at 10^12; neighbour search capped at 2,000; one MSG object; named constants; textContent only; no eval/innerHTML/storage/network; JSDoc on every function; labels and `role="status" aria-live="polite"` present; Enter/Escape/chips wired; copy has fallback.

| ID | Sev | Anchor + line | Problem | Fix | Status |
| :-- | :-- | :-- | :-- | :-- | :-- |
| L3-1 | Low | [SEC:parse-input] L282 vs input L146 | `maxlength="40"` makes `MAX_RAW_CHARS` (200) unreachable from typing; long paste is cut to 40 chars | none; 40 still allows 16 digits plus separators, and the over-limit message shows | Accepted |
| L3-2 | Low | [SEC:events] L698 | Escape resets to 97 even while typing in the box | none; documented as an added shortcut | Accepted |

No High or Medium findings. Build report tag table matches the code.
