// T40 PDF content tests in node: page copy / extract / reorder (src/_shared/pdf-core.js) and the pure
// page-range, selection, reorder and rotate logic of merge-pdf, split-pdf and pdf-editor.
// The browser-level merge and split downloads are covered in scripts/verify_T40_content.spec.js.
// Run: node scripts/test_T40_pdf.cjs
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const root = path.resolve(__dirname, '..');

function context(extra = {}) {
  return vm.createContext({ console, TextEncoder, TextDecoder, Uint8Array, ArrayBuffer, DataView, Map, Set, Blob, Response, DecompressionStream, CompressionStream, setTimeout, clearTimeout, performance, ...extra });
}
function loadShared(ctx, file, name) {
  vm.runInContext(fs.readFileSync(path.join(root, 'src', '_shared', file), 'utf8') + '\nglobalThis.' + name + ' = ' + name + ';', ctx);
}
function engine(ctx, slug) {
  const s = fs.readFileSync(path.join(root, 'src', slug + '.html'), 'utf8');
  vm.runInContext(s.slice(s.indexOf('/* ===== ZONE 3 START'), s.indexOf('/* ===== ZONE 3 END')), ctx);
}

/** Small uncompressed PDF. pages = [[text, ...more text]] */
function makePdf(pages) {
  const objs = [];
  const add = (body) => { objs.push(body); return objs.length; };
  const catalog = add('');
  const tree = add('');
  const font = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  const kids = [];
  for (const items of pages) {
    const ops = items.map((t, i) => `BT /F1 11 Tf 1 0 0 1 72 ${700 - i * 20} Tm (${t}) Tj ET`).join('\n');
    const content = add(`<< /Length ${ops.length} >>\nstream\n${ops}\nendstream`);
    kids.push(add(`<< /Type /Page /Parent ${tree} 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 ${font} 0 R >> >> /Contents ${content} 0 R >>`));
  }
  objs[catalog - 1] = `<< /Type /Catalog /Pages ${tree} 0 R >>`;
  objs[tree - 1] = `<< /Type /Pages /Kids [${kids.map((n) => n + ' 0 R').join(' ')}] /Count ${kids.length} >>`;
  let out = '%PDF-1.7\n';
  const offs = objs.map((body, i) => { const at = out.length; out += `${i + 1} 0 obj\n${body}\nendobj\n`; return at; });
  const xref = out.length;
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + offs.map((o) => String(o).padStart(10, '0') + ' 00000 n \n').join('');
  out += `trailer\n<< /Size ${objs.length + 1} /Root ${catalog} 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return new Uint8Array(Buffer.from(out, 'latin1'));
}
const latin1 = (u8) => Buffer.from(u8).toString('latin1');

const tests = [];
const check = (name, fn) => tests.push([name, fn]);

check('pdf-core: page count, copy/extract, reorder, rotation and bad index', async () => {
  const ctx = context(); loadShared(ctx, 'pdf-make.js', 'HCMake'); loadShared(ctx, 'pdf-core.js', 'HCPdf'); loadShared(ctx, 'pdf-render.js', 'HCRender');
  const core = ctx.HCPdf;
  const srcBytes = makePdf([['MARKER ONE'], ['MARKER TWO'], ['MARKER THREE']]);
  const src = new core.PdfDocument(srcBytes); await src.load();
  const pages = await src.getPages();
  assert.equal(pages.length, 3);
  assert.ok(latin1(srcBytes).includes('MARKER ONE'));
  // Extract page 2 only (split logic): 1 page, only MARKER TWO.
  const one = await core.copyPages(src, [1]);
  const oneBytes = await core.writePdf(one.objects, { root: one.root });
  const oneBack = new core.PdfDocument(oneBytes); await oneBack.load();
  assert.equal((await oneBack.getPages()).length, 1);
  assert.ok(latin1(oneBytes).includes('MARKER TWO'));
  assert.ok(!latin1(oneBytes).includes('MARKER ONE') && !latin1(oneBytes).includes('MARKER THREE'));
  // Reorder (3, 1, 2): pages come out in the requested order with the same count.
  const re = await core.copyPages(src, [2, 0, 1]);
  const reBytes = await core.writePdf(re.objects, { root: re.root });
  const reRaw = latin1(reBytes);
  const reBack = new core.PdfDocument(reBytes); await reBack.load();
  assert.equal((await reBack.getPages()).length, 3);
  assert.ok(reRaw.indexOf('MARKER THREE') < reRaw.indexOf('MARKER ONE'));
  assert.ok(reRaw.indexOf('MARKER ONE') < reRaw.indexOf('MARKER TWO'));
  // Rotate the copied page: set /Rotate 270 on the first page dict, then read it back with the render helper.
  const rot = await core.copyPages(src, [0]);
  const pagesDict = rot.objects.get(rot.pages.n);
  const first = rot.objects.get(pagesDict.Kids[0].n);
  first.Rotate = 270;
  const rotBytes = await core.writePdf(rot.objects, { root: rot.root });
  const rotBack = new core.PdfDocument(rotBytes); await rotBack.load();
  const rotPages = await rotBack.getPages();
  assert.equal(await ctx.HCRender.getPageRotation(rotBack, rotPages[0]), 270);
  // Bad input: a page number past the end is refused, not silently dropped.
  await assert.rejects(core.copyPages(src, [9]), /Page 10 does not exist in this PDF/);
});

check('merge-pdf and split-pdf: page range parsing (normal, edge, bad)', async () => {
  for (const slug of ['merge-pdf', 'split-pdf']) {
    const ctx = context(); engine(ctx, slug);
    const parse = (input, count) => JSON.parse(JSON.stringify(vm.runInContext(`parsePageRanges(${JSON.stringify(input)}, ${count})`, ctx)));
    // Normal: "1-3, 5" of 10 -> pages 1, 2, 3, 5. Other separators (semicolon, space, en dash) work too.
    assert.deepEqual(parse('1-3, 5', 10).pages, [1, 2, 3, 5]);
    assert.deepEqual(parse('1;3 5', 10).pages, [1, 3, 5]);
    assert.deepEqual(parse('1\u20132', 10).pages, [1, 2]);
    // Duplicates are listed once, in file order.
    assert.deepEqual(parse('3, 1, 3', 10).pages, [1, 3]);
    // Edge: whole document and a single page.
    assert.deepEqual(parse('1-10', 10).pages, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    assert.deepEqual(parse('10', 10).pages, [10]);
    // Bad: empty, zero, past the end, reversed range, letters, bad chain, no pages.
    assert.equal(parse('', 10).ok, false);
    assert.match(parse('', 10).error, /Enter a page range/);
    assert.match(parse('0', 10).error, /start at 1/);
    assert.match(parse('11', 10).error, /past the end/);
    assert.match(parse('5-2', 10).error, /lower page number/);
    assert.match(parse('abc', 10).error, /Could not read/);
    assert.match(parse('1-2-3', 10).error, /Could not read/);
    assert.match(parse('1', 0).error, /no pages/i);
    // Very long input is refused before parsing (no freeze).
    assert.equal(parse('1,'.repeat(1500), 10).ok, false);
    // Formatting: runs of 3+ pages become "a-b"; two adjacent pages are listed one by one.
    assert.equal(vm.runInContext('formatPageRanges([3, 1, 2, 5, 6, 7])', ctx), '1-3, 5-7');
    assert.equal(vm.runInContext('formatPageRanges([])', ctx), '');
    // Selection toggle adds and removes one page and keeps sorted order.
    assert.deepEqual(JSON.parse(JSON.stringify(vm.runInContext('togglePageSelection([1, 3], 2)', ctx))), [1, 2, 3]);
    assert.deepEqual(JSON.parse(JSON.stringify(vm.runInContext('togglePageSelection([1, 3], 3)', ctx))), [1]);
  }
  // merge-pdf helpers: reorder up/down stays in bounds, output names are safe, base name falls back.
  const ctx = context(); engine(ctx, 'merge-pdf');
  assert.deepEqual(JSON.parse(JSON.stringify(vm.runInContext('moveItem(["a", "b", "c"], 0, 1)', ctx))), ['b', 'a', 'c']);
  assert.deepEqual(JSON.parse(JSON.stringify(vm.runInContext('moveItem(["a", "b", "c"], 0, -1)', ctx))), ['a', 'b', 'c']);
  assert.equal(vm.runInContext('selectedFileName("My File.PDF")', ctx), 'My File_selected-pages.pdf');
  assert.equal(vm.runInContext('pdfBaseName("../../a/b:c.pdf")', ctx), 'b_c');
  assert.equal(vm.runInContext('pdfBaseName("   ")', ctx), 'document');
  assert.equal(vm.runInContext('normalizeRotation(-90)', ctx), 270);
});

check('pdf-editor: delete, move and rotate pages (normal, edge, bad)', async () => {
  const ctx = context(); loadShared(ctx, 'pdf-core.js', 'HCPdf'); engine(ctx, 'pdf-editor');
  const run = (code) => JSON.parse(JSON.stringify(vm.runInContext(code, ctx)));
  // Delete pages at 0-based positions 1 and 3 of 4 -> the other two stay in order.
  assert.deepEqual(run('deletePages(["a", "b", "c", "d"], [1, 3])'), ['a', 'c']);
  // Edge: deleting nothing and deleting a position that does not exist leave the list unchanged.
  assert.deepEqual(run('deletePages(["a", "b"], [])'), ['a', 'b']);
  assert.deepEqual(run('deletePages(["a", "b"], [5, -1])'), ['a', 'b']);
  // Move page 1 to the end, and moving out of range is ignored.
  assert.deepEqual(run('movePage(["a", "b", "c"], 0, 2)'), ['b', 'c', 'a']);
  assert.deepEqual(run('movePage(["a", "b", "c"], 9, 0)'), ['a', 'b', 'c']);
  assert.deepEqual(run('movePage("not a list", 0, 1)'), []);
  // Rotate in 90-degree steps with wrap-around: 270+90 -> 0, 0-90 -> 270, 90+90 -> 180, 45 snaps to 90 then +90 -> 180.
  assert.equal(vm.runInContext('rotatePage(270, 90)', ctx), 0);
  assert.equal(vm.runInContext('rotatePage(0, -90)', ctx), 270);
  assert.equal(vm.runInContext('rotatePage(90, 90)', ctx), 180);
  assert.equal(vm.runInContext('rotatePage(45, 90)', ctx), 180);
  // A 90/270 turn swaps the displayed width and height; 0/180 keeps them.
  assert.deepEqual(run('displayedSize(612, 792, 90)'), { width: 792, height: 612 });
  assert.deepEqual(run('displayedSize(612, 792, 270)'), { width: 792, height: 612 });
  assert.deepEqual(run('displayedSize(612, 792, 0)'), { width: 612, height: 792 });
});

(async () => {
  let failed = 0;
  for (const [name, fn] of tests) {
    try { await fn(); console.log('ok  ', name); }
    catch (e) { failed++; console.log('FAIL', name, '\n     ', String(e.message).split('\n')[0]); }
  }
  console.log(failed ? `${failed} of ${tests.length} failed` : `all ${tests.length} PDF checks passed`);
  process.exit(failed ? 1 : 0);
})();
