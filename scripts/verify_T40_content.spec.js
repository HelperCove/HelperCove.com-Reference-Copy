// T40 deep content tests: money, health, PDF and budget tools, plus one empty-input check for every tool.
// Run: DIST_REPO=../HelperCove.com-Download-Copy npx playwright test scripts/verify_T40_content.spec.js
// Expected values were calculated with an independent formula (shown in the comment above each check)
// and checked against the live page. All pages are the built dist pages (DIST_REPO).
const { test, expect } = require('@playwright/test');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');

const distRepo = path.resolve(__dirname, '..', process.env.DIST_REPO || '../HelperCove.com-Download-Copy');
const distDir = path.join(distRepo, 'dist');
const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'manifests', 'tools.json'), 'utf8'));
const open = (page, slug) => page.goto(pathToFileURL(path.join(distDir, slug + '.html')).href);
const fill = (page, id, value) => page.locator('#' + id).fill(String(value));
const text = (page, id) => page.locator('#' + id);

// ---------- Money ----------

test('mortgage: normal case, 0% edge, extra payment, dollar down payment and bad input', async ({ page }) => {
  await open(page, 'mortgage-calculator');
  // P = 400,000 - 20% = 320,000; r = 0.065/12; n = 360.
  // M = P*r*(1+r)^n / ((1+r)^n - 1) = 2,022.62. Total interest = M*n - P = 408,142.36.
  // First month: interest = 320,000*0.065/12 = 1,733.33; principal = 2,022.62 - 1,733.33 = 289.28.
  await fill(page, 'price', '400000'); await fill(page, 'rate', '6.5');
  await expect(text(page, 'resMain')).toHaveText('$2,022.62');
  await expect(text(page, 'resPI')).toHaveText('$2,022.62');
  await expect(text(page, 'resLoan')).toHaveText('$320,000.00');
  await expect(text(page, 'resInterest')).toHaveText('$408,142.36');
  await expect(text(page, 'resPayments')).toHaveText('$728,142.36');
  await expect(text(page, 'resPayoff')).toHaveText('30 years');
  await expect(text(page, 'resFirst')).toHaveText('$1,733.33 / $289.28');
  // Edge: 0% rate -> M = P/n = 320,000/360 = 888.89 and no interest.
  await fill(page, 'rate', '0');
  await expect(text(page, 'resMain')).toHaveText('$888.89');
  await expect(text(page, 'resInterest')).toHaveText('$0.00');
  // Extra $200/month: month-by-month amortization pays off in month 281 (23y 5m), 79 months early, saving 105,428.67 interest.
  await fill(page, 'rate', '6.5'); await fill(page, 'extra', '200');
  await expect(text(page, 'resMain')).toHaveText('$2,222.62');
  await expect(text(page, 'resPayoff')).toHaveText('23 years, 5 months');
  await expect(text(page, 'saveBox')).toContainText('79 months sooner');
  await expect(text(page, 'saveBox')).toContainText('$105,428.67 less interest');
  // Down payment in dollars: 100,000 down -> loan 300,000 -> 1,896.20 (300,000/320,000 x 2,022.62).
  await page.locator('#downAmt').click(); await fill(page, 'downValue', '100000'); await fill(page, 'extra', '0');
  await expect(text(page, 'resLoan')).toHaveText('$300,000.00');
  await expect(text(page, 'resMain')).toHaveText('$1,896.20');
  // Bad input: letters, out-of-range rate, negative price, blank fields.
  await fill(page, 'price', 'abc');
  await expect(text(page, 'err-price')).toHaveText('Home price must be a number.');
  await expect(text(page, 'resMain')).toHaveText('-');
  await fill(page, 'price', '-5'); await fill(page, 'rate', '6.5');
  await expect(text(page, 'err-price')).toHaveText('Home price cannot be negative.');
  await fill(page, 'price', '400000'); await fill(page, 'rate', '40');
  await expect(text(page, 'err-rate')).toHaveText('Interest rate must be between 0% and 30%.');
  await expect(text(page, 'resMain')).toHaveText('-');
  await fill(page, 'rate', ''); await fill(page, 'price', '');
  await expect(text(page, 'resSub')).toHaveText('Enter the home price and interest rate to see your estimate.');
});

test('auto loan: tax, fees, trade-in, 0% edge and bad input', async ({ page }) => {
  await open(page, 'auto-loan-calculator');
  // Price 30,000, down 3,000, tax 6% (after trade-in, no trade-in) = 1,800, fees 500.
  // Financed = 30,000 + 1,800 + 500 - 3,000 = 29,300. r = 0.069/12, n = 60.
  // M = 29,300*r*(1+r)^60/((1+r)^60-1) = 578.79. Total = 578.79*60 = 34,727.62; interest = 5,427.62.
  await fill(page, 'price', '30000'); await fill(page, 'down', '3000'); await fill(page, 'taxRate', '6');
  await fill(page, 'fees', '500'); await fill(page, 'apr', '6.9'); await fill(page, 'termMonths', '60');
  await expect(text(page, 'res-tax')).toHaveText('$1,800.00');
  await expect(text(page, 'res-financed')).toHaveText('$29,300.00');
  await expect(text(page, 'res-payment')).toHaveText('$578.79');
  await expect(text(page, 'res-main')).toHaveText('$578.79');
  await expect(text(page, 'res-interest')).toHaveText('$5,427.62');
  await expect(text(page, 'res-total')).toHaveText('$34,727.62');
  await expect(text(page, 'res-payoff')).toHaveText('5 years (60 payments)');
  // Edge: down payment equal to the price leaves tax + fees = 2,300 financed -> 2,300*r/(1-(1+r)^-60) = 45.43.
  await fill(page, 'down', '30000');
  await expect(text(page, 'res-financed')).toHaveText('$2,300.00');
  await expect(text(page, 'res-payment')).toHaveText('$45.43');
  // Edge: 0% APR -> 29,300/60 = 488.33.
  await fill(page, 'down', '3000'); await fill(page, 'apr', '0');
  await expect(text(page, 'res-payment')).toHaveText('$488.33');
  // Bad input: letters in price and APR.
  await fill(page, 'price', 'abc');
  await expect(text(page, 'err-price')).toHaveText('Vehicle price must be a number.');
  await expect(text(page, 'res-main')).toHaveText('—');
  await fill(page, 'price', '30000'); await fill(page, 'apr', 'abc');
  await expect(text(page, 'err-apr')).toHaveText('APR must be a number.');
  await expect(text(page, 'res-main')).toHaveText('—');
});

