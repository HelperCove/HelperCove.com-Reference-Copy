# body-fat-calculator — Step 3 fixes (FIXER / DEPENDENT_REVIEW, Claude Sonnet)

- S2-1 | Med | Fixed | Added `MAX_INPUT_LEN = 24` check before regex in `toNumber`; regex now linear. Known by code read; not run.
- S2-2 | Med | Fixed | `round1` returns NaN on non-finite, skips x10 at >= `ROUND_SAFE_MAX`; `compute()` re-checks rounded navy/bmi/deu/lean and returns `MSG.errOutOfRange`. Code read; not run.
- S2-3 | Med | Fixed | `gatherInput` checks ft (1-8 whole) and in (0-11) before combining; bad part gives NaN, so the height error shows. Code read; not run.
- L3-1 | Low | Accepted | unused `kgToLb`, kept for parity with live engine.
- L3-2 | Low | Accepted | lean mass uses the raw weight in the chosen unit; labeled correctly.
- L3-3 | Low | Accepted | imperial weight has no cap, same as live; the finite guard covers extremes.

## Step 6 FIXER / DEPENDENT_REVIEW (round 1)
- S2-3 | Med | Fixed | Added `INCH_STEP = 0.5` (constants) and `inOk` now requires inches be a multiple of it, so 0.1/0.25 give NaN and the height error. Code read; not run.

Shared-file needs: none. Note: no browser or Node run was possible in this session (Bash disabled), so Step 5 QA must run the engine and Design B checks.
