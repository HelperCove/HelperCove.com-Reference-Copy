# T12 — BMI child results and boundary

## Problem and reproduction (before editing)
Read HC-022/023 and the tool's result/help wording. Ran `node scripts/repro-T12.cjs` against the original pure engine:
```text
Age 10, 35 kg, 140 cm: BMI 17.9; Category: hidden (age under 20)
Healthy weight range: 36.3 to 48.8 kg
Your weight: 1.3 kg below the range
Age 20, 99.8 kg, 200 cm: BMI 25.0; Category: Healthy weight (BMI 18.5 to 24.9)
Healthy weight range: 74.0 to 99.6 kg
Your weight: 0.2 kg above the range
```
Both issues reproduced.

## Change and after output
Under-20 UI hides the adult target/difference section and category chart; clears target text; copied results omit targets and weight advice and include the child/teen note. Age blank is explicitly described as an adult estimate. Adult advice and categories share the unrounded exclusive upper threshold `HEALTHY_MAX_BMI = 25`, with inclusive lower bound 18.5. At exactly 25 advice says the weight is at the upper limit and outside the healthy range. Updated range/table/help text and explained display rounding.
```text
Age 10: BMI 17.9; Category: hidden (age under 20)
Adult BMI categories and healthy weight ranges do not apply to children and teens under 20.
Children and teens need age-and-sex percentile charts.
Age 20, 99.8 kg, 200 cm: BMI 25.0; Category: Healthy weight (BMI 18.5 to below 25)
Healthy weight range: 74.0 to below 100.0 kg
Your weight: Inside the healthy range
```
The numerical display still rounds to one decimal; help explicitly states categories and advice use the unrounded value.

## Tests and files changed
Focused Playwright checks cover BMI 18.5, 24.89, 24.9, 24.95, 24.999 and 25; copied child output at ages 10/19; hidden UI/chart at ages 10/19 and restoration at 20. Two T12 tests passed as part of the seven-test focused suite.
Files: `src/bmi-calculator.html`, `scripts/repro-T12.cjs`, shared `scripts/verify_T12_T14.spec.js`, this report. Generated files are listed in the shared gate note.

## Shared gate
The shared gate ran once after T12, T13 and T14, in the requested order. All five commands exited 0. Full output: `reports/review/fix-T12-T14-gate.txt`. Build-generated manifest/status changes are shared across these tasks. No receipts or audit status were manually changed; no new audit sign-off is claimed. The checked-out branch was already `fix/T12-T14-tools` and was retained. No commit, push or branch switch; Download Copy changes only through the build script.

Build-generated manifest updates (hash/size metadata for direct changes and shared-renderer consumers): `image-to-text`, `compress-pdf`, `merge-pdf`, `pdf-editor`, `bmi-calculator`, `regex-tester`, `split-pdf`. `src/status.html` was regenerated with no tracked diff.

Final shared results:
- `python -I scripts/test_build_deploy_gate.py`: 4 tests passed, exit 0 (existing ResourceWarning messages only).
- `python -I scripts/generate_status_report.py`: 138 tools, exit 0.
- `python -I scripts/build_and_stamp.py`: exit 0; regex-tester derived as P2. Changed signed tools automatically became BUILT-NOT-SIGNED; no new PASSING claims.
- `python -I scripts/build_and_stamp.py --verify`: exit 0.
- `DIST_REPO='../HelperCove.com-Download-Copy' npx playwright test scripts/verify_offline.spec.js scripts/verify_content.spec.js`: 337 passed (2.1 minutes), exit 0. On Windows the equivalent environment variable was supplied through subprocess env.
- Focused suite: `npx playwright test scripts/verify_T12_T14.spec.js --workers=1`: 7 passed (8.1 seconds).
- Built/minified regex file was additionally opened offline: ^$ on empty input yielded 1 match, pathological input produced the 1-second stopped message, page errors `[]`.
- Original regex ledger byte prefix preserved; no receipt JSON changed. `git -c core.whitespace=cr-at-eol diff --check` clean (the generated manifest uses existing CRLF line endings).
