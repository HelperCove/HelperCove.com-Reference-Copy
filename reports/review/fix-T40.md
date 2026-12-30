# T40 - Tests for every tool

Task text (fix list): T40 - Tests for every tool. Deep content tests cover only PDF to Word. Add normal, edge and bad-input cases, starting with money, health, PDF and shared code. Have a second tool or a person check the expected values. [HC-005, M9, AUD-12]

State: DONE (coordinator gate PASS, see `reports/review/fix-T40-gate.txt`).

## What was added

| File | Kind | What it covers |
|---|---|---|
| `scripts/verify_T40_content.spec.js` | Playwright, 21 tests | 10 money tools, 8 health tools, merge-pdf and split-pdf downloads, budget planner flow, and one empty-input main-action check for all 138 tool pages. |
| `scripts/test_T40_shared.cjs` | node, 8 checks | `src/_shared/zip.js`, `pdf-make.js`, `pdf-core.js`, `pdf-render.js`, `image-io.js`: normal, edge and bad input. |
| `scripts/test_T40_pdf.cjs` | node, 3 checks | `HCPdf.copyPages`/`writePdf` (extract, reorder, rotate, bad page index) and the pure page-range, selection, reorder, delete and rotate logic of merge-pdf, split-pdf and pdf-editor. |

README Tests section lists the three new commands.

## Inventory: 138 tools (manifests/tools.json)

Tools grouped by their category hub page (`src/*-tools.html`). 16 tools are not on a hub page yet (the "unlisted" group; same set as the T26 home-page warning, plus yaml-json-toml-converter).

| Group | Count | Deep content test before T40 | Deep content test after T40 |
|---|---|---|---|
| money-tools | 18 | mortgage-calculator (decimal comma parser only, T19), 1099-quarterly-tax-calculator (quarter dates only, T19), budget-planner (T19 helper) | + compound-interest, mortgage, auto-loan, sales-tax, tip, 1099 (tax math), 401k, percentage, salary, budget-planner (UI flow) => 10 money tools with full normal/edge/bad checks |
| home-health-tools | 13 | bmi-calculator (T12 boundaries + UI) | + bmi normal/imperial/child/bad, calorie-tdee, body-fat, ideal-weight, ovulation, water-intake, due-date, sleep => 8 health tools |
| pdf-tools | 18 | pdf-to-word (verify_content), merge-pdf + split-pdf + pdf-editor render checks (T05c spec), compress-pdf (T12/T14), image-to-text (T15), word-to-pdf (T16) | + merge-pdf (3 pages, order), split-pdf (extract page 2), pdf page copy/reorder/rotate and page ranges in node |
| code-tools | 10 | regex-tester (T12/T13), yaml-json-toml-converter (T11) | unchanged + empty-input check for all 10 |
| image-tools | 18 | barcode-generator (T17), heic-to-jpg (T18), compress-image/image-format-converter (T16 zip) | unchanged + empty-input check for all 18 |
| audio-video-tools | 12 | audio-to-text metadata checks (T19) | unchanged + empty-input check for all 12 |
| math-time-tools | 21 | - | empty-input check for all 21 |
| study-tools | 4 | - | empty-input check for all 4 |
| writing-tools | 8 | - | empty-input check for all 8 |
| unlisted | 16 | - | empty-input check for all 16 |

Every one of the 138 tools now has at least one automated content test: the loop opens the dist page, clicks the visible main action (or notes that it is disabled) with empty input, and fails on a page error or on NaN / undefined / Infinity in any text line that was not there before the click.

Tools that still have the empty-input check only (next candidates for deep tests): heloc, mortgage-refinance, roth-ira, rent-vs-buy, investment, retirement, debt-payoff, invoice-receipt-generator, gpa-calculator, the 16 unlisted calculators, and the non-PDF file tools (images, audio, video, sign-pdf, layered-image-editor, diagram/logo/puzzle makers).

## Deep tests and expected values (and how each value was checked)

Each expected number below was computed a second way, by hand or with an independent formula (Python, not the page code), and the working is written as a comment next to the check.

