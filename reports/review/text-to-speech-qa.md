# Text to Speech — Step 5 TESTER / RE_VERIFY — 2026-12-28
Reviewer: Codex (QA fallback; Antigravity quota)
Scope: focused Chromium checks on src via loopback/file://; prior gate 270 passed, exit 0; no full-suite rerun.
| Rubric | Result | Evidence |
|---|---|---|
| 1 CSP/0-Net | PASS | Only loopback/file document requests; no extra requests or runtime errors. |
| 2 Security | FAIL | Local-only filtering holds; missing selection fails open to local index 0 (Q5-1). |
| 3 Big 5 | PASS | Empty, normal, 10000-char limit, 10001 rejection, hostile markup/Unicode; chunks <=180; snippets remain text. |
| 4 A11y/Theme | PASS | 320/768/1280, both themes: no sideways overflow; visible text contrast >=4.5; theme Enter, field Escape, Clear Enter work. |
| 5 Size | UNVERIFIED | Expected dist/text-to-speech.html absent; manifest sizes not independently verified. |
| 6 Sync | UNVERIFIED | Source/dist comparison unavailable; receipt hash copied from manifest only. |
| 7 Redesign | PASS | Design B shell order, hue-text, tokens, keep/prose/footer and two closed footer panels confirmed. |
Worked numbers: 150 words => reading 60 sec; spoken 50 sec at 1x, 25 at 2x, 100 at 0.5x.
S2-1: Reopened as Q5-1; remote-only voices blocked, assignment throw/mismatch blocked, but empty selection is not rejected.
L3-1: Fixed confirmed; mocked next-chunk speak throw leaves MSG.START_ERROR visible.
L3-2: Accepted; rare late voice reorder, all voices remain local and Stop/Play recovers; reason agreed.
Q5-1 | Med | [SEC:speak]+703 | Number(voice-select.value) maps empty selection to 0; mocked invalid selection still calls speak. Require nonempty valid selected index before voice lookup. Reopens S2-1; source unchanged.
Fallback tests: FAIL due Q5-1; offline saved file, hidden web-only UI, missing API, empty/remote-only voices and assignment failures otherwise passed.
Native Chromium exposed 3 local voices and started Microsoft David playback; audible output/completion unverified; state-machine pause/resume tested with doubles.
Export: downloaded UTF-8 text matched hostile/Unicode input; snippets rendered literal markup without injected images.
Design check: manual/computed styles; anti-slop detector not cached, not fetched under local-only network rule.
Integrity: only the three authorized QA outputs written; temp scripts deleted; no source edit, commit, push or deploy.
Verdict: FAIL 1


## Step 6 TESTER / RE_VERIFY — round 1 — 2026-12-28
Reviewer: Codex (QA fallback; Antigravity quota)

Scope: Q5-1, reopening S2-1; supplied r1 diff and current [SEC:speak]+703-705 only. Static inspection confirms the digit-only gate precedes voice lookup and MSG.NO_LOCAL guards the speak call.

Playwright Chromium retry failed at browserType.launch with spawn EPERM before navigation. Empty, invalid and valid-local selection browser cases did not execute. Q5-1 runtime status: Unverified; no source defect established by this run. One QA environment blocker remains. Existing unrelated QA evidence is retained.

Freebuff fix needed: Chromium process launch fails with spawn EPERM; restore browser launch and rerun focused voice-selection checks.
FAIL 1


## Step 6 TESTER / RE_VERIFY — round 2 (2026-12-28)
Reviewer: Codex (QA fallback; Antigravity quota)
Scope: Q5-1, reopening S2-1; supplied r1 diff and current [SEC:speak]+703-705 only.

Playwright Chromium launched successfully. Loaded src/text-to-speech.html via file://, injected mocked speechSynthesis and SpeechSynthesisUtterance before page scripts, and clicked Play with text entered through the UI. Results: 7/7 passed.
- Empty, alphabetic (bogus), whitespace, negative (-1), fractional (0.5), and out-of-range (999) selections: exact MSG.NO_LOCAL text, zero speak calls.
- Valid local selection (0): exactly one speak call using the mocked local voice.

Q5-1/S2-1: Fixed. Prior Chromium spawn EPERM blocker resolved. Native audio and unrelated QA checks were not rerun; prior evidence retained. Source unchanged. Test script lived in system temp and was deleted. Receipt validator passed.
CLEAN
