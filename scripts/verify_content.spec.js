// Run: DIST_REPO=../HelperCove.com-Download-Copy npx playwright test scripts/verify_content.spec.js
// Output-content checks on the built dist. PDFs are generated here; no real documents.
// Covers pdf-to-word and barcode batch regression checks.
const { test, expect } = require('@playwright/test');
const path = require('path');
const fs = require('fs');
const zlib = require('zlib');
const { pathToFileURL } = require('url');

const distRepo = path.resolve(__dirname, '..', process.env.DIST_REPO || '../HelperCove.com-Download-Copy');
const PAGE_URL = pathToFileURL(path.join(distRepo, 'dist', 'pdf-to-word.html')).href;

test('barcode batch actions survive empty, invalid and one-row lists', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(pathToFileURL(path.join(distRepo, 'dist', 'barcode-generator.html')).href);
  for (const input of ['', ' \n\t', 'not-a-barcode']) {
    await page.locator('#batchInput').fill(input);
    await page.locator('#batchCheck').click();
    await expect(page.locator('#sheetInfo')).toContainText('No valid batch values yet');
    await expect(page.locator('#batchRows tr')).toHaveCount(1);
    if (!input.trim()) {
      await expect(page.locator('#batchMsg')).toHaveText('Paste at least one value, one per line.');
    } else {
      await expect(page.locator('#batchMsg')).toHaveText('0 valid, 1 with errors.');
    }
    await page.locator('#downloadCsv').click();
    await page.locator('#downloadZip').click();
    await page.locator('#printSheet').click();
    await expect(page.locator('#batchMsg')).toContainText('Add at least one valid value');
    await page.locator('#columns').fill('2');
    await page.locator('#columns').dispatchEvent('change');
    expect(errors).toEqual([]);
  }
  // This UI adds rows by typing into the batch textarea; it has no Add row button.
  await page.locator('#batchInput').fill('400638133393');
  await page.locator('#batchCheck').click();
  await expect(page.locator('#batchMsg')).toHaveText('1 valid, 0 with errors.');
  await expect(page.locator('#batchRows tr')).toHaveCount(1);
  await expect(page.locator('#sheetInfo')).toContainText('1 label');
  expect(errors).toEqual([]);
});