test('compound interest: frequency, contributions, edge and bad input', async ({ page }) => {
  await open(page, 'compound-interest-calculator');
  // Default frequency is monthly. 10,000 x (1 + 0.05/12)^120 = 16,470.09; interest = 6,470.09.
  // APY = (1 + 0.05/12)^12 - 1 = 5.12%.
  await fill(page, 'principal', '10000'); await fill(page, 'rate', '5');
  await expect(text(page, 'out-fv')).toHaveText('$16,470.09');
  await expect(text(page, 'out-interest')).toHaveText('$6,470.09');
  await expect(text(page, 'out-apy')).toHaveText('5.12%');
  await expect(text(page, 'out-summary')).toContainText('compounded monthly');
  // Annually: 10,000 x 1.05^10 = 16,288.95; APY 5.00%.
  await page.locator('#frequency').selectOption('annually');
  await expect(text(page, 'out-fv')).toHaveText('$16,288.95');
  await expect(text(page, 'out-apy')).toHaveText('5.00%');
  // Continuous: 10,000 x e^0.5 = 16,487.21; APY = e^0.05 - 1 = 5.13%.
  await page.locator('#frequency').selectOption('continuous');
  await expect(text(page, 'out-fv')).toHaveText('$16,487.21');
  await expect(text(page, 'out-apy')).toHaveText('5.13%');
  // 1,200 a month for 10 years: contributions 144,000.
  // Monthly compounding: 10,000*(1+i)^120 + 1,200*((1+i)^120-1)/i = 202,808.83 (i = 0.05/12).
  await page.locator('#frequency').selectOption('monthly'); await fill(page, 'contribution', '1200');
  await expect(text(page, 'out-contrib')).toHaveText('$144,000.00');
  await expect(text(page, 'out-fv')).toHaveText('$202,808.83');
  await expect(text(page, 'out-interest')).toHaveText('$48,808.83');
  // Annual compounding with monthly contributions uses i = 1.05^(1/12) - 1 -> 201,524.74.
  await page.locator('#frequency').selectOption('annually');
  await expect(text(page, 'out-fv')).toHaveText('$201,524.74');
  // Edge: 0 years -> the principal is unchanged (10,000.00); 0 principal -> 0.00.
  // A fractional 1.5 years = 18 months -> 10,000 x (1+0.05/12)^18 = 10,777.16.
  await fill(page, 'contribution', '0'); await fill(page, 'years', '0');
  await expect(text(page, 'out-fv')).toHaveText('$10,000.00');
  await fill(page, 'principal', '0');
  await expect(text(page, 'out-fv')).toHaveText('$0.00');
  await fill(page, 'principal', '10000');
  await fill(page, 'years', '1.5'); await page.locator('#frequency').selectOption('monthly');
  await expect(text(page, 'out-fv')).toHaveText('$10,777.16');
  // Bad input: letters in rate.
  await fill(page, 'rate', 'abc');
  await expect(text(page, 'err-rate')).toHaveText('Annual interest rate must be a number.');
  await expect(text(page, 'out-fv')).toHaveText('-');
  await expect(text(page, 'out-summary')).toHaveText('Enter valid numbers to see the projection.');
});

test('401k: match formula, unclaimed match, vesting and bad input', async ({ page }) => {
  await open(page, '401k-calculator');
  // Defaults: salary 65,000, contribution 3% = 1,950. Match 100% up to 4% cap -> max = 65,000 x 4% x 100% = 2,600.
  // Your match = min(1,950, 2,600) = 1,950; unclaimed = 650. Total = 3,900.
  // Projection = yearly 3,900 at 7% for 20 years: 3,900 x ((1.07^20 - 1)/0.07) = 159,882 (assumes fully vested).
  await expect(text(page, 'metric-captured')).toHaveText('$1,950');
  await expect(text(page, 'metric-missed')).toHaveText('$650');
  await expect(text(page, 'out-contrib')).toHaveText('$1,950');
  await expect(text(page, 'out-match')).toHaveText('$1,950');
  await expect(text(page, 'out-total')).toHaveText('$3,900');
  await expect(text(page, 'out-max')).toHaveText('$2,600');
  await expect(text(page, 'out-unclaimed')).toHaveText('$650');
  await expect(text(page, 'out-vesting-pct')).toHaveText('20%'); // 6-year graded at 2 years
  await expect(text(page, 'out-projected')).toHaveText('$159,882');
  await expect(text(page, 'verdict')).toHaveText('You are leaving $650 a year in employer match on the table.');
  // Raise contribution to 4%: 65,000 x 4% = 2,600 captured, 0 unclaimed.
  await fill(page, 'contribution-pct', '4');
  await expect(text(page, 'metric-captured')).toHaveText('$2,600');
  await expect(text(page, 'metric-missed')).toHaveText('$0');
  await expect(text(page, 'out-unclaimed')).toHaveText('$0');
  // Immediate vesting: 100%. Projection = (2,600 + 2,600) x ((1.07^20 - 1)/0.07) = 213,177.
  await page.locator('#vesting-schedule').selectOption('immediate');
  await expect(text(page, 'out-vesting-pct')).toHaveText('100%');
  await expect(text(page, 'out-vested')).toHaveText('$2,600');
  await expect(text(page, 'out-projected')).toHaveText('$213,177');
  // Bad input: letters, blank, negative salary.
  await fill(page, 'salary', 'abc');
  await expect(text(page, 'error-salary')).toHaveText('Enter a number, such as 65000.');
  await expect(text(page, 'verdict')).toHaveText('Fix the highlighted fields to see your results.');
  await expect(text(page, 'metric-captured')).toHaveText('—');
  await fill(page, 'salary', '');
  await expect(text(page, 'error-salary')).toHaveText('Enter your annual salary.');
  await fill(page, 'salary', '-5');
  await expect(text(page, 'error-salary')).toHaveText('Salary cannot be negative.');
});

