// Runs the real toolMatches() from src/index.html against the real tool list. Each phrase must find the named tool.
// Run: node scripts/test_home_search.cjs
const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'src', 'index.html'), 'utf8');
const small = html.match(/const SMALL_WORDS = .*;/)[0];
const fn = html.match(/function toolMatches\(name, query\) \{[\s\S]*?\n    \}/)[0];
const toolMatches = new Function(small + fn + 'return toolMatches;')();
const tools = [...html.matchAll(/<li data-name="([^"]*)"><a href="([a-z0-9-]+)\.html">([^<]*)<\/a>/g)]
  .map((m) => ({ slug: m[2], hay: m[1] + ' ' + m[3].replace(/&amp;/g, '&') }));
const find = (q) => tools.filter((t) => toolMatches(t.hay, q)).map((t) => t.slug);
const WANT = {
  'pdf to word': 'pdf-to-word', 'word to pdf': 'word-to-pdf', 'jpg to pdf': 'images-to-pdf', 'pdf to jpg': 'pdf-to-jpg', 'png to jpg': 'image-format-converter',
  'heic to jpg': 'heic-to-jpg', 'pdf merge': 'merge-pdf', 'merge pdfs': 'merge-pdf', 'combine pdf': 'merge-pdf', 'split pdf': 'split-pdf', 'edit pdf': 'pdf-editor',
  'unlock pdf': 'protect-pdf', 'password protect pdf': 'protect-pdf', 'compress pdf': 'compress-pdf', 'pdf compressor': 'compress-pdf', 'sign pdf': 'sign-pdf',
  'excel to pdf': 'excel-to-pdf', 'pdf to excel': 'pdf-to-excel', 'powerpoint to pdf': 'powerpoint-to-pdf', 'html to pdf': 'html-to-pdf-converter',
  'image resizer': 'resize-image', 'resize image': 'resize-image', 'make image smaller': 'resize-image', 'crop image': 'resize-image', 'image compressor': 'compress-image',
  'compress jpg': 'compress-image', 'background remover': 'remove-background', 'remove background': 'remove-background', 'photo editor': 'layered-image-editor',
  'convert photo': 'image-format-converter', 'heif': 'heic-to-jpg', 'qr code': 'qr-code-generator', 'make a gif': 'gif-maker', 'logo maker': 'logo-maker',
  'image to text': 'image-to-text', 'ocr': 'image-to-text', 'mp4 to mp3': 'mp4-to-mp3', 'video to gif': 'video-to-gif', 'text to speech': 'text-to-speech',
  'speech to text': 'audio-to-text', 'audio to text': 'audio-to-text', 'transcribe audio': 'audio-to-text', 'transcribe recording': 'audio-to-text',
  'cut video': 'trim-video', 'video editor': 'movie-maker', 'compress video': 'video-compressor', 'screen recorder': 'screen-recorder', 'combine audio': 'audio-cutter',
  'word count': 'word-counter', 'grammar check': 'grammar-checker', 'spell check': 'grammar-checker', 'resume': 'resume-builder', 'format json': 'json-formatter-validator',
  'json formatter': 'json-formatter-validator', 'password generator': 'password-generator', 'epoch': 'unix-timestamp-converter', 'word search': 'puzzle-maker',
  'rent vs buy': 'rent-vs-buy-calculator', 'salary to hourly': 'salary-calculator', 'paystub': 'salary-calculator', 'car payment': 'auto-loan-calculator',
  'mortgage calculator': 'mortgage-calculator', 'credit card payoff': 'debt-payoff-calculator', 'tip': 'tip-calculator', 'percent off': 'percentage-calculator',
  'tax': 'sales-tax-calculator', 'taxes': '1099-quarterly-tax-calculator', 'scientific calculator': 'graphing-calculator', 'stopwatch': 'countdown-timer',
  'coin flip': 'random-picker', 'binary converter': 'number-base-converter', 'unit converter': 'length-converter', 'cm to inches': 'length-converter',
  'kg to lbs': 'length-converter', 'pregnancy': 'due-date-calculator', 'bmi': 'bmi-calculator', 'concrete': 'concrete-slab-calculator', 'PDF  To  Word ': 'pdf-to-word',
};
let bad = 0;
for (const [q, slug] of Object.entries(WANT)) {
  const got = find(q);
  if (!got.includes(slug) || got.length > 40) { bad++; console.log(`FAIL "${q}" -> want ${slug}, got ${got.length}: ${got.slice(0, 6).join(', ')}`); }
}
const is = (ok, what) => { if (!ok) { bad++; console.log('FAIL ' + what); } };
is(find('').length === tools.length && find('   ').length === tools.length, 'empty search shows every tool');
is(find('zzqx').length === 0, 'nonsense finds nothing');
is(find('???').length === 0, 'punctuation only finds nothing');
is(find('to').length > 0, 'a small word alone still searches');
is(find('x'.repeat(200000)).length === 0, 'huge text is handled');
console.log(`${bad ? 'FAIL' : 'OK'} home search: ${Object.keys(WANT).length} phrases, ${tools.length} tools, ${bad} problem(s)`);
process.exit(bad ? 1 : 0);
