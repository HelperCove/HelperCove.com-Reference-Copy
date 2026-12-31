// Run: DIST_REPO=../HelperCove.com-Download-Copy npx playwright test scripts/verify_T53_escape.spec.js
// T53 L1: Escape must not wipe a form field. Typing in a field then pressing Escape keeps the value;
// pressing Escape outside a field still resets the tool.
const { test, expect } = require('@playwright/test');
const path = require('path');
const { pathToFileURL } = require('url');

const distDir = path.resolve(__dirname, '..', process.env.DIST_REPO || '../HelperCove.com-Download-Copy', 'dist');
const SLUGS = ['mortgage-calculator', 'bmi-calculator', '401k-calculator', 'age-calculator',
  'invoice-receipt-generator', 'fence-calculator', 'topsoil-calculator', 'html-tag-entity-stripper',
  'typing-test', 'compound-interest-calculator', 'graphing-calculator', 'qr-code-generator',
  'wallpaper-calculator'];

// graphing-calculator has no Escape reset outside the field (its only Escape action was clearing the input).
const NO_OUTSIDE_RESET = new Set(['graphing-calculator']);

for (const slug of SLUGS) {
  test(`${slug}: Escape keeps typed text inside a field and resets outside`, async ({ page }) => {
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(pathToFileURL(path.join(distDir, slug + '.html')).href);
    const field = page.locator('input[type="text"]:visible, input[type="number"]:visible, textarea:visible').first();
    await field.click();
    await field.fill('12345');
    await page.keyboard.press('Escape');
    await expect(field).toHaveValue('12345');
    await page.locator('h1').first().click();
    await page.keyboard.press('Escape');
    await page.waitForTimeout(150);
    if (!NO_OUTSIDE_RESET.has(slug)) {
      const kept = await page.evaluate(() =>
        Array.from(document.querySelectorAll('input, textarea')).some((el) => el.value === '12345'));
      expect(kept, 'Escape outside a field must reset the tool').toBe(false);
    }
    expect(errors).toEqual([]);
  });
}