test('salary: pay converter, 2026 brackets, filing status and bad input', async ({ page }) => {
  await open(page, 'salary-calculator');
  // Default 60,000 single. FICA = 7.65% x 60,000 = 4,590.
  // 2026 single: standard deduction 16,100; taxable 43,900 -> 10% x 12,400 + 12% x (43,900 - 12,400) = 5,020.
  // Net = 60,000 - 5,020 - 4,590 = 50,390; monthly = 50,390/12 = 4,199.17; biweekly = /26 = 1,938.08 (50,390/26 = 1,938.08).
  await expect(text(page, 'grossShown')).toHaveText('$60,000.00');
  await expect(text(page, 'federalTax')).toHaveText('$5,020.00');
  await expect(text(page, 'ficaTax')).toHaveText('$4,590.00');
  await expect(text(page, 'stateTax')).toHaveText('$0.00');
  await expect(text(page, 'totalTax')).toHaveText('$9,610.00');
  await expect(text(page, 'netAnnual')).toHaveText('$50,390.00');
  await expect(text(page, 'netMonthly')).toHaveText('$4,199.17');
  await expect(text(page, 'netBiweekly')).toHaveText('$1,938.08');
  await expect(text(page, 'netHourly')).toHaveText('$24.23');
  await expect(text(page, 'effTaxRate')).toHaveText('16.02%');
  // 80,000: taxable 63,900 -> 1,240 + 12% x 38,000 + 22% x 13,500 = 8,770. FICA = 6,120. Net = 65,110.
  await fill(page, 'inAnnual', '80000');
  await expect(text(page, 'federalTax')).toHaveText('$8,770.00');
  await expect(text(page, 'ficaTax')).toHaveText('$6,120.00');
  await expect(text(page, 'netAnnual')).toHaveText('$65,110.00');
  await expect(text(page, 'netMonthly')).toHaveText('$5,425.83');
  // Married filing jointly: standard deduction 32,200; taxable 27,800 -> 10% x 24,800 + 12% x 3,000 = 2,840. Net = 60,000 - 2,840 - 4,590 - 0 = 52,570.
  await fill(page, 'inAnnual', '60000'); await page.locator('#filing').selectOption('mfj');
  await expect(text(page, 'federalTax')).toHaveText('$2,840.00');
  await expect(text(page, 'totalTax')).toHaveText('$7,430.00');
  await expect(text(page, 'netAnnual')).toHaveText('$52,570.00');
  // Editable effective rate: 12% x 60,000 = 7,200; total 7,200 + 4,590 = 11,790; net 48,210.
  await page.locator('#filing').selectOption('single'); await page.locator('#taxMode').selectOption('effective');
  await expect(text(page, 'federalTax')).toHaveText('$7,200.00');
  await expect(text(page, 'totalTax')).toHaveText('$11,790.00');
  await expect(text(page, 'netAnnual')).toHaveText('$48,210.00');
  // Pay converter: 30/hour x 40 h x 52 weeks = 62,400 a year.
  await page.locator('#taxMode').selectOption('brackets'); await fill(page, 'inHourly', '30');
  await expect(text(page, 'inAnnual')).toHaveValue('62400.00');
  await expect(text(page, 'grossShown')).toHaveText('$62,400.00');
  // Bad input: letters and zero.
  await fill(page, 'inAnnual', 'abc');
  await expect(text(page, 'netAnnual')).toHaveText('—');
  await fill(page, 'inAnnual', '0');
  await expect(text(page, 'grossShown')).toHaveText('—');
});

test('1099 quarterly tax: SE tax, QBI, brackets, safe harbor and bad input', async ({ page }) => {
  await open(page, '1099-quarterly-tax-calculator');
  // Defaults: gross 90,000, expenses 12,000 -> net profit 78,000.
  // SE base = 78,000 x 0.9235 = 72,033. SS 12.4% + Medicare 2.9% = 15.3% -> 11,021.05; half = 5,510.52.
  // AGI = 78,000 - 5,510.52 = 72,489.48. Taxable before QBI = 72,489.48 - 16,100 = 56,389.48.
  // QBI = 20% x min(72,489.48, 56,389.48) = 11,277.90. Taxable = 45,111.58.
  // Federal = 10% x 12,400 + 12% x (45,111.58 - 12,400) = 5,165.39. Total = 11,021.05 + 5,165.39 = 16,186.44; per quarter = 4,046.61.
  await expect(text(page, 'netHint')).toHaveText('Net 1099 profit: $78,000.00');
  await expect(text(page, 'currentAmount')).toHaveText('$4,046.61');
  await expect(text(page, 'currentSub')).toContainText('$16,186.44');
  await expect(page.locator('#scheduleBody tr')).toHaveCount(4);
  for (const row of await page.locator('#scheduleBody tr').allInnerTexts()) expect(row).toContain('$4,046.61');
  // Safe harbor from prior-year tax 11,000: 100% -> 11,000/4 = 2,750; prior AGI over 150k -> 110% -> 12,100/4 = 3,025.
  await expect(text(page, 'safeAmount')).toHaveText('$2,750.00');
  await page.locator('#priorHighAgi').check();
  await expect(text(page, 'safeAmount')).toHaveText('$3,025.00');
  await page.locator('#priorHighAgi').uncheck();
  // First year / not sure: 90% of 16,186.44 = 14,567.80; /4 = 3,641.95.
  await page.locator('#priorUnknown').check();
  await expect(text(page, 'safeAmount')).toHaveText('$3,641.95');
  await page.locator('#priorUnknown').uncheck();
  // Married filing jointly: deduction 32,200; QBI = 20% x 40,289.48 = 8,057.90; taxable 32,231.58;
  // federal = 2,480 + 12% x (32,231.58 - 24,800) = 3,371.79; total 14,392.84 -> 3,598.21 a quarter.
  await page.locator('#filingStatus').selectOption('mfj');
  await expect(text(page, 'currentAmount')).toHaveText('$3,598.21');
  // Bad input: letters in gross.
  await fill(page, 'gross', 'abc');
  await expect(text(page, 'err-gross')).toHaveText('Enter annual 1099 gross revenue as a number, like 90000.');
  await expect(text(page, 'currentAmount')).toHaveText('—');
  await expect(text(page, 'errorTitle')).toContainText('Fix the highlighted fields');
  // Edge: all zeros -> 0.00, not NaN.
  await page.locator('#filingStatus').selectOption('single');
  await fill(page, 'gross', '0'); await fill(page, 'expenses', '0'); await fill(page, 'priorTax', '0');
  await expect(text(page, 'currentAmount')).toHaveText('$0.00');
  await expect(text(page, 'safeAmount')).toHaveText('$0.00');
});

