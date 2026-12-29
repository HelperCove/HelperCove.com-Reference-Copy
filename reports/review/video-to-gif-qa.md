# video-to-gif — Step 5 TESTER / RE_VERIFY — 2026-12-28
Model: Codex (QA fallback; Antigravity quota)
Scope: targeted Chromium checks; existing gate 280/280 reused, full suite not rerun.
| Rubric | Result | Evidence |
|---|---|---|
| 1 CSP/0-Net | PASS | Gate exact P2; runtime only document and local blob requests, no page errors |
| 2 Security | PASS | S2-1 caps and cleanup, S2-2 typed chunks/output rejection verified |
| 3 Big 5 | PASS | Empty, invalid/corrupt, normal conversion, boundary/oversized, hostile filename |
| 4 A11y/Theme | PASS | Light/dark at 320/768/1280; no horizontal overflow, Tab focus visible; sampled text >4.5:1 |
| 5 Size | PASS | Source below 10 MB raw / 3 MB gzip; no build performed |
| 6 Sync | UNVERIFIED | Dist equivalence not checked; manifest hash copied into draft receipt |
| 7 Redesign | FAIL | hue-text, closed footer panels present; .keep follows prose |
Q5-1 | Med | markup 246-275 before [SEC:constants] | .keep must follow workspace and precede prose; currently after prose | Move existing block | Open.
S2-1 Fixed confirmed: >2 GB rejected before URL creation; simulated oversized metadata clears source and readiness.
S2-2 Fixed confirmed for typed chunks and cap (lowered in-memory cap triggers error); synchronous assembly accepted as bounded by frame/pixel/output caps; maximum-load responsiveness unmeasured.
L3-1/L3-2 Accepted: cosmetic string placement, safe text properties; L3-3 Accepted: duplicate revoke harmless.
Normal: synthetic silent 160x90 WebM => 1 s at 10 fps, 10 frames, GIF89a 2,951 B, trailer 0x3B, decoded preview and download.
Worked: 1920x1080, 5 s, 10 fps, width 640 => 640x360 / 50 frames / 10 cs; 8/10/12/15 fps => 13/10/8/7 cs.
Boundaries: 0.09 s, 31 s and 450-frame plan rejected; hostile filename remains text; corrupt codec gives error.
Fallback PASS: file:// hides web-only blocks and converts local video (160x90, 3 frames).
No source changed; Step 6 resolves Q5-1, Step 7 rechecks. Final sign-off PENDING.
Verdict: FAIL 1

## Step 6 TESTER / RE_VERIFY recheck — round 1 — 2026-12-28
Model: Codex (QA fallback; Antigravity quota)
Scope: Q5-1 only; supplied diff and changed markup block.
Q5-1 | Med | markup lines 246-277 before [SEC:constants] | Fixed.
Evidence: Playwright Chromium found exactly one .keep immediately after the workspace section and before .prose on localhost and file://. data-web-only remains present; computed display is visible on localhost and none under file://.
Redesign PASS for the rechecked shell order. Other rubric checks were not rerun; prior results are unchanged. Dist equivalence remains UNVERIFIED; final sign-off PENDING.
No source edits, build, commit or push.
CLEAN