Money (`verify_T40_content.spec.js`):
- mortgage-calculator: 400,000 at 20% down, 6.5%, 30 y -> M = P*r*(1+r)^n/((1+r)^n-1) = 2,022.62; total interest 408,142.36; first month 1,733.33 / 289.28; 0% -> 888.89; extra 200 -> 23 y 5 m, 79 months, 105,428.67 saved (month-by-month amortization); dollar down 100,000 -> 1,896.20. Bad: letters, negative, 40% rate, blank.
- auto-loan-calculator: tax 6% = 1,800; financed 29,300; 6.9% 60 m -> 578.79, interest 5,427.62, total 34,727.62; down = price -> 45.43; 0% -> 488.33. Bad: price and APR letters.
- compound-interest-calculator: monthly 10,000 x (1+0.05/12)^120 = 16,470.09, APY 5.12%; annually 16,288.95; continuous 16,487.21 / 5.13%; monthly + 1,200/mo = 202,808.83; annually + 1,200/mo = 201,524.74; 0 years -> 10,000.00; 1.5 years -> 10,777.16; 0 principal -> 0.00. Bad: rate letters.
- 401k-calculator: 65,000 x 3% = 1,950; max match 2,600; unclaimed 650; projected 3,900 x ((1.07^20-1)/0.07) = 159,882 (graded 20%) and 5,200 x ... = 213,177 (immediate 100%); 4% contribution -> 2,600 captured, 0 unclaimed. Bad: letters, blank, negative.
- salary-calculator: 2026 single brackets: 60,000 - 16,100 = 43,900 -> 5,020; FICA 7.65% = 4,590; net 50,390; 80,000 -> 8,770 / 6,120 / 65,110; MFJ -> 2,840 / 7,430 / 52,570; effective 12% -> 7,200 / 11,790 / 48,210; 30/hour -> 62,400. Bad: letters, 0.
- 1099-quarterly-tax-calculator: SE tax 78,000 x 0.9235 x 15.3% = 11,021.05; half 5,510.52; QBI 11,277.90; taxable 45,111.58; federal 5,165.39; total 16,186.44 -> 4,046.61 a quarter (4 rows). Safe harbor: 11,000/4 = 2,750; 110% = 3,025; 90% of current = 3,641.95; MFJ 3,598.21. Bad: gross letters; zero -> 0.00.
- tip-calculator: 100/20%/4 -> 20.00, 120.00, 5.00, 30.00 each; tax 20 inside bill -> base 80, tip 16.00, total 116.00, 5.33 / 38.67 each; rounding total 40.00 each (collected 120, extra 2.00); rounding tip 6.00 each (39.33 total). Bad: blank, 150%, negative.
- percentage-calculator: 100->125 = +25.00%; 100->0 = -100.00%; start 0 note; discount 80 at 25% -> 60.00, 20.00, 75.00%; margin 60/100 -> 40.00%, 66.67%, 40.00. Bad: blank.
- sales-tax-calculator: 100 at 8.25% -> 8.25, 108.25; reverse 100/1.0825 = 92.38, tax 7.62. Bad: amount letters, negative rate.
- budget-planner: add income 3,200, starter categories, add expense 50 -> dashboard planned 3,200.00, actual 50.00, 1 transaction, leftover -50.00. Bad: income amount letters and negative.

Health (`verify_T40_content.spec.js`):
- bmi-calculator: 70 kg / 1.75^2 = 22.9, range 56.7 to below 76.6 kg; 703 x 154 / 69^2 = 22.7, range 125.3-169.3 lb; age 10 hides adult targets and warns; bad weight -> error and hidden result.
- calorie-tdee-calculator: page's worked example 80 kg, 180 cm, 30, man, moderate, -500 -> 1,780 / 2,759 / 2,259 (Mifflin-St Jeor); woman sedentary -> 1,614 / 1,937; blank adjustment = 0; bad age, blank weight.
- body-fat-calculator: male 180 cm / neck 38 / waist 85 -> Navy 16.2%, BMI 24.7, Deurenberg 20.3%, lean 67.1 kg; female + hip 95 -> 26.0%, Average, 31.1%, 59.2 kg; bad waist -> range message, dash.
- ideal-weight-calculator: 175 cm male -> Devine 70.5, Robinson 68.9, Miller 68.7, Hamwi 72.0, average 70.0 kg / 154.4 lb, healthy range 56.7-76.3 kg; bad height -> message, hidden result.
- ovulation-calculator: LMP 2026-01-01, 28 days -> next period Jan 29, ovulation Jan 15, fertile Jan 10-15 (6 days); 35 days -> Feb 5 / Jan 22 / Jan 17-22; blank LMP and cycle 10 errors.
- water-intake-calculator: man -> EFSA 2.5 L / 2,500 mL / 10.6 cups / 84.5 fl oz, NASEM 3.7 L / 15.6 cups / 3.0 L; pregnant 2.3 L; breastfeeding 2.7 L; no sex -> hidden result, no NaN.
- due-date-calculator: LMP 2026-01-01 -> EDD Oct 8 (Jan 1 + 280), as of 2026-06-01 -> 151 days = 21 w 4 d, second trimester, 129 days left, conception Jan 15; 35-day cycle -> Oct 15; conception Jan 1 -> Sep 24, 23 w 4 d; blank date and cycle 99 errors.
- sleep-calculator: wake 07:00, 15 min, 90-min cycles -> 9:45 PM prev, 11:15 PM prev, 12:45, 2:15, 3:45, 5:15 AM; bed 23:00 -> 8:15 AM next day ... 12:45 AM next day; 60-min cycle -> 00:45 for 6 cycles; blank time error.