test('tip: split, tax base, rounding modes and bad input', async ({ page }) => {
  await open(page, 'tip-calculator');
  // Bill 100, tip 20%, 4 people, no tax: tip 20.00, total 120.00, 5.00 and 30.00 each.
  await fill(page, 'bill', '100'); await fill(page, 'tipPct', '20'); await fill(page, 'party', '4'); await fill(page, 'tax', '0');
  await expect(text(page, 'outTip')).toHaveText('$20.00');
  await expect(text(page, 'outTotal')).toHaveText('$120.00');
  await expect(text(page, 'outTipPer')).toHaveText('$5.00');
  await expect(text(page, 'outTotalPer')).toHaveText('$30.00');
  await expect(text(page, 'outBase')).toHaveText('$100.00');
  // Tax 20 already in bill: base = 80, tip 20% = 16, total 116, 3 people -> 5.33 each tip, 38.67 each total.
  await fill(page, 'tax', '20'); await fill(page, 'party', '3');
  await expect(text(page, 'outBase')).toHaveText('$80.00');
  await expect(text(page, 'outTip')).toHaveText('$16.00');
  await expect(text(page, 'outTotal')).toHaveText('$116.00');
  await expect(text(page, 'outTipPer')).toHaveText('$5.33');
  await expect(text(page, 'outTotalPer')).toHaveText('$38.67');
  // Rounding total up: 100 + 18% = 118, /3 = 39.33 -> 40 each, collected 120, extra 2.00.
  await fill(page, 'bill', '100'); await fill(page, 'tax', '0'); await fill(page, 'tipPct', '18'); await fill(page, 'party', '3');
  await page.locator('#rounding').selectOption('total');
  await expect(text(page, 'outTotalPer')).toHaveText('$40.00');
  await expect(text(page, 'roundNote')).toContainText('collected $120.00; extra over exact $2.00');
  // Rounding the tip up: 18/3 = 6 each -> tip 18, total 118, 39.33 each.
  await page.locator('#rounding').selectOption('tip');
  await expect(text(page, 'outTipPer')).toHaveText('$6.00');
  await expect(text(page, 'outTotalPer')).toHaveText('$39.33');
  await page.locator('#rounding').selectOption('none');
  // Bad input: blank, over 100%, negative bill -> error text, results hidden.
  await fill(page, 'bill', '');
  await expect(text(page, 'err-bill')).toHaveText('Enter a bill from 0 to 1,000,000,000 USD.');
  await expect(text(page, 'results')).toBeHidden();
  await expect(text(page, 'empty')).toBeVisible();
  await fill(page, 'bill', '100'); await fill(page, 'tipPct', '150');
  await expect(text(page, 'err-tipPct')).toHaveText('Enter a tip percentage from 0 to 100.');
  await expect(text(page, 'results')).toBeHidden();
  await fill(page, 'tipPct', '20'); await fill(page, 'bill', '-5');
  await expect(text(page, 'err-bill')).toHaveText('Enter a bill from 0 to 1,000,000,000 USD.');
  await expect(text(page, 'results')).toBeHidden();
});

test('percentage: change, discount, margin and bad input', async ({ page }) => {
  await open(page, 'percentage-calculator');
  // Change 100 -> 125: (125 - 100)/100 x 100 = +25.00%. 100 -> 0: -100.00%.
  await expect(text(page, 'changePct')).toHaveText('+25.00%');
  await expect(text(page, 'changeAbs')).toHaveText('+25');
  await expect(text(page, 'changeDirection')).toHaveText('Increase');
  await fill(page, 'changeA', '100'); await fill(page, 'changeB', '0');
  await expect(text(page, 'changePct')).toHaveText('-100.00%');
  await expect(text(page, 'changeDirection')).toHaveText('Decrease');
  // Start 0 -> 50: change is undefined; the page shows 0.00% and says so.
  await fill(page, 'changeA', '0'); await fill(page, 'changeB', '50');
  await expect(text(page, 'changeSummary')).toContainText('from 0 is undefined');
  // Discount 80 at 25%: save 20, pay 60 (75% of the price).
  await page.locator('#tab-discount').click();
  await fill(page, 'discountPrice', '80'); await fill(page, 'discountPct', '25');
  await expect(text(page, 'finalPrice')).toHaveText('$60.00');
  await expect(text(page, 'discountSavings')).toHaveText('$20.00');
  await expect(text(page, 'percentPaid')).toHaveText('75.00%');
  // Margin cost 60, price 100: profit 40, margin 40/100 = 40.00%, markup 40/60 = 66.67%.
  await page.locator('#tab-margin').click();
  await fill(page, 'marginCost', '60'); await fill(page, 'marginPrice', '100');
  await expect(text(page, 'grossMargin')).toHaveText('40.00%');
  await expect(text(page, 'markupPct')).toHaveText('66.67%');
  await expect(text(page, 'grossProfit')).toHaveText('$40.00');
  // Bad input: blank starting value.
  await page.locator('#tab-change').click();
  await fill(page, 'changeA', '');
  await expect(text(page, 'formErrors')).toContainText('Enter a starting value.');
  await expect(text(page, 'changePct')).toHaveText('—');
});

test('sales tax: add mode, reverse mode and bad input', async ({ page }) => {
  await open(page, 'sales-tax-calculator');
  // 100 at 8.25%: tax 8.25, total 108.25.
  await fill(page, 'amount', '100'); await fill(page, 'rate', '8.25');
  await expect(text(page, 'beforeVal')).toHaveText('$100.00');
  await expect(text(page, 'taxVal')).toHaveText('$8.25');
  await expect(text(page, 'totalVal')).toHaveText('$108.25');
  // Reverse: 100 / 1.0825 = 92.3787 -> 92.38 before tax; tax = 100 - 92.38 = 7.62.
  await page.locator('#modeRev').click();
  await expect(text(page, 'beforeVal')).toHaveText('$92.38');
  await expect(text(page, 'taxVal')).toHaveText('$7.62');
  await expect(text(page, 'totalVal')).toHaveText('$100.00');
  // Bad input: letters and a negative rate -> dashes, no NaN.
  await page.locator('#modeAdd').click();
  await fill(page, 'amount', 'abc');
  await expect(text(page, 'amountErr')).toHaveText('Enter a valid amount.');
  await expect(text(page, 'totalVal')).toHaveText('-');
  await fill(page, 'amount', '100'); await fill(page, 'rate', '-1');
  await expect(text(page, 'rateErr')).toHaveText("Rate can't be negative.");
  await expect(text(page, 'totalVal')).toHaveText('-');
});

