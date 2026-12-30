// T40 shared-code content tests in node: src/_shared helpers (zip, pdf-core, pdf-make, pdf-render, image-io).
// Covers normal, edge and bad input. Run: node scripts/test_T40_shared.cjs
// Expected values are written out and checked against independent working (shown in comments).
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const root = path.resolve(__dirname, '..');

function context(extra = {}) {
  return vm.createContext({ console, TextEncoder, TextDecoder, Uint8Array, ArrayBuffer, DataView, Map, Set, Blob, Response, DecompressionStream, CompressionStream, setTimeout, clearTimeout, performance, ...extra });
}
function load(files, ctx) {
  for (const f of files) {
    const code = fs.readFileSync(path.join(root, 'src', '_shared', f), 'utf8');
    vm.runInContext(code + '\nglobalThis.' + exportName(f) + ' = ' + exportName(f) + ';', ctx);
  }
}
function exportName(f) {
  return { 'zip.js': 'HCZip', 'pdf-core.js': 'HCPdf', 'pdf-render.js': 'HCRender', 'pdf-make.js': 'HCMake', 'image-io.js': 'HCImg' }[f];
}
const text = (u8) => new TextDecoder().decode(u8);
const tests = [];
const check = (name, fn) => tests.push([name, fn]);

// ---------- zip.js (src/_shared/zip.js) ----------
check('zip: CRC-32 check value and empty archive', async () => {
  const ctx = context(); load(['zip.js'], ctx);
  const z = ctx.HCZip;
  // Standard CRC-32 check value: CRC32("123456789") = 0xCBF43926.
  assert.equal(z.crc32(new TextEncoder().encode('123456789')), 0xCBF43926);
  assert.equal(z.crc32(new TextEncoder().encode('')), 0);
  // Empty archive: valid EOCD record (PK\x05\x06) and zero entries.
  const empty = await z.zip([]);
  assert.deepEqual(Array.from(empty.slice(0, 4)), [0x50, 0x4b, 0x05, 0x06]);
  assert.equal((await z.unzip(empty)).size, 0);
});
check('zip: round trip store and deflate, binary and empty files', async () => {
  const ctx = context(); load(['zip.js'], ctx);
  const z = ctx.HCZip;
  const bin = new Uint8Array([0, 1, 2, 255, 128, 10, 13]);
  const entries = [{ name: 'a.txt', data: 'hello' }, { name: 'dir/b.bin', data: bin }, { name: 'empty.txt', data: '' }, { name: 'long.txt', data: 'abc'.repeat(5000) }];
  for (const method of ['store', 'deflate']) {
    const zip = await z.zip(entries, { method });
    const map = await z.unzip(zip);
    assert.equal(map.size, 4);
    assert.equal(text(map.get('a.txt')), 'hello');
    assert.deepEqual(Array.from(map.get('dir/b.bin')), Array.from(bin));
    assert.equal(map.get('empty.txt').length, 0);
    assert.equal(text(map.get('long.txt')), 'abc'.repeat(5000));
  }
  // Deflate makes repeated text much smaller; store does not shrink the payload.
  const small = await z.zip([{ name: 'long.txt', data: 'abc'.repeat(5000) }]);
  assert.ok(small.length < 500, 'deflate should compress repeated text below 500 bytes, got ' + small.length);
  // The first local header records the method: 8 = deflate, 0 = store.
  assert.equal(new DataView(small.buffer, small.byteOffset).getUint16(8, true), 8);
  const stored = await z.zip([{ name: 'x', data: 'x' }], { method: 'store' });
  assert.equal(new DataView(stored.buffer, stored.byteOffset).getUint16(8, true), 0);
});
check('zip: bad input and corrupt archives are rejected', async () => {
  const ctx = context(); load(['zip.js'], ctx);
  const z = ctx.HCZip;
  await assert.rejects(z.zip('not a list'), /array/i);
  await assert.rejects(z.zip([{ name: 'a', data: '1' }, { name: 'a', data: '2' }]), /duplicate/i);
  await assert.rejects(z.zip([{ name: '../evil', data: 'x' }]), /name|path/i);
  await assert.rejects(z.unzip('not a zip file at all, just text'), /ZIP|corrupt/i);
  // Truncated archive: cut the last 10 bytes (breaks the EOCD record).
  const good = await z.zip([{ name: 'a.txt', data: 'hello' }], { method: 'store' });
  await assert.rejects(z.unzip(good.slice(0, good.length - 10)), /ZIP|corrupt|record/i);
  // One flipped data byte is caught by the CRC check: "hello" -> "hfllo".
  const bad = good.slice();
  const at = Buffer.from(bad).indexOf(Buffer.from('hello'));
  assert.ok(at > 0);
  bad[at + 1] ^= 0x01;
  await assert.rejects(z.unzip(bad), /CRC|corrupt|checksum/i);
});

