# Lead review — lcm-calculator (Step 3 REVIEWER, blind), batch-20

Read: brief, build report, src/lcm-calculator.html L255-600 and L795-920. Tag table matches the 32 `[SEC:]` anchors (Grep).

Rubric 1-7: logic (BigInt Euclid, divide-first LCM, 1e12 cap, 13-digit pre-check, 20-number cap, 1,000-char cap), no eval/innerHTML in read blocks, textContent copy status, MSG in one object, constants named, JSDoc present on all read functions. Design B was not browser-tested in this session (builder reports 68/68); UNVERIFIED here.

| ID | Sev | Anchor + line | Problem | Fix | Status |
|---|---|---|---|---|---|
| L3-1 | Low | [SEC:events-keys] 914 | Escape resets from anywhere, including while typing in the textarea, so a stray Escape wipes a typed list. Builder marks it deliberate. | None; keep (shortcut kept from the brief rules). | Accepted |
| L3-2 | Low | [SEC:copy] 810 | Fallback textarea is moved with inline style via CSSOM; allowed under P0 (no `style-src` inline attribute issue for CSSOM). | None. | Accepted |

No High or Medium findings. No page edit needed.
