# T19 - Smaller correctness items

Reproduced: yes for mortgage, late audio duration validation, quarter scheduling, omitted QBI and implicit budget locale. EXIF rotation was tested and was already correct; no image-engine fix was needed.

## 1. Mortgage decimal comma (I08)

Before: `parseAmount("1,5")` returned `15` because all commas were stripped. After: it returns `1.5`. The explicit rule is one comma followed by 1-2 digits, with no dot, means decimal comma. Other comma-bearing inputs must use complete US thousands groups. `1,234.50` remains `1234.5`; `1,234,56`, `1,2.3` and `1,,5` reject instead of silently changing the amount. Added a visible explanation beside the loan inputs; existing per-field validation handles rejection.

```text
before: mortgage 1,5: 15
after:  mortgage 1,5: 1.5
OK T19 mortgage decimal comma and strict grouping
```

## 2. Audio duration before full decode (I09)

Added a blob-backed HTML media metadata probe before `file.arrayBuffer()` and Web Audio decoding. It accepts only finite positive durations no longer than 3600 seconds. Metadata error/timeout (15 seconds) or unknown duration fails closed with an export/retry message. The probe releases its URL and media source. Token checks discard stale selections. The existing post-decode duration check remains as a second check against inaccurate metadata. Updated page guidance: range selection cannot bypass the load limit; users must split over-long recordings first.

```text
before: audio metadata 3601 reads 1 full decodes 1
after:  audio metadata 3601 reads 0 full decodes 0
after:  audio metadata Infinity/NaN/0 each reads 0 full decodes 0
real WAV: 3601 sec rejected at metadata (0 reads/decodes); 1 sec decoded successfully
```

The real-browser test uses generated PCM WAVs, spies on File.arrayBuffer and OfflineAudioContext.decodeAudioData, and verifies that the one-second WAV loads normally. No speech model or transcription accuracy is involved. Valid files still need potentially substantial Web Audio decode memory; this change enforces the requested duration ordering, not general decoder isolation.

## 3. 1099 adjusted dates and QBI (HC-026, CLAUDE review)

Quarter definitions are adjusted before any comparison. The next deadline, remaining-quarter count, upcoming flag, due ISO/label, displayed date and summary now agree on the adjusted date.

```text
reference day 2025-06-16, Q2 originally Sunday June 15:
before: nextQuarterId Q3; remainingQuarters 2; Q2 upcoming false
after:  nextQuarterId Q2; remainingQuarters 3; Q2 upcoming true;
        dueISO 2025-06-16; dueLabel and adjustedLabel Jun 16, 2025
June 17: nextQuarterId Q3
```

The existing weekend-only calendar scope remains: legal holidays, disaster postponements and location-specific changes are not modeled; the page's existing caveat remains. This fixes using the unadjusted date rather than claiming a complete IRS holiday calendar.

Added a visible eligibility checkbox and simplified 2026 QBI calculation. For eligible active business income with no prior QBI losses, it uses qualifying profit after the deductible SE tax adjustment, the 20% taxable-income limit, and the $400 active-QBI minimum once qualified income reaches $1000. It reduces income tax, not SE tax. QBI is displayed in the result note and downloaded/copied detail. Unchecking eligibility removes it. Above the simplified taxable-income threshold, QBI is not estimated and the result and export clearly warn that tax may be overstated and point to Form 8995-A. Full phase-in/wage/property/SSTB calculations would require additional inputs and a larger rewrite; they are explicitly outside this simplified estimate.

```text
single, revenue 90000, expenses 12000, no wages/withholding:
before: taxable 56389.4755; federal income tax 7117.68461; SE tax 11021.049
after:  QBI deduction 11277.8951; taxable 45111.5804;
        federal income tax 5165.389648; SE tax 11021.049 (unchanged)
```

Tests also cover ineligible/zero income, the $400 minimum and high-income exclusion warnings. Sources checked: [IRS Rev. Proc. 2025-32, section 3.26](https://www.irs.gov/irb/2025-45_IRB) for the 2026 thresholds ($403500 joint, $201775 married separate, $201750 otherwise); [IRS 2026 Form 8995 draft](https://www.irs.gov/pub/irs-dft/f8995--dft.pdf), lines 5 and 10-17, and [draft instructions](https://www.irs.gov/pub/irs-dft/i8995--dft.pdf) for the computation and active-business minimum. Draft sources are labeled as such, not represented as filing-ready forms. The page links to the IRS form landing page.

## 4. Budget locale (AUD-09)

Specified `en-US` for the remaining locale-dependent warning count and three category/group sorts. Money already used en-US and was retained.

```text
before: implicit toLocaleString: 1; implicit localeCompare: 3
after:  implicit toLocaleString: 0; implicit localeCompare: 0
```

## 5. Photo rotation (AUD-10)

Generated a four-color JPEG with EXIF orientations 1-8. In Chromium, loaded each through HCImg with both `createImageBitmap` and the fallback HTMLImageElement path. All 16 cases matched the expected dimensions and quadrant positions, including mirrored orientations and 90-degree rotations. This succeeds against the original HEAD helper too. No image source was changed. Shared HCImg is used by the image tools; batch conversion/ZIP checks also exercise compress-image and image-format-converter. HEIC orientation/codec-specific behavior is not implied by this JPEG test.

## Tests and files

`node scripts/test_T15_T19.cjs --baseline` retains the original failures without changing the checkout. `node scripts/test_T15_T19.cjs` covers the fixes and real-browser paths. Existing tests were not weakened or deleted. Anti-slop checking on the tax page reported underlined text, literal numeric amounts, em dashes, redundant borders, nested cards and a wrapping-row advisory. Unrelated design rewrites and abbreviating precise tax thresholds are outside the task.

Changed: `src/mortgage-calculator.html`, `src/audio-to-text.html`, `src/1099-quarterly-tax-calculator.html`, `src/budget-planner.html`, `scripts/test_T15_T19.cjs`, and this report. The shared image helper was inspected and tested, not edited.

Final rebuild/gate results appear below. No receipt, audit status or CSP profile was changed by hand.

## Final rebuild and gate

Executed the requested sequence once and in order:

```text
python -I scripts/test_build_deploy_gate.py                  exit 0; 4 tests succeeded
python -I scripts/generate_status_report.py                 exit 0; 138 tools
python -I scripts/build_and_stamp.py                        exit 0
python -I scripts/build_and_stamp.py --verify               exit 0; 154 pages, hashes/sizes/models/licences match
DIST_REPO=../HelperCove.com-Download-Copy npx playwright ...  exit 0; 337 tests succeeded (1.9m)
```

The environment variable was assigned with PowerShell `$env:DIST_REPO`, with both exact requested spec paths. Final focused suite: 18/18 checks succeeded. Build-deploy tests emitted non-failing pre-existing ResourceWarning messages; Playwright emitted non-failing NO_COLOR/FORCE_COLOR warnings.

The requested generation/build additionally changed Reference `src/status.html` and `manifests/tools.json`, plus generated Download-Copy dist/manifests. No Download-Copy files were changed by hand, no receipt JSON or audit statuses were edited, and no commit, push, or branch switch was made. QBI remains a documented simplified calculation; the calendar remains weekend-only. All seven edited implementation files have a clean scoped `git diff --check`; the generated manifest retains the builder's CRLF behavior.