test('budget planner: add income, starter categories, add a transaction, dashboard totals and bad input', async ({ page }) => {
  await open(page, 'budget-planner');
  const month = await page.locator('#monthPick').inputValue(); // current month, YYYY-MM
  await page.locator('#tab-budget').click();
  await page.locator('#incomeLabel').fill('Salary'); await page.locator('#incomeAmount').fill('3200');
  await page.locator('#incomeForm button[type=submit]').click();
  // Planned income = 3,200.00 (from the typed amount).
  expect(await page.locator('#incomeList input').first().inputValue()).toBe('Salary');
  await page.locator('#applyTemplate').click();
  expect(await page.locator('#catList').innerText()).not.toBe('');
  await page.locator('#tab-transactions').click();
  await page.locator('#txDate').fill(month + '-15');
  await page.locator('#txDesc').fill('Test store');
  await page.locator('#txCategory').selectOption('Groceries');
  await page.locator('#txType').selectOption('expense');
  await page.locator('#txAmount').fill('50');
  await page.locator('#txForm button[type=submit]').click();
  await expect(text(page, 'status')).toHaveText('Added expense "Test store".');
  expect(await page.locator('#txList').innerText()).toContain('-$50.00');
  await page.locator('#tab-dashboard').click();
  // Planned 3,200.00, actual spending 50.00 (1 transaction), leftover 0 - 50 = -50.00.
  const cards = page.locator('#summaryCards');
  await expect(cards).toContainText('Planned $3,200.00');
  await expect(cards).toContainText('Actual spending');
  await expect(cards).toContainText('$50.00');
  await expect(cards).toContainText('1 transaction');
  await expect(cards).toContainText('Leftover');
  await expect(cards).toContainText('-$50.00');
  // Bad input: letters and a negative income amount are rejected with a message and no new row.
  await page.locator('#tab-budget').click();
  const before = await page.locator('#incomeList input').evaluateAll((els) => els.map((e) => e.value));
  for (const bad of ['abc', '-50']) {
    await page.locator('#incomeLabel').fill('Bad'); await page.locator('#incomeAmount').fill(bad);
    await page.locator('#incomeForm button[type=submit]').click();
    await expect(text(page, 'status')).toHaveText('Enter a valid income amount, such as 3200.00.');
    expect(await page.locator('#incomeList input').evaluateAll((els) => els.map((e) => e.value))).toEqual(before);
  }
});

// ---------- Health ----------

test('BMI: metric normal, imperial normal, child warning and bad input', async ({ page }) => {
  await open(page, 'bmi-calculator');
  // 70 kg / 1.75 m^2 = 22.857 -> 22.9, healthy weight (18.5 to below 25).
  // Healthy range: 18.5 x 3.0625 = 56.66 -> 56.7 kg; 24.999 x 3.0625 = 76.56 -> below 76.6 kg.
  await fill(page, 'weight', '70'); await fill(page, 'height-cm', '175'); await fill(page, 'age', '30');
  await expect(text(page, 'out-bmi')).toHaveText('22.9');
  await expect(text(page, 'out-cat')).toHaveText('Healthy weight');
  await expect(text(page, 'out-range')).toHaveText('56.7 to below 76.6 kg');
  await expect(text(page, 'out-diff')).toHaveText('Inside the healthy range');
  // Imperial: 703 x 154 lb / 69 in^2 = 22.74 -> 22.7.
  await page.locator('#units-imperial').click();
  await fill(page, 'weight', '154'); await fill(page, 'height-ft', '5'); await fill(page, 'height-in', '9');
  await expect(text(page, 'out-bmi')).toHaveText('22.7');
  await expect(text(page, 'out-cat')).toHaveText('Healthy weight');
  await expect(text(page, 'out-range')).toHaveText('125.3 to below 169.3 lb');
  // Child (age 10): adult targets are hidden and the warning says adult categories do not apply.
  await page.locator('#units-metric').click();
  await fill(page, 'weight', '35'); await fill(page, 'height-cm', '140'); await fill(page, 'age', '10');
  await expect(text(page, 'adult-targets')).toBeHidden();
  await expect(text(page, 'out-warn')).toContainText('do not apply');
  // Bad input: letters hide the result and show the error.
  await fill(page, 'age', '30'); await fill(page, 'weight', 'abc');
  await expect(text(page, 'err-weight')).toHaveText('Weight must be a number.');
  await expect(text(page, 'result-box')).toBeHidden();
  await expect(text(page, 'empty-msg')).toBeVisible();
});

test('calorie TDEE: worked example, female BMR, blank adjustment and bad input', async ({ page }) => {
  await open(page, 'calorie-tdee-calculator');
  // Mifflin-St Jeor man, 30, 80 kg, 180 cm: 10x80 + 6.25x180 - 5x30 + 5 = 1,780.
  // TDEE = 1,780 x 1.55 = 2,759. Goal = 2,759 - 500 = 2,259.
  await page.locator('#unit-metric').click(); await page.locator('#sex-male').click();
  await fill(page, 'age', '30'); await fill(page, 'weight', '80'); await fill(page, 'height-cm', '180');
  await page.locator('#activity').selectOption('moderate'); await fill(page, 'adjustment', '-500');
  await expect(text(page, 'res-bmr')).toHaveText('1,780');
  await expect(text(page, 'res-tdee')).toHaveText('2,759');
  await expect(text(page, 'res-target')).toHaveText('2,259');
  await expect(text(page, 'res-factor')).toHaveText('1.55 (moderate)');
  // Woman, same body: 800 + 1,125 - 150 - 161 = 1,614; sedentary x 1.2 = 1,936.8 -> 1,937.
  await page.locator('#sex-female').click(); await page.locator('#activity').selectOption('sedentary');
  await expect(text(page, 'res-bmr')).toHaveText('1,614');
  await expect(text(page, 'res-tdee')).toHaveText('1,937');
  // Blank goal adjustment counts as 0: target = TDEE = 1,937.
  await fill(page, 'adjustment', '');
  await expect(text(page, 'res-target')).toHaveText('1,937');
  // Bad input: letters in age -> error, result box hidden, placeholder shown.
  await fill(page, 'age', 'abc');
  await expect(text(page, 'err-age')).toHaveText('Age must be a whole number of years.');
  await expect(text(page, 'result-box')).toBeHidden();
  await expect(text(page, 'result-placeholder')).toBeVisible();
  await fill(page, 'age', '30'); await fill(page, 'weight', '');
  await expect(text(page, 'err-weight')).toHaveText('Enter your weight in kilograms.');
  await expect(text(page, 'result-box')).toBeHidden();
});