PDF:
- `verify_T40_content.spec.js`: merge two files (1 + 2 pages) -> `merged-2-files.pdf`, 3 pages, text markers in order; button disabled with no file. Split page 2 of 2 -> 1 page with only page 2. Deep pdf-to-word checks stay in `verify_content.spec.js`.
- `test_T40_pdf.cjs`: copy page 2 -> 1 page; reorder 3,1,2 -> markers in that order; /Rotate 270 read back as 270; page 10 of 3 rejected; page range parser normal ("1-3, 5", "1;3 5", en dash, duplicates, whole document), edge, bad (empty, 0, past end, 5-2, letters, 1-2-3, no pages, very long); format "1-3, 5-7"; toggle; moveItem; deletePages; movePage; rotatePage wrap; displayedSize swap.

Shared (`test_T40_shared.cjs`): CRC-32 check value 0xCBF43926; zip/unzip round trip store and deflate with binary, empty and long files; duplicate name, unsafe path, non-zip, truncated and CRC-flipped archives rejected; Helvetica "Hello" measure 22.78 pt and Courier 24 pt; WinAnsi e-acute, emoji -> "?" lost 1; HCMake builds a 2-page PDF that HCPdf reads back, no-page / bad-page / too-small-budget errors; HCPdf rejects non-PDF and 20-byte truncation, hex decode "Hello"; pdf-render rotation wrap (incl. -90, 450, 359, NaN), display size swap, fitScale cap 1.2626, raster guard accepts simple vector page and refuses shading; image-io sniff PNG/GIF/bad/null, PNG and GIF dimensions, formatBytes (B/KB/MB, NaN), name sanitising, case-insensitive unique names, checkFile limits, fitsCanvas and fitCanvasSize caps.

## Bugs found

None. No tool source page was changed.

Observations for a human check (not changed here):
- `HCPdf.asciiHexDecode` stops at a non-hex character and returns what it has (for example `48GG>` gives "H") instead of throwing. No tool feeds it untrusted hex today.
- `rotatePage` normalises to 90-degree steps before adding the delta, so a non-90 angle (for example 45) snaps to the nearest 90.
- The sleep calculator's headline says "a 11:00 PM bedtime" (wording, not a number error).
- 9 tools have no visible enabled main action on load (pdf-editor, remove-background, word-to-pdf, tip-calculator, budget-planner, excel-to-pdf, layered-image-editor, sign-pdf, split-pdf), so the every-tool loop records a load-only empty-state check for them; most of these already have deeper tests elsewhere.

## Runtime

- `verify_T40_content.spec.js`: about 60 s (45 s of that is the 138-page every-tool loop).
- `test_T40_shared.cjs`: under 1 s. `test_T40_pdf.cjs`: under 1 s.
- Full gate (`reports/review/fix-T40-gate.txt`): see the file; all commands exit 0, 358 Playwright tests passed (337 existing + 21 new). Runtime of the full gate about 4 minutes.

## Needs human check

- Tax and limit tables: the salary (2026 brackets, standard deduction), 1099 (SE tax, QBI, brackets, safe harbor) and 401k projected balances use the 2026 figures written in the pages. The tests check that the arithmetic follows those figures; they do not re-check the figures against IRS documents.
- Water-intake reference values (EFSA / NASEM) and body-fat category names come from the page's own stated sources and are checked as written.
- Expected values that could not be checked by a second independent method: none in the money/health tests (all were recomputed independently); the body-fat Navy and Deurenberg rounding to one decimal was checked to +/-0.05.

## Files changed

- New: `scripts/verify_T40_content.spec.js`, `scripts/test_T40_shared.cjs`, `scripts/test_T40_pdf.cjs`, `reports/review/fix-T40.md`, `reports/review/fix-T40-gate.txt`.
- Edited: `README.md` (Tests section: three new commands).
- Not touched: tool sources, `manifests/tools.json`, `src/status.html`, `reports/*.json`, existing tests, Download Copy.