// ---------- pdf-make.js + pdf-core.js (src/_shared/pdf-make.js, pdf-core.js) ----------
check('pdf-make: text metrics, encoding and text cleanup', async () => {
  const ctx = context(); load(['pdf-make.js'], ctx);
  const m = ctx.HCMake;
  // Helvetica widths (1/1000 em): H 722, e 556, l 222, l 222, o 556 = 2,278; x 10 pt / 1000 = 22.78 pt.
  assert.equal(Math.round(m.measure('sans', 'Hello', 10) * 100) / 100, 22.78);
  // Courier is fixed 600/1000 em: 4 chars at 10 pt = 24 pt.
  assert.equal(m.measure('mono', 'abcd', 10), 24);
  // WinAnsi: e-acute is 0xE9; the em dash has a WinAnsi code (0x97); an emoji is lost -> '?'.
  assert.deepEqual(Array.from(m.encodeWinAnsi('café')).slice(-1), [0xE9]);
  const cleaned = m.cleanText('a\u0000b\tc 😀');
  assert.equal(cleaned.text, 'ab c ?');
  assert.equal(cleaned.lost, 1);
});
check('pdf-make: builds a valid PDF that pdf-core reads back', async () => {
  const ctx = context(); load(['pdf-make.js', 'pdf-core.js'], ctx);
  const m = ctx.HCMake, core = ctx.HCPdf;
  const doc = m.createDoc({ title: 'T40', date: new Date(Date.UTC(2026, 0, 1)) });
  // Drawing before addPage is a caller error with a machine code.
  assert.throws(() => doc.text('x', 10, 10), (e) => e.code === 'no-page');
  doc.addPage(300, 200); doc.text('First page marker', 20, 100, { size: 12 });
  doc.addPage(300, 200); doc.text('Second page marker', 20, 100);
  const bytes = await doc.save();
  assert.ok(text(bytes.slice(0, 6)).startsWith('%PDF-1'), 'file starts with a PDF header');
  assert.equal(doc.pageCount, 2);
  const parsed = new core.PdfDocument(bytes);
  await parsed.load();
  assert.equal((await parsed.getPages()).length, 2);
  // HCMake compresses page text streams, so the text is checked by page count and a re-parse.
  assert.ok(Buffer.from(bytes).toString('latin1').includes('/FlateDecode'), 'text streams are Flate-compressed');
  // Bad input: no pages cannot be saved; a page size of 0 is refused; a tiny byte budget refuses.
  const emptyDoc = m.createDoc({});
  await assert.rejects(emptyDoc.save(), (e) => e.code === 'no-pages');
  assert.throws(() => doc.addPage(0, 100), (e) => e.code === 'bad-page');
  const tiny = m.createDoc({ maxBytes: 20 });
  tiny.addPage(100, 100); tiny.text('hello', 10, 10);
  await assert.rejects(tiny.save(), (e) => e.code === 'toobig');
});
check('pdf-core: rejects non-PDF and truncated files, decodes filters', async () => {
  const ctx = context(); load(['pdf-make.js', 'pdf-core.js'], ctx);
  const m = ctx.HCMake, core = ctx.HCPdf;
  const notPdf = new core.PdfDocument(new TextEncoder().encode('this is not a PDF document at all'));
  await assert.rejects(notPdf.load(), (e) => /PDF|header/i.test(e.message || String(e)));
  const doc = m.createDoc({});
  doc.addPage(200, 200); doc.text('truncate me', 10, 10);
  const bytes = await doc.save();
  const cut = new core.PdfDocument(bytes.slice(0, 20));
  await assert.rejects(cut.load(), () => true);
  // ASCIIHexDecode: "48656C6C6F>" = "Hello"; end of data also ends the run ("48656C6C6F" without '>').
  const budget = core.makeBudget({});
  assert.equal(text(await core.asciiHexDecode(new TextEncoder().encode('48656C6C6F>'), budget, 100)), 'Hello');
  assert.equal(text(await core.asciiHexDecode(new TextEncoder().encode('48656C6C6F'), budget, 100)), 'Hello');
});

// ---------- pdf-render.js (src/_shared/pdf-render.js) ----------
check('pdf-render: rotation, display size, scale caps and guard', async () => {
  const ctx = context(); load(['pdf-make.js', 'pdf-core.js', 'pdf-render.js'], ctx);
  const m = ctx.HCMake, core = ctx.HCPdf, r = ctx.HCRender;
  // Rotation is rounded to the nearest 90 degrees and wrapped to 0..359.
  assert.deepEqual(Array.from([0, 90, 180, 270, 360, -90, 450, 359, NaN, 'x'].map((a) => r.normRotation(a))), [0, 90, 180, 270, 0, 270, 90, 0, 0, 0]);
  // A 90/270 turn swaps width and height.
  assert.deepEqual({ ...r.displaySize({ width: 612, height: 792 }, 90) }, { width: 792, height: 612 });
  assert.deepEqual({ ...r.displaySize({ width: 612, height: 792 }, 180) }, { width: 612, height: 792 });
  // Requested 2x on a letter page with maxSide 1000: limited by 1000/792 = 1.2626.
  assert.equal(Math.round(r.fitScale(612, 792, 2, 1000, 1e6) * 10000) / 10000, 1.2626);
  // Guard: a simple vector page with no resources is accepted; a page with shading (/Sh sh) is refused
  // with a named reason. (A page whose font has no explicit /Widths is refused too: see pdf-render.)
  const okDoc = { resolve: async (x) => x, readContents: async () => '0 0 1 rg 10 10 50 50 re f' };
  await r.assertRasterExportSupported(okDoc, [{ dict: { MediaBox: [0, 0, 100, 100] } }]); // does not throw
  const badDoc = { resolve: async (x) => x, readContents: async () => '/Sh sh' };
  await assert.rejects(r.assertRasterExportSupported(badDoc, [{ dict: { MediaBox: [0, 0, 100, 100] } }]), /shading/i);
  void m; void core;
});