test('body fat: US Navy male and female formulas, BMI, Deurenberg, lean mass and bad input', async ({ page }) => {
  await open(page, 'body-fat-calculator');
  // Male, 180 cm = 70.866 in, neck 38 cm = 14.961 in, waist 85 cm = 33.465 in.
  // Navy = 86.010 x log10(waist - neck) - 70.041 x log10(height) + 36.76 = 16.15 -> 16.2%.
  // BMI = 80/1.8^2 = 24.69 -> 24.7. Deurenberg = 1.2x24.69 + 0.23x30 - 10.8 - 5.4 = 20.33 -> 20.3%.
  // Lean = 80 x (1 - 0.1615) = 67.08 -> 67.1 kg.
  await page.locator('input[name="units"][value="metric"]').check();
  await page.locator('input[name="sex"][value="male"]').check();
  await fill(page, 'heightCm', '180'); await fill(page, 'neck', '38'); await fill(page, 'waist', '85');
  await fill(page, 'weight', '80'); await fill(page, 'age', '30');
  await expect(text(page, 'navyValue')).toHaveText('16.2%');
  await expect(text(page, 'categoryValue')).toHaveText('Fitness');
  await expect(text(page, 'bmiValue')).toHaveText('24.7');
  await expect(text(page, 'deurenbergValue')).toHaveText('20.3%');
  await expect(text(page, 'leanValue')).toHaveText('67.1 kg');
  // Female, same waist and neck, hip 95 cm: 163.205 x log10(33.465 + 37.402 - 14.961) - 97.684 x log10(70.866) - 78.387 = 26.05 -> 26.0%.
  // Deurenberg female = 1.2x24.69 + 0.23x30 - 5.4 = 31.13 -> 31.1%. Lean = 80 x (1 - 0.2605) = 59.16 -> 59.2 kg.
  await page.locator('input[name="sex"][value="female"]').check();
  await fill(page, 'hip', '95');
  await expect(text(page, 'hipField')).toBeVisible();
  await expect(text(page, 'navyValue')).toHaveText('26.0%');
  await expect(text(page, 'categoryValue')).toHaveText('Average');
  await expect(text(page, 'deurenbergValue')).toHaveText('31.1%');
  await expect(text(page, 'leanValue')).toHaveText('59.2 kg');
  // Bad input: letters in waist -> range message, results cleared to a dash.
  await fill(page, 'waist', 'abc');
  await expect(text(page, 'waistError')).toHaveText('Enter a waist from 40 to 200 cm (15.7 to 78.7 in)');
  await expect(text(page, 'navyValue')).toHaveText('—');
});

test('ideal weight: four formulas, average, healthy range and bad input', async ({ page }) => {
  await open(page, 'ideal-weight-calculator');
  // Male 175 cm = 68.898 in = 8.898 in over 5 ft.
  // Devine 50 + 2.3x8.898 = 70.46 -> 70.5 kg (155.3 lb); Robinson 52 + 1.9x8.898 = 68.91 -> 68.9 (151.9);
  // Miller 56.2 + 1.41x8.898 = 68.75 -> 68.7 (151.6); Hamwi 48 + 2.7x8.898 = 72.02 -> 72.0 (158.8).
  // Average = 70.03 -> 70.0 kg = 154.4 lb. Healthy BMI 18.5-24.9 x 1.75^2 = 56.7-76.3 kg (124.9-168.1 lb).
  await page.locator('input[name="sex"][value="male"]').check();
  await fill(page, 'cmInput', '175');
  await expect(text(page, 'avgKg')).toHaveText('70.0 kg');
  await expect(text(page, 'avgLb')).toHaveText('154.4 lb');
  await expect(text(page, 'healthyText')).toHaveText('56.7–76.3 kg (124.9–168.1 lb)');
  const body = await text(page, 'formulaBody').innerText();
  for (const line of ['70.5', '155.3', '68.9', '151.9', '68.7', '151.6', '72.0', '158.8']) expect(body).toContain(line);
  // Bad input: letters -> height range message, results hidden.
  await fill(page, 'cmInput', 'abc');
  await expect(text(page, 'errorBox')).toHaveText('Enter a height between 4 ft 0 in and 7 ft 0 in (122–213 cm)');
  await expect(text(page, 'results')).toBeHidden();
});

test('ovulation: 28-day and 35-day cycles, fertile window and bad input', async ({ page }) => {
  await open(page, 'ovulation-calculator');
  // LMP 2026-01-01, 28-day cycle: next period Jan 1 + 28 = Jan 29, 2026 (Thursday).
  // Ovulation = next period - 14 = Jan 15. Fertile window = Jan 10 (ovulation - 5) to Jan 15 = 6 days.
  await fill(page, 'lmpDate', '2026-01-01'); await fill(page, 'cycleLength', '28');
  await expect(text(page, 'nextPeriodValue')).toHaveText('Thursday, January 29, 2026');
  await expect(text(page, 'ovulationValue')).toHaveText('Thursday, January 15, 2026');
  await expect(text(page, 'fertileValue')).toHaveText('Jan 10, 2026 – Jan 15, 2026');
  await expect(text(page, 'windowLength')).toHaveText('6 days');
  // 35-day cycle: next period Jan 1 + 35 = Feb 5; ovulation Feb 5 - 14 = Jan 22; fertile Jan 17 to Jan 22.
  await fill(page, 'cycleLength', '35');
  await expect(text(page, 'nextPeriodValue')).toHaveText('Thursday, February 5, 2026');
  await expect(text(page, 'ovulationValue')).toHaveText('Thursday, January 22, 2026');
  await expect(text(page, 'fertileValue')).toHaveText('Jan 17, 2026 – Jan 22, 2026');
  // Bad input: blank LMP, cycle outside 21-45.
  await fill(page, 'lmpDate', '');
  await expect(text(page, 'lmpError')).toHaveText('Enter the first day of your last period.');
  await expect(text(page, 'resultsCard')).toBeHidden();
  await fill(page, 'lmpDate', '2026-01-01'); await fill(page, 'cycleLength', '10');
  await expect(text(page, 'cycleError')).toHaveText('Cycle length must be a whole number between 21 and 45 days.');
  await expect(text(page, 'resultsCard')).toBeHidden();
});

test('water intake: EFSA and NASEM reference values and bad input', async ({ page }) => {
  await open(page, 'water-intake-calculator');
  // Man, no special stage: EFSA 2.5 L = 2,500 mL = 10.6 cups (2500/236.588 = 10.57) = 84.5 fl oz (2500/29.5735 = 84.53).
  // NASEM total water 3.7 L = 15.6 cups; beverages 3.0 L.
  await page.locator('input[name="sex"][value="male"]').check();
  await expect(text(page, 'efsaLiters')).toHaveText('2.5 L');
  await expect(text(page, 'efsaMl')).toHaveText('2,500 mL');
  await expect(text(page, 'efsaCups')).toHaveText('10.6 cups');
  await expect(text(page, 'efsaFlOz')).toHaveText('≈ 84.5 fl oz');
  await expect(text(page, 'nasemTotalL')).toHaveText('3.7 L');
  await expect(text(page, 'nasemTotalCups')).toHaveText('15.6 cups');
  await expect(text(page, 'nasemBevL')).toHaveText('3.0 L');
  await expect(text(page, 'summaryLine')).toContainText('About 2.5 L (≈ 10.6 cups) of total water a day for men');
  // Pregnant woman: EFSA 2.0 + 0.3 = 2.3 L = 2,300 mL = 9.7 cups.
  await page.locator('input[name="sex"][value="female"]').check();
  await page.locator('input[name="status"][value="pregnant"]').check();
  await expect(text(page, 'efsaLiters')).toHaveText('2.3 L');
  await expect(text(page, 'efsaMl')).toHaveText('2,300 mL');
  await expect(text(page, 'efsaCups')).toHaveText('9.7 cups');
  // Breastfeeding: EFSA 2.0 + 0.7 = 2.7 L = 2,700 mL = 11.4 cups.
  await page.locator('input[name="status"][value="breastfeeding"]').check();
  await expect(text(page, 'efsaLiters')).toHaveText('2.7 L');
  await expect(text(page, 'efsaMl')).toHaveText('2,700 mL');
  await expect(text(page, 'efsaCups')).toHaveText('11.4 cups');
  // Bad state: fresh page with no sex chosen -> no number is shown (no NaN).
  await open(page, 'water-intake-calculator');
  expect(await page.locator('main').innerText()).not.toMatch(/NaN|undefined/);
  await expect(text(page, 'resultsCard')).toBeHidden();
});

