// T05c: real-browser check that the shared pdf-render.js change (T14/T14b) did not break the other consumers
// (split-pdf, pdf-editor, merge-pdf). Runs against the BUILT pages (dist). DIST_REPO as in the other specs.
const { test, expect } = require('@playwright/test');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');
const dist = path.resolve(__dirname, '..', process.env.DIST_REPO || '../HelperCove.com-Download-Copy', 'dist');
const url = slug => pathToFileURL(path.join(dist, slug + '.html')).href;

function makePdf(pages) {
  const objs = []; const add = s => { objs.push(s); return objs.length; };
  add('<< /Type /Catalog /Pages 2 0 R >>');
  add('PLACEHOLDER');
  const font = add('<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>');
  const kids = [];
  for (let i = 0; i < pages; i++) {
    const body = `0 0 1 rg 50 50 200 100 re f BT /F1 24 Tf 60 400 Td (Page ${i + 1} HELLO) Tj ET`;
    const c = add(`<< /Length ${body.length} >>\nstream\n${body}\nendstream`);
    const p = add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 500] /Resources << /Font << /F1 ${font} 0 R >> >> /Contents ${c} 0 R >>`);
    kids.push(p + ' 0 R');
  }
  objs[1] = `<< /Type /Pages /Kids [${kids.join(' ')}] /Count ${pages} >>`;
  let out = '%PDF-1.4\n'; const off = [];
  objs.forEach((o, i) => { off.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const x = out.length;
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + off.map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('');
  out += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${x}\n%%EOF\n`;
  return Buffer.from(out, 'latin1');
}
const pdf = (name, pages) => ({ name, mimeType: 'application/pdf', buffer: makePdf(pages) });
async function inkedCanvases(page, sel) {
  return page.evaluate(s => [...document.querySelectorAll(s)].map(c => {
    const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let n = 0;
    for (let i = 0; i < d.length; i += 4) if (d[i + 3] && (d[i] < 200 || d[i + 1] < 200 || d[i + 2] < 200)) n++;
    return n;
  }), sel);
}

test('split-pdf: page thumbnails render', async ({ page }) => {
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.goto(url('split-pdf'));
  await page.locator('#pdfInput').setInputFiles(pdf('a.pdf', 3));
  await expect.poll(async () => (await inkedCanvases(page, 'canvas')).filter(n => n > 50).length, { timeout: 20000 }).toBeGreaterThanOrEqual(3);
  await expect(page.locator('#splitPdfBtn')).toBeVisible();
  expect(errs).toEqual([]);
});

test('pdf-editor: page preview renders', async ({ page }) => {
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.goto(url('pdf-editor'));
  await page.locator('#fileInput').setInputFiles(pdf('a.pdf', 2));
  await expect.poll(async () => (await inkedCanvases(page, '#pdfCanvas'))[0] || 0, { timeout: 20000 }).toBeGreaterThan(50);
  expect(errs).toEqual([]);
});

test('merge-pdf: two PDFs merge into one valid PDF', async ({ page }) => {
  const errs = []; page.on('pageerror', e => errs.push(String(e)));
  await page.goto(url('merge-pdf'));
  await page.locator('#pdfInput').setInputFiles([pdf('a.pdf', 1), pdf('b.pdf', 2)]);
  await expect(page.locator('#mergeBtn')).toBeEnabled({ timeout: 20000 });
  const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 30000 }), page.locator('#mergeBtn').click()]);
  const buf = fs.readFileSync(await dl.path());
  expect(buf.slice(0, 5).toString()).toBe('%PDF-');
  // The merge output is compressed, so prove the page count by opening it in split-pdf: 1 + 2 = 3 rendered pages.
  const p2 = await page.context().newPage();
  await p2.goto(url('split-pdf'));
  await p2.locator('#pdfInput').setInputFiles({ name: 'merged.pdf', mimeType: 'application/pdf', buffer: buf });
  await expect.poll(async () => (await inkedCanvases(p2, 'canvas')).filter(n => n > 50).length, { timeout: 20000 }).toBe(3);
  expect(errs).toEqual([]);
});