/** Build a small PDF. pages = [{items:[[text,x,y,size?]], fields:[[name,value,x,y,type?]], flateTail:string}] */
function makePdf(pages) {
  const objs = [];
  const add = (body) => { objs.push(body); return objs.length; };
  const catalog = add('');
  const tree = add('');
  const font = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  const kids = [];
  const allFields = [];
  for (const p of pages) {
    const ops = (p.items || []).map(([t, x, y, size]) =>
      `BT /F1 ${size || 11} Tf 1 0 0 1 ${x} ${y} Tm (${t.replace(/([\\()])/g, '\\$1')}) Tj ET`).join('\n');
    let data = Buffer.from(ops, 'latin1');
    let filter = '';
    if (p.flateTail !== undefined) {
      data = Buffer.concat([zlib.deflateSync(data), Buffer.from(p.flateTail, 'latin1')]);
      filter = ' /Filter /FlateDecode';
    }
    const content = add(`<< /Length ${data.length}${filter} >>\nstream\n${data.toString('latin1')}\nendstream`);
    const annots = (p.fields || []).map(([name, value, x, y, type]) => {
      const v = type === 'Btn' ? `/FT /Btn /V /${value}` : `/FT /Tx /V (${value})`;
      const n = add(`<< /Type /Annot /Subtype /Widget /T (${name}) ${v} /Rect [${x} ${y} ${x + 150} ${y + 14}] >>`);
      allFields.push(n);
      return `${n} 0 R`;
    });
    kids.push(add(`<< /Type /Page /Parent ${tree} 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 ${font} 0 R >> >> /Contents ${content} 0 R${annots.length ? ` /Annots [${annots.join(' ')}]` : ''} >>`));
  }
  objs[catalog - 1] = `<< /Type /Catalog /Pages ${tree} 0 R${allFields.length ? ` /AcroForm << /Fields [${allFields.map((n) => n + ' 0 R').join(' ')}] >>` : ''} >>`;
  objs[tree - 1] = `<< /Type /Pages /Kids [${kids.map((n) => n + ' 0 R').join(' ')}] /Count ${kids.length} >>`;
  let out = '%PDF-1.7\n';
  const offs = objs.map((body, i) => { const at = out.length; out += `${i + 1} 0 obj\n${body}\nendobj\n`; return at; });
  const xref = out.length;
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + offs.map((o) => String(o).padStart(10, '0') + ' 00000 n \n').join('');
  out += `trailer\n<< /Size ${objs.length + 1} /Root ${catalog} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Buffer.from(out, 'latin1');
}

async function load(page, pdf) {
  await page.goto(PAGE_URL);
  await page.locator('#pdfInput').setInputFiles({ name: 't.pdf', mimeType: 'application/pdf', buffer: pdf });
}
async function convert(page, pdf) {
  await load(page, pdf);
  await expect(page.locator('#exportBtn')).toBeEnabled();
}
async function download(page, button) {
  const [d] = await Promise.all([page.waitForEvent('download'), page.locator(button).click()]);
  return fs.readFileSync(await d.path(), 'utf8'); // .docx parts are STORE entries, so the XML is readable as-is
}

const twoColumns = (rows) => {
  const out = [];
  for (let i = 0; i < rows; i++) {
    out.push(['lefty' + i + ' alpha beta gamma delta', 60, 700 - i * 16], ['righty' + i + ' alpha beta gamma delta', 340, 700 - i * 16]);
  }
  return out;
};
const grid = (rows, top, xs) => rows.flatMap((r, ri) => r.map((c, ci) => [c, xs[ci], top - ri * 18]));
const PRICES = [['Item', 'Qty', 'Price'], ['Apple', '3', '1.50'], ['Pear', '5', '2.00'], ['Fig', '7', '9.00']];
const SKILLS = [['Skill', 'Level', 'Years'], ['Welding', 'Expert', '12'], ['Rigging', 'Good', '4']];

const LOSS_CASES = {
  'two columns then a table': { items: [['Quarterly Heading', 72, 750, 18], ...twoColumns(6), ...grid(PRICES, 520, [80, 250, 420])], table: true },
  'resume: titles with dates then a table': { items: [['Fitter', 60, 700], ['2019', 500, 700], ['Foreman', 60, 682], ['2021', 500, 682], ['Planner', 60, 664], ['2023', 500, 664], ...twoColumns(4).map(([t, x, y]) => [t, x, y - 80]), ...grid(SKILLS, 480, [80, 250, 420])], table: true },
  'full-width subheading half way': { items: [...twoColumns(4), ['A full width subheading that crosses the whole page from margin to margin', 90, 610, 14], ...twoColumns(4).map(([t, x, y]) => ['x' + t, x, y - 130])], table: false },
  'table only': { items: grid(PRICES, 600, [80, 250, 420]), table: true },
};

for (const [name, c] of Object.entries(LOSS_CASES)) {
  test(`no word lost: ${name}`, async ({ page }) => {
    await convert(page, makePdf([{ items: c.items }]));
    const preview = await page.locator('#docPreview').innerText();
    const txt = await download(page, '#txtBtn');
    const docx = (await download(page, '#exportBtn')).replace(/<[^>]+>/g, ' ');
    for (const word of c.items.flatMap(([t]) => t.split(' '))) {
      expect(preview, 'preview').toContain(word);
      expect(txt, 'txt').toContain(word);
      expect(docx, 'docx').toContain(word);
    }
    if (c.table) expect(await page.locator('#docPreview table').count()).toBeGreaterThan(0);
  });
}

test('a full-width subheading stays between the column text above and below it', async ({ page }) => {
  await convert(page, makePdf([{ items: LOSS_CASES['full-width subheading half way'].items }]));
  const txt = await download(page, '#txtBtn');
  const at = (s) => txt.indexOf(s);
  expect(at('lefty3')).toBeLessThan(at('subheading'));
  expect(at('righty3')).toBeLessThan(at('subheading'));
  expect(at('subheading')).toBeLessThan(at('xlefty0'));
});

test('table column that first appears after row 1 keeps earlier rows aligned', async ({ page }) => {
  await convert(page, makePdf([{ items: [['Name', 72, 700], ['Total', 400, 700], ['Bolt', 72, 684], ['Blue', 230, 684], ['12', 400, 684], ['Nut', 72, 668], ['Red', 230, 668], ['15', 400, 668]] }]));
  await expect(page.locator('#docPreview tr').first().locator('th')).toHaveText(['Name', '', 'Total']);
});

test('ordered list keeps its source numbers in the .docx', async ({ page }) => {
  await convert(page, makePdf([{ items: [['7. Seventh clause.', 72, 700], ['8. Eighth clause.', 72, 684], ['Some other text in between.', 72, 650], ['a) first option', 72, 620], ['b) second option', 72, 604]] }]));
  const docx = await download(page, '#exportBtn');
  const used = [...docx.matchAll(/<w:numId w:val="(\d+)"\/><\/w:numPr>/g)].map((m) => m[1]);
  expect(used).toHaveLength(4);
  expect(used[0]).toBe(used[1]);
  expect(used[2]).toBe(used[3]);
  expect(used[0]).not.toBe(used[2]);
  const starts = [...docx.matchAll(/<w:startOverride w:val="(\d+)"\/>/g)].map((m) => m[1]);
  expect(starts).toEqual(['7', '1']);
  expect(docx).toContain('w:val="lowerLetter"');
  expect(docx).toContain('w:val="%1)"');
});

test('a line break typed while editing does not glue words together', async ({ page }) => {
  await convert(page, makePdf([{ items: [['Original sentence.', 72, 700]] }]));
  const block = page.locator('#docPreview p.doc-block').first();
  await block.click();
  await page.keyboard.press('Control+A');
  await page.keyboard.type('alpha');
  await page.keyboard.press('Enter');
  await page.keyboard.type('omega');
  expect(await download(page, '#txtBtn')).toContain('alpha omega');
});

test('changing the text layout asks before discarding edits', async ({ page }) => {
  await convert(page, makePdf([{ items: [['Original sentence.', 72, 700]] }]));
  const block = page.locator('#docPreview p.doc-block').first();
  await block.fill('My edited sentence.');
  const asked = [];
  page.once('dialog', (d) => { asked.push(d.type()); d.dismiss(); });
  await page.locator('#lineMode').selectOption('keep');
  expect(asked).toEqual(['confirm']);
  await expect(page.locator('#lineMode')).toHaveValue('join');
  await expect(block).toHaveText('My edited sentence.');
});

test('filled form values that are not extracted are announced', async ({ page }) => {
  await convert(page, makePdf([{ items: [['Name:', 72, 700]], fields: [['n', 'Jane Doe', 130, 696], ['empty', '', 130, 660], ['c', 'Yes', 130, 640, 'Btn'], ['u', 'Off', 130, 620, 'Btn']] }]));
  await expect(page.locator('#warnBox')).toContainText('2 filled form fields');
  await expect(page.locator('#warnBox')).toContainText('NOT included');
});

test('no form warning for a PDF without filled fields', async ({ page }) => {
  await convert(page, makePdf([{ items: [['Name:', 72, 700]], fields: [['empty', '', 130, 660]] }]));
  await expect(page.locator('#warnBox')).toBeHidden();
});

for (const [label, tail] of [['LF', '\n'], ['CRLF', '\r\n']]) {
  test(`Flate stream with a stray ${label} inside /Length still converts`, async ({ page }) => {
    await convert(page, makePdf([{ items: [['Compressed words survive.', 72, 700]], flateTail: tail }]));
    await expect(page.locator('#docPreview')).toContainText('Compressed words survive.');
  });
}

test('lone surrogates never reach the XML', async ({ page }) => {
  await page.goto(PAGE_URL);
  expect(await page.evaluate(() => xmlEscape('a\uDC00\uDC00b\uD800\uD800c \uD83D\uDE00'))).toBe('abc \uD83D\uDE00');
});

test('unterminated CMap blocks parse in linear time', async ({ page }) => {
  await page.goto(PAGE_URL);
  const ms = await page.evaluate(async () => {
    const t = performance.now();
    await parseCMap('beginbfchar '.repeat(100000) + 'beginbfrange '.repeat(100000));
    await parseCMap('beginbfrange ' + '<01><02>['.repeat(60000) + ' endbfrange');
    return performance.now() - t;
  });
  expect(ms).toBeLessThan(1500);
});

test('a CMap with bfchar and bfrange still maps correctly', async ({ page }) => {
  await page.goto(PAGE_URL);
  const got = await page.evaluate(async () => [...(await parseCMap(
    '2 beginbfchar <01> <0041> <02> <0042> endbfchar 2 beginbfrange <10> <12> <0061> <20> <21> [<0058> <0059>] endbfrange'))]);
  expect(got).toEqual([[1, 'A'], [2, 'B'], [16, 'a'], [17, 'b'], [18, 'c'], [32, 'X'], [33, 'Y']]);
});

test('more than 5,000 pages is reported, not silently cut', async ({ page }) => {
  const pdf = makePdf(Array.from({ length: 5001 }, () => ({ items: [] })));
  await page.goto(PAGE_URL);
  const got = await page.evaluate(async (b64) => {
    const doc = new PdfDocument(Uint8Array.from(atob(b64), (ch) => ch.charCodeAt(0)));
    await doc.load();
    return { n: (await doc.getPages()).length, cut: doc.pagesTruncated };
  }, pdf.toString('base64'));
  expect(got).toEqual({ n: 5000, cut: true });
});

test('Escape cancels a running conversion', async ({ page }) => {
  await load(page, makePdf(Array.from({ length: 800 }, (_, i) => ({ items: [['page ' + i, 72, 700]] }))));
  await expect(page.locator('#cancelBtn')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#status')).toHaveText('Conversion canceled.');
  await expect(page.locator('#exportBtn')).toBeDisabled();
});

test('dropping two files keeps the one-file warning on screen', async ({ page }) => {
  await page.goto(PAGE_URL);
  const b64 = makePdf([{ items: [['hello', 72, 700]] }]).toString('base64');
  await page.evaluate((data) => {
    const dt = new DataTransfer();
    const bytes = Uint8Array.from(atob(data), (ch) => ch.charCodeAt(0));
    for (const n of ['a.pdf', 'b.pdf']) dt.items.add(new File([bytes], n, { type: 'application/pdf' }));
    document.getElementById('dropZone').dispatchEvent(new DragEvent('drop', { dataTransfer: dt, bubbles: true, cancelable: true }));
  }, b64);
  await expect(page.locator('#exportBtn')).toBeEnabled();
  await expect(page.locator('#warnBox')).toContainText('Only one PDF');
});

test('a saved copy (file://) shows no links to pages it does not have', async ({ page }) => {
  await page.goto(PAGE_URL);
  await expect(page.locator('a[href$=".html"]:visible')).toHaveCount(0);
});