test('due date: LMP, cycle adjustment, conception, gestational age and bad input', async ({ page }) => {
  await open(page, 'due-date-calculator');
  // LMP 2026-01-01, 28-day cycle: EDD = Jan 1 + 280 days = Oct 8, 2026 (Thursday).
  // As of 2026-06-01: 151 days since LMP = 21 weeks 4 days; second trimester (first ends at 13w6d).
  // Days from Jun 1 to Oct 8 = 29 + 31 + 31 + 30 + 8 = 129.
  await fill(page, 'dateInput', '2026-01-01'); await fill(page, 'asOfInput', '2026-06-01');
  await expect(text(page, 'eddValue')).toHaveText('2026-10-08');
  await expect(text(page, 'eddLong')).toHaveText('Thursday · October 8, 2026');
  await expect(text(page, 'gaValue')).toHaveText('21 weeks 4 days');
  await expect(text(page, 'gaDims')).toHaveText('151 days · Second trimester');
  await expect(text(page, 'daysValue')).toHaveText('129 days remaining');
  await expect(text(page, 'trimesterValue')).toHaveText('Second');
  // Estimated conception = LMP + 14 days = 2026-01-15.
  await expect(text(page, 'conceptionValue')).toHaveText('2026-01-15');
  // 35-day cycle adds 35 - 28 = 7 days: EDD Oct 15.
  await fill(page, 'cycleInput', '35');
  await expect(text(page, 'eddValue')).toHaveText('2026-10-15');
  // Conception date 2026-01-01: EDD = +266 days = 2026-09-24; gestational age adds 14 days: 151 + 14 = 165 = 23 weeks 4 days.
  await page.locator('#methodConception').check();
  await expect(text(page, 'eddValue')).toHaveText('2026-09-24');
  await expect(text(page, 'gaValue')).toHaveText('23 weeks 4 days');
  // Bad input: blank date shows the hint; cycle 99 is rejected and hides old results.
  await page.locator('#methodLmp').check();
  await fill(page, 'dateInput', '');
  await expect(text(page, 'idleHint')).toBeVisible();
  await expect(text(page, 'results')).toBeHidden();
  await fill(page, 'dateInput', '2026-01-01'); await fill(page, 'cycleInput', '99');
  await expect(text(page, 'errorBox')).toHaveText('Cycle length must be a whole number from 21 to 45.');
  await expect(text(page, 'results')).toBeHidden();
});

test('sleep: wake-up bedtimes, bedtime wake-ups, cycle setting and bad input', async ({ page }) => {
  await open(page, 'sleep-calculator');
  // Wake 07:00, 15 min to fall asleep, 90-minute cycles: bedtime = 07:00 - 15 min - cycles x 90 min.
  // 6 cycles = 9h -> 21:45 previous day; 5 = 7.5h -> 23:15 previous day; 4 = 6h -> 00:45; 3 -> 02:15; 2 -> 03:45; 1 -> 05:15.
  await expect(text(page, 'result-headline')).toHaveText('Bedtimes for a 7:00 AM wake-up (15 min to fall asleep)');
  await expect(text(page, 'option-list')).toHaveText(
    '6 cycles · 9h sleep9:45 PM (previous day)5 cycles · 7.5h sleep11:15 PM (previous day)4 cycles · 6h sleep12:45 AM' +
    '3 cycles · 4.5h sleep2:15 AM2 cycles · 3h sleep3:45 AM1 cycles · 1.5h sleep5:15 AM');
  // Going to bed at 23:00: wake = 23:00 + 15 min + 9h = 08:15 next day.
  await page.locator('#modeBed').check(); await fill(page, 'timeInput', '23:00');
  await page.locator('#calc-btn').click();
  await expect(text(page, 'result-headline')).toContainText('11:00 PM bedtime');
  await expect(text(page, 'option-list')).toContainText('8:15 AM (next day)');
  await expect(text(page, 'option-list')).toContainText('12:45 AM (next day)');
  // Custom 60-minute cycle: 6 cycles = 6h -> 00:45 for a 07:00 wake-up.
  await page.locator('#modeWake').check(); await fill(page, 'timeInput', '07:00');
  await page.locator('details summary').first().click();
  await fill(page, 'cycle', '60');
  await page.locator('#calc-btn').click();
  await expect(text(page, 'option-list')).toContainText('6 cycles · 6h sleep');
  await expect(text(page, 'option-list')).toContainText('12:45 AM');
  // Bad input: blank time -> message, results hidden.
  await fill(page, 'timeInput', '');
  await page.locator('#calc-btn').click();
  await expect(text(page, 'status-msg')).toHaveText('Enter a valid time in HH:MM format (00:00 to 23:59).');
  await expect(text(page, 'results')).toBeHidden();
});

// ---------- PDF (the deep pdf-to-word checks stay in verify_content.spec.js) ----------