// ---------- image-io.js (src/_shared/image-io.js, pure helpers) ----------
check('image-io: sniff, dimensions, sizes, names and limits', async () => {
  const ctx = context(); load(['image-io.js'], ctx);
  const img = ctx.HCImg;
  // PNG signature (8 bytes) is recognised; random bytes are not; empty input is null.
  const png = new Uint8Array(24); png.set([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);
  new DataView(png.buffer).setUint32(16, 800); new DataView(png.buffer).setUint32(20, 600);
  assert.equal(img.sniff(png), 'png');
  assert.equal(img.sniff(new Uint8Array([1, 2, 3, 4])), null);
  assert.equal(img.sniff(null), null);
  // PNG width/height live at bytes 16 and 20 (big-endian).
  assert.deepEqual({ ...img.probeDimensions(png) }, { width: 800, height: 600 });
  // GIF header "GIF89a": width and height are little-endian 16-bit at bytes 6 and 8.
  const gif = new Uint8Array(13); gif.set([0x47, 0x49, 0x46, 0x38, 0x39, 0x61]); gif[6] = 0x40; gif[7] = 0x01; gif[8] = 0xF0; gif[9] = 0x00;
  assert.equal(img.sniff(gif), 'gif');
  assert.deepEqual({ ...img.probeDimensions(gif) }, { width: 320, height: 240 });
  // Byte formatting: 1023 B -> "1023 B", 1024 -> "1.0 KB", 1536 -> "1.5 KB", 1 MiB -> "1.0 MB".
  assert.deepEqual(Array.from([0, 1023, 1024, 1536, 1048576, NaN].map((n) => img.formatBytes(n))), ['0 B', '1023 B', '1.0 KB', '1.5 KB', '1.0 MB', '0 B']);
  // Unsafe path characters are stripped from download names; the extension follows the target format.
  // Every path separator becomes a dash, so "../../etc/passwd" cannot point at a folder.
  assert.equal(img.sanitizeFileName('../../etc/passwd'), '-..-etc-passwd');
  assert.equal(img.sanitizeFileName(''), 'download.bin');
  assert.equal(img.sanitizeSuffix(' a/b:c* '), 'a-b-c');
  assert.equal(img.outputName('photo.PNG', '_small', 'webp'), 'photo_small.webp');
  // Case-insensitive unique names: the second "A.PNG" becomes "A (2).PNG".
  assert.deepEqual(Array.from(img.uniqueNames(['a.png', 'A.PNG', 'b.png'])), ['a.png', 'A (2).PNG', 'b.png']);
  // checkFile: missing, empty, too large, and normal.
  assert.equal(img.checkFile(null).ok, false);
  assert.equal(img.checkFile(null).error, 'Choose an image first.');
  assert.equal(img.checkFile({ size: 0 }).ok, false);
  assert.equal(img.checkFile({ size: img.LIMITS.maxFileBytes + 1 }).ok, false);
  assert.equal(img.checkFile({ size: 1000 }).ok, true);
  // Canvas limits: a 16385 px side or a 5000 x 5000 area (25 MP > 16.7 MP) does not fit; 1000 x 1000 does.
  assert.equal(img.fitsCanvas(1000, 1000), true);
  assert.equal(img.fitsCanvas(16385, 1), false);
  assert.equal(img.fitsCanvas(5000, 5000), false);
  assert.equal(img.fitsCanvas(0, 10), false);
  // fitCanvasSize shrinks an oversized image to the side cap and stays inside the area cap.
  const fit = img.fitCanvasSize(32768, 16384, { maxSide: 16384, maxArea: 16700000 });
  assert.equal(fit.ok, true); assert.equal(fit.scaled, true);
  assert.ok(fit.width <= 16384 && fit.width * fit.height <= 16700000);
});

(async () => {
  let failed = 0;
  for (const [name, fn] of tests) {
    try { await fn(); console.log('ok  ', name); }
    catch (e) { failed++; console.log('FAIL', name, '\n     ', String(e.message).split('\n')[0]); }
  }
  console.log(failed ? `${failed} of ${tests.length} failed` : `all ${tests.length} shared-code checks passed`);
  process.exit(failed ? 1 : 0);
})();
