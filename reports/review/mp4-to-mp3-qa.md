# QA re-verification — mp4-to-mp3 — 2026-12-27
Reviewer: Codex (QA fallback; Antigravity quota) · Step 5 TESTER / RE_VERIFY · batch-24
Scope: targeted QA only; existing gate reports 260 passed, GATE EXIT 0; full suite not rerun.
Browser attempt: Playwright Chromium launch failed with spawn EPERM; no page loaded and no runtime request log obtained.
1 CSP/0-Net: UNVERIFIED — browser unavailable; do not infer zero network from a failed launch.
2 Security: UNVERIFIED — S2-1 actual exportWav isolated harness passes cancellation and cleanup; browser Cancel/Escape pending.
3 Big 5: UNVERIFIED — empty, invalid/XSS-looking filename, boundary/oversize, valid metadata and extreme numeric inputs pass pure-function checks; UI/decoder unrun.
4 A11y/Theme: UNVERIFIED — light/dark, keyboard and 320/768/1280 checks blocked.
5 Size: PASS — manifests/tools.json: 221795 B raw / 75568 B gzip, within 10 MB / 3 MB.
6 Sync: N/A — no AI twin.
7 Redesign: UNVERIFIED — static shell/category consistent; contrast, overflow and saved-copy runtime blocked.
Worked numbers: 1 s input, trim 0.2–0.7 => 0.5 s; 1+1 s fades scale to 0.25+0.25; +99 dB clamps +12; reversed extreme trim => 0.01 s and -99 dB => -24.
WAV encoding: 22050 silent frames at 44100 Hz stereo => 44 + 22050*4 = 88244 bytes.
S2-1: Fixed confirmed in isolated actual exportWav with render setting cancel=true: no download, busy=null, cancel=false; uncancelled control downloads.
L3-1: Accepted — failure to close a temporary decode context is harmless cleanup failure.
L3-2: Accepted — hue-text matches displayed File & Text and supplied live category.
L3-3: Accepted — receipt placeholders await later stamping; final signoff PENDING.
| ID | Severity | Where | Problem / required action | Status |
| --- | --- | --- | --- | --- |
| Q5-1 | Med | QA environment / required browser checks | Chromium spawn EPERM prevents Big 5 UI, request log, theme/keyboard/layout/contrast, file:// and cancellation/export checks; rerun these in a permitted browser environment | Open |
Fallback tests: PENDING — offline browser/export compatibility not run.
Verdict: FAIL 1

## Step 6 TESTER / RE_VERIFY — round 1 — 2026-12-27
Reviewer: Codex (QA fallback; Antigravity quota)
- Scope: Q5-1 only; round 1 fixer reports no source change and leaves the finding open.
- Recheck: Chromium launch retried; browserType.launch: spawn EPERM persists. Required browser checks remain UNVERIFIED.
- Q5-1: Reopened (unresolved), Fix #11; no new source finding and no full-suite rerun.
- Receipt validator passed before synchronization; synchronized receipt is validated again below this run.
FAIL 1

## Step 6 TESTER / RE_VERIFY — round 2 — 2026-12-27
Reviewer: Codex (QA fallback; Antigravity quota)
- Scope: Q5-1 only; round 2 fixer made no source changes.
- Recheck: Playwright Chromium launch still fails with spawn EPERM. Required browser coverage remains UNVERIFIED.
- Q5-1: Reopened, round 2, Fix #13; prior narrow security result unchanged.
- Receipt synchronized with ledger; final signoff PENDING.
FAIL 1

## Step 6 TESTER / RE_VERIFY — round 3 — 2026-12-28
Reviewer: Codex (QA fallback; Antigravity quota)
- Q5-1 Fixed: Chromium now launches; targeted missing browser checks completed, no source edits.
- Inputs: empty, invalid/script-looking name, malformed media and >2 GB rejected; silent PCM accepted, filename literal; extreme trim 0.01 s, gain +12 dB, Escape reset.
- Both themes and keyboard Enter at 320/768/1280: no overflow; sampled text contrast minimum 7.908 light / 9.628 dark; offline web-only hidden; shell order/hue correct and two closed footer panels.
- Worked export: 0.2–0.7 s => 0.50 s, stereo 44.1 kHz WAV 88244 bytes; MP3 decoded stereo 0.548563 s with encoder padding.
- WAV Cancel/Escape: zero downloads and controls unlocked; 60 s silent-input MP3 Cancel: zero downloads.
- Request log per session: only local HTML navigation, zero external requests; first session zero page errors.
- Rubric: CSP/0-Net PASS; targeted Security PASS; Big 5 PASS; A11y/Theme PASS; Size UNVERIFIED this recheck; Sync N/A; Redesign PASS.
- Limit: Chromium with silent WAV fixtures; real H.264/AAC and other browsers untested. Receipt synchronized; final signoff PENDING.
CLEAN