/** Build a small text PDF. pages = [{items:[[text,x,y,size?]]}] */
function makePdf(pages) {
  const objs = [];
  const add = (body) => { objs.push(body); return objs.length; };
  const catalog = add('');
  const tree = add('');
  const font = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  const kids = [];
  for (const p of pages) {
    const ops = (p.items || []).map(([t, x, y, size]) =>
      `BT /F1 ${size || 11} Tf 1 0 0 1 ${x} ${y} Tm (${t.replace(/([\\()])/g, '\\$1')}) Tj ET`).join('\n');
    const data = Buffer.from(ops, 'latin1');
    const content = add(`<< /Length ${data.length} >>\nstream\n${data.toString('latin1')}\nendstream`);
    kids.push(add(`<< /Type /Page /Parent ${tree} 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 ${font} 0 R >> >> /Contents ${content} 0 R >>`));
  }
  objs[catalog - 1] = `<< /Type /Catalog /Pages ${tree} 0 R >>`;
  objs[tree - 1] = `<< /Type /Pages /Kids [${kids.map((n) => n + ' 0 R').join(' ')}] /Count ${kids.length} >>`;
  let out = '%PDF-1.7\n';
  const offs = objs.map((body, i) => { const at = out.length; out += `${i + 1} 0 obj\n${body}\nendobj\n`; return at; });
  const xref = out.length;
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + offs.map((o) => String(o).padStart(10, '0') + ' 00000 n \n').join('');
  out += `trailer\n<< /Size ${objs.length + 1} /Root ${catalog} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Buffer.from(out, 'latin1');
}
const pdfCore = fs.readFileSync(path.join(__dirname, '..', 'src', '_shared', 'pdf-core.js'), 'utf8');
async function pdfPageCount(page, buf) {
  await page.addScriptTag({ content: pdfCore });
  return page.evaluate(async (b64) => {
    const doc = new HCPdf.PdfDocument(Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)));
    await doc.load();
    return (await doc.getPages()).length;
  }, buf.toString('base64'));
}

test('merge PDF: two files become one PDF with all pages, in order; no file disables the button', async ({ page }) => {
  await open(page, 'merge-pdf');
  await expect(page.locator('#mergeBtn')).toBeDisabled();
  const a = makePdf([{ items: [['ALPHA PAGE ONE', 72, 700]] }]);
  const b = makePdf([{ items: [['BETA PAGE ONE', 72, 700]] }, { items: [['BETA PAGE TWO', 72, 700]] }]);
  await page.locator('#pdfInput').setInputFiles([
    { name: 'a.pdf', mimeType: 'application/pdf', buffer: a },
    { name: 'b.pdf', mimeType: 'application/pdf', buffer: b },
  ]);
  await expect(page.locator('#mergeBtn')).toBeEnabled();
  const [download] = await Promise.all([page.waitForEvent('download'), page.locator('#mergeBtn').click()]);
  expect(download.suggestedFilename()).toBe('merged-2-files.pdf');
  const merged = fs.readFileSync(await download.path());
  // 1 + 2 pages = 3 pages; first page of a.pdf, then both pages of b.pdf in order.
  expect(await pdfPageCount(page, merged)).toBe(3);
  const raw = merged.toString('latin1');
  expect(raw).toContain('ALPHA PAGE ONE');
  expect(raw.indexOf('ALPHA PAGE ONE')).toBeLessThan(raw.indexOf('BETA PAGE ONE'));
  expect(raw.indexOf('BETA PAGE ONE')).toBeLessThan(raw.indexOf('BETA PAGE TWO'));
});

test('split PDF: extracting page 2 of a 2-page PDF gives a 1-page PDF with only that page', async ({ page }) => {
  await open(page, 'split-pdf');
  await expect(page.locator('#splitPdfBtn')).toBeDisabled();
  const b = makePdf([{ items: [['BETA PAGE ONE', 72, 700]] }, { items: [['BETA PAGE TWO', 72, 700]] }]);
  await page.locator('#pdfInput').setInputFiles({ name: 'b.pdf', mimeType: 'application/pdf', buffer: b });
  await page.locator('main button', { hasText: /^2$/ }).click();
  await expect(page.locator('#splitPdfBtn')).toBeEnabled();
  const [download] = await Promise.all([page.waitForEvent('download'), page.locator('#splitPdfBtn').click()]);
  const out = fs.readFileSync(await download.path());
  expect(await pdfPageCount(page, out)).toBe(1);
  const raw = out.toString('latin1');
  expect(raw).toContain('BETA PAGE TWO');
  expect(raw).not.toContain('BETA PAGE ONE');
});

// ---------- Every tool: empty-input main action ----------

test('every tool: main action with empty input gives no page error and no NaN/undefined in new text', async ({ page }) => {
  test.setTimeout(180000);
  const problems = [];
  const clickable = ['#run-btn', '#calc-btn', '#calcBtn', '#compute-btn', '#convert-btn', '#generate-btn', '#generateBtn', '#createBtn', '#mergeBtn', '#compressBtn', '#extractBtn', '#go-btn', '#start-btn'];
  const actionText = /calculate|convert|generate|create|check|solve|format|encode|decode|preview|extract|export|process|clean|prettify|validate|play|start|add card|draw|roll|finish|strip|read text|transcribe|upscale|choose files|apply|show|build|test/i;
  for (const tool of manifest.tools) {
    const slug = tool.slug;
    const errors = [];
    const onError = (e) => errors.push(e.message);
    page.on('pageerror', onError);
    try {
      await page.goto(pathToFileURL(path.join(distDir, slug + '.html')).href, { waitUntil: 'load', timeout: 15000 });
      await page.waitForTimeout(30);
      const lines = () => page.evaluate(() => (document.querySelector('main') || document.body).innerText.split('\n').map((s) => s.trim()).filter(Boolean));
      const before = new Set(await lines());
      // Click the main action when it is enabled. A disabled main action (nothing to work on) is also graceful.
      let acted = false;
      const tryClick = async (locator) => {
        if (!(await locator.count())) return false;
        if (await locator.first().isDisabled()) return true;
        await locator.first().click({ timeout: 1500 });
        acted = true;
        return true;
      };
      let found = false;
      for (const sel of clickable) { if (await tryClick(page.locator(sel + ':visible'))) { found = true; break; } }
      if (!found && await tryClick(page.locator('main .btn-main:visible'))) found = true;
      if (!found && await tryClick(page.locator('main button:visible').filter({ hasText: actionText }))) found = true;
      await page.waitForTimeout(150);
      const added = (await lines()).filter((l) => !before.has(l));
      const bad = added.join(' | ').match(/(?:^|[^A-Za-z])(NaN|undefined|Infinity)(?:[^A-Za-z]|$)/);
      if (bad) problems.push(`${slug}: new text shows ${bad[1]} after ${acted ? 'click' : 'load'}: ${added.join(' | ').slice(0, 120)}`);
      if (errors.length) problems.push(`${slug}: page error: ${errors[0].slice(0, 120)}`);
    } catch (e) {
      problems.push(`${slug}: ${String(e.message).split('\n')[0].slice(0, 140)}`);
    }
    page.off('pageerror', onError);
  }
  expect(manifest.tools.length).toBe(138);
  expect(problems).toEqual([]);
});
