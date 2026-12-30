"""T10: exercise the real pure engine and reject malformed PDFs without repair.

Run: python -I scripts/verify_markdown_pdf.py [--html PATH] [--out PATH]
Requires local Node, pypdf, PyMuPDF and reportlab; never downloads dependencies.
"""
import argparse
import io
import json
from pathlib import Path
import re
import subprocess
import warnings

from pypdf import PdfReader
import pymupdf
from reportlab.pdfbase import _fontdata


def strict(data):
    def require(condition, message):
        if not condition:
            raise ValueError(message)

    end = re.search(rb'startxref\n(\d+)\n%%EOF\n$', data)
    require(end is not None, 'missing startxref/EOF')
    at = int(end[1])
    require(data[at:at + 5] == b'xref\n', 'startxref offset')
    header = re.match(rb'xref\n0 (\d+)\n', data[at:])
    require(header is not None, 'xref subsection')
    size = int(header[1])
    pos = at + header.end()
    entries = data[pos:pos + 20 * size]
    require(entries[:20] == b'0000000000 65535 f \n', 'free object zero')
    objects = {int(m[1]): m for m in re.finditer(rb'(?m)^(\d+) 0 obj\n(.*?)\nendobj\n', data, re.S)}
    require(size == len(objects) + 1, f'xref /Size={size}, actual objects+1={len(objects) + 1}')
    for n in range(1, size):
        entry = entries[n * 20:(n + 1) * 20]
        require(re.fullmatch(rb'\d{10} 00000 n \n', entry) is not None, f'xref entry {n}')
        require(n in objects and int(entry[:10]) == objects[n].start(), f'xref offset {n}')
    trailer = data[pos + 20 * size:end.start()]
    require(re.fullmatch(rb'trailer\n<< /Size ' + str(size).encode() + rb' /Root 1 0 R >>\n', trailer) is not None, 'trailer /Size /Root')
    require(b'/Type /Catalog /Pages 2 0 R' in objects[1][2], 'Root catalog')
    # /Info is optional; every reference, including /Info if added, must resolve.
    for ref in re.finditer(rb'(\d+) 0 R', data):
        require(int(ref[1]) in objects, 'dangling indirect reference')
    streams = 0
    for obj in objects.values():
        body = obj[2]
        if b'\nstream\n' in body:
            length = re.search(rb'/Length (\d+)', body)
            require(length is not None, 'missing stream length')
            content = body.split(b'\nstream\n', 1)[1]
            require(content[int(length[1]):] == b'\nendstream', 'stream /Length mismatch')
            streams += 1
        if b'/Type /Page ' in body:
            ref = int(re.search(rb'/Contents (\d+) 0 R', body)[1])
            require(b'\nstream\n' in objects[ref][2], 'page /Contents not stream')
    with warnings.catch_warnings():
        warnings.simplefilter('error')
        reader = PdfReader(io.BytesIO(data), strict=True)
        texts = [page.extract_text() for page in reader.pages]
        require(len(texts) == streams == int(reader.trailer['/Root']['/Pages']['/Count']), 'page tree count')
    doc = pymupdf.open(stream=data, filetype='pdf')
    require(not doc.is_repaired, 'MuPDF needed repair')
    require(len(doc) == len(texts), 'independent page count')
    return texts, doc


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--html', default='src/markdown-to-pdf-converter.html')
    parser.add_argument('--out', default='tmp/pdfs/T10/current')
    args = parser.parse_args()
    out = Path(args.out)
    out.mkdir(parents=True, exist_ok=True)
    js = r'''
const fs = require('fs'), vm = require('vm');
const html = fs.readFileSync(process.argv[1], 'utf8');
const engine = html.slice(html.indexOf('var MAX_CHARS'), html.indexOf('var uiState'));
const ctx = {}; vm.createContext(ctx); vm.runInContext(engine, ctx);
const sample = 'é ñ ü ç à ø ß æ — “curly” ‘quotes’';
const md = sample + '\n\n**' + sample + '**\n\n`' + sample + '`\n\n' + 'æ'.repeat(40) + '**TAIL**';
const results = {};
for (const [name, input] of [['one', md], ['two', ('row\n\n').repeat(45)], ['many', (sample + '\n\n').repeat(500)]]) {
 const r = ctx.convertMarkdown(input, 'letter');
 if (!r.ok || r.truncated) throw Error('conversion failed');
 results[name] = {pages:r.stats.pages, pdf:Buffer.from(r.pdf).toString('base64')};
}
results.widths = {};
for (const font of ['Helvetica', 'Helvetica-Bold', 'Courier']) {
 const key = font === 'Helvetica' ? ctx.FONT_HELVETICA : font === 'Courier' ? ctx.FONT_COURIER : ctx.FONT_BOLD;
 results.widths[font] = Object.fromEntries(Array.from('éñüçàøßæÆÐØÞðþ').map(c => [c, ctx.glyphWidth(c,key)]));
}
console.log(JSON.stringify(results));
'''
    result = json.loads(subprocess.check_output(['node', '-e', js, args.html], text=True, encoding='utf-8'))
    import base64
    failures = []
    sample = 'é ñ ü ç à ø ß æ — “curly” ‘quotes’'
    for name in ['one', 'two', 'many']:
        data = base64.b64decode(result[name]['pdf'])
        (out / (name + '.pdf')).write_bytes(data)
        try:
            texts, doc = strict(data)
            assert (len(texts) == 1 if name == 'one' else len(texts) == 2 if name == 'two' else len(texts) >= 14)
            if name != 'two':
                assert sample in texts[0] and sample in doc[0].get_text()
            print(f'{name}: strict structure + pypdf strict=True + MuPDF no repair OK; {len(texts)} pages')
            if name == 'one':
                print('Extracted: ' + texts[0].splitlines()[0])
                doc[0].get_pixmap(matrix=pymupdf.Matrix(1.5, 1.5)).save(str(out / 'one.png'))
            if name == 'many':
                doc[-1].get_pixmap().save(str(out / 'last.png'))
        except (ValueError, AssertionError) as error:
            failures.append(name)
            print(f'{name}: REJECTED: {error}')
            # Show encoded text even when malformed xref prevents a strict read.
            literal = re.search(rb'\((.*?)\) Tj', data)[1]
            literal = re.sub(rb'\\([0-7]{3})', lambda m: bytes([int(m[1], 8)]), literal)
            print('First PDF text: ' + literal.decode('cp1252'))
    for font, widths in result['widths'].items():
        for char, actual in widths.items():
            glyph = _fontdata.encodings['WinAnsiEncoding'][ord(char)]
            expected = _fontdata.widthsByFontGlyph[font][glyph]
            if actual != expected:
                failures.append(f'{font}/{char}')
                print(f'Width mismatch {font}/{char}: {actual}, AFM {expected}')
    if failures:
        raise SystemExit('REJECTED: ' + ', '.join(failures))
    print('All accent/ligature widths match independent Adobe core AFM tables.')


if __name__ == '__main__':
    main()
