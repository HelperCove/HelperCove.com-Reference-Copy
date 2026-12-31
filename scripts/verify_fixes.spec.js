// Regression tests for the 2026-12-31 master fix list. Run on the built dist/ files:
//   DIST_REPO=../HelperCove.com-Download-Copy npx playwright test scripts/verify_fixes.spec.js
const { test, expect } = require('@playwright/test');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');
const DIST = path.resolve(process.env.DIST_REPO || path.join(__dirname, '..', '..', 'HelperCove.com-Download-Copy'), 'dist');
const open = (page, slug) => page.goto(pathToFileURL(path.join(DIST, slug + '.html')).href);

// tool, first field, a bad value: no error on load, an error for a bad value and for a cleared field, none after Reset
const QUIET = [['age-calculator', 'dobText', '13/45/2020'], ['body-fat-calculator', 'weight', '-4'], ['compound-interest-calculator', 'rate', '-900'],
  ['investment-calculator', 'annualRate', '-900'], ['ovulation-calculator', 'cycleLength', '900'], ['paint-calculator', 'length', '-4'],
  ['retirement-calculator', 'inflation', '-900'], ['square-footage-calculator', 'row1-a', '-4'], ['tip-calculator', 'bill', '-4']];
for (const [slug, id, value] of QUIET) {
  test(`${slug}: no error before the visitor types`, async ({ page }) => {
    await open(page, slug);
    const field = page.locator('#' + id);
    const invalid = page.locator('main [aria-invalid="true"]');
    await page.waitForTimeout(150);
    await expect(invalid).toHaveCount(0);
    await field.fill(value);
    await expect(field).toHaveAttribute('aria-invalid', 'true');
    await field.fill('');
    // Square Footage: an empty row is an unused row, so the page asks for a row instead of marking the field
    if (slug === 'square-footage-calculator') await expect(page.locator('#formErrors')).toBeVisible();
    else await expect(field).toHaveAttribute('aria-invalid', 'true');
    await page.locator('main button', { hasText: /reset|clear/i }).first().click();
    await expect(invalid).toHaveCount(0);
  });
}

test('JSON formatter keeps every value and reports repeated keys', async ({ page }) => {
  await open(page, 'json-formatter-validator');
  const run = async (text, button) => {
    await page.fill('#tool-input', text);
    await page.click(button);
    return [await page.textContent('#tool-output'), await page.textContent('#status-msg')];
  };
  const text = '{"id":9007199254740993,"a":1.10,"a":2,"e":1e400,"u":"\\u0061{,}","l":[1,{"b":null}],"n":[]}';
  let [out, status] = await run(text, '#min-btn');
  expect(out).toBe(text);
  expect(status).toContain('"a" appears more than once');
  [out] = await run(text, '#fmt2-btn');
  for (const part of ['9007199254740993', '1.10', '1e400', '"\\u0061{,}"']) expect(out).toContain(part);
  for (const sample of ['{"a":[1,2,{"b":"x\\"y"}],"c":{},"d":[[],[[]]]}', '[]', '"x"', ' 12 ', '{"a":{"b":{"c":[1,[2,[3]]]}}}']) {
    for (const [button, indent] of [['#fmt2-btn', 2], ['#fmt4-btn', 4], ['#min-btn', 0]]) {
      [out] = await run(sample, button);
      expect(out).toBe(JSON.stringify(JSON.parse(sample), null, indent));
    }
  }
  [, status] = await run('{"a":1,"b":{"a":2},"c":[{"a":1},{"a":2}]}', '#val-btn');
  expect(status).not.toContain('more than once');
  await run('{"a":1,}', '#fmt2-btn');
  await expect(page.locator('#errbox')).toBeVisible();
});

test('CSV to Markdown warns about a quote that never closes', async ({ page }) => {
  await open(page, 'csv-to-markdown-table-converter');
  const input = page.locator('main textarea').first();
  const warning = page.locator('main [role="status"].err', { hasText: 'never closes' });
  await input.fill('a,b\n1,"open\n3,4');
  await expect(warning).toHaveCount(1);
  await input.fill('a,b\n1,"x ""y"" z"\n3,4');
  await expect(warning).toHaveCount(0);
});

test('controls and category links are at least 24px high on a phone', async ({ page }) => {
  test.setTimeout(120000);
  await page.setViewportSize({ width: 375, height: 800 });
  const small = [];
  for (const file of fs.readdirSync(DIST).filter((f) => f.endsWith('.html'))) {
    await open(page, file.slice(0, -5));
    const found = await page.evaluate(() => [...document.querySelectorAll('button,input:not([type=hidden]),select,textarea,summary,.head a,.band a')]
      .filter((e) => e.offsetParent).map((e) => {
        const label = /checkbox|radio/.test(e.type) && (e.closest('label') || (e.id && document.querySelector('label[for="' + CSS.escape(e.id) + '"]')));
        const a = e.getBoundingClientRect(), b = (label || e).getBoundingClientRect();
        return { what: e.tagName + ' ' + (e.id || e.textContent.trim().slice(0, 20)), w: Math.max(a.width, b.width), h: Math.max(a.height, b.height) };
      }).filter((r) => r.w > 1 && (r.w < 23.5 || r.h < 23.5)).map((r) => r.what));
    if (found.length) small.push(file + ': ' + found.join(', '));
  }
  expect(small).toEqual([]);
});
