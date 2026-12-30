const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const vm = require('vm');
const root = path.resolve(__dirname, '..');
const source = slug => fs.readFileSync(path.join(root,'src',slug+'.html'),'utf8');
const file = slug => pathToFileURL(path.join(root,'src',slug+'.html')).href;
function engine(slug) { const s=source(slug); return s.slice(s.indexOf('/* ===== ZONE 3 START'),s.indexOf('/* ===== ZONE 3 END')); }
test('T12 adult boundaries and pediatric clipboard', async () => {
  const ctx=vm.createContext({}); vm.runInContext(engine('bmi-calculator'),ctx);
  for (const bmi of [18.5,24.89,24.9,24.95,24.999,25]) {
    const r=vm.runInContext(`computeBmi({kg:${bmi*4},m:2,age:20,units:'metric'})`,ctx);
    expect(r.category.key).toBe(bmi<25?'healthy':'overweight');
    expect(r.direction).toBe(bmi<25?'inside':'above');
  }
  for (const age of [10,19]) {
    const text=vm.runInContext(`summaryText(computeBmi({kg:35,m:1.4,age:${age},units:'metric'}))`,ctx);
    expect(text).not.toMatch(/Healthy weight range:|Your weight:|Category: Underweight/);
    expect(text).toContain('do not apply to children and teens');
  }
});
test('T12 UI hides adult targets and chart for children and restores for adults', async ({page})=>{
  await page.goto(file('bmi-calculator'));
  await page.locator('#weight').fill('35'); await page.locator('#height-cm').fill('140');
  for (const age of ['10','19']) {
    await page.locator('#age').fill(age);
    await expect(page.locator('#adult-targets')).toBeHidden();
    await expect(page.locator('#adult-categories')).toBeHidden();
    await expect(page.locator('#out-warn')).toContainText('do not apply');
  }
  await page.locator('#age').fill('20');
  await expect(page.locator('#adult-targets')).toBeVisible();
  await expect(page.locator('#adult-categories')).toBeVisible();
});
test('T13 offline worker normal, zero-length, timeout, recovery and cancellation', async ({page,context})=>{
  await context.setOffline(true);
  const requests=[]; page.on('request',r=>{if(/^https?:/.test(r.url())) requests.push(r.url());});
  await page.goto(file('regex-tester'));
  await page.locator('#test-text').fill('abc abc');
  await page.locator('#pattern-input').fill('abc');
  await expect(page.locator('#match-list .rx-item')).toHaveCount(2);
  await page.locator('#replacement-input').fill('X');
  await expect(page.locator('#replace-preview')).toHaveText('X X');
  await page.locator('#test-text').fill('');
  for (const pattern of ['^$', '^', '$']) {
    await page.locator('#pattern-input').fill(pattern);
    await expect(page.locator('#match-list .rx-item')).toHaveCount(1);
    await expect(page.locator('#match-list')).toContainText('zero-length');
    await expect(page.locator('.rx-zero')).toHaveCount(1);
  }
  await page.locator('#test-text').fill('ab');
  await page.locator('#pattern-input').fill('(?=.)');
  await expect(page.locator('#match-list .rx-item')).toHaveCount(2);
  await page.locator('#test-text').fill('a'.repeat(32)+'!');
  const start=Date.now();
  await page.locator('#pattern-input').fill('^(a+)+$');
  await page.waitForTimeout(250);
  expect(await page.evaluate(()=>document.readyState)).toBe('complete');
  await expect(page.locator('#error-box')).toContainText('timed out after 1 second', {timeout:3500});
  expect(Date.now()-start).toBeLessThan(4000);
  await expect(page.locator('#download-btn')).toBeDisabled();
  await page.locator('#pattern-input').fill('a+');
  await expect(page.locator('#match-list .rx-item')).toHaveCount(1);
  await page.locator('#pattern-input').fill('^(a+)+$');
  await page.waitForTimeout(250);
  await page.locator('#clear-btn').click();
  await page.waitForTimeout(1100);
  await expect(page.locator('#error-box')).toBeHidden();
  expect(requests).toEqual([]);
});
test('T14 Form XObject gradient is rejected before export work', async ({page})=>{
  await page.addScriptTag({content:fs.readFileSync(path.join(root,'src/_shared/pdf-core.js'),'utf8')+'\n'+fs.readFileSync(path.join(root,'src/_shared/pdf-render.js'),'utf8')});
  const bytes=Array.from(fs.readFileSync(path.join(root,'reports/review/fixtures/T14-form-shading.pdf')));
  const result=await page.evaluate(async bytes=>{
    const doc=new HCPdf.PdfDocument(new Uint8Array(bytes)); await doc.load(); const pages=await doc.getPages();
    try { await HCRender.assertRasterExportSupported(doc,pages); return 'unexpectedly accepted'; } catch(e) { return e.message; }
  },bytes);
  expect(result).toContain('Page 1: shading');
  expect(result).toContain('No raster PDF was created');
});
test('T14b fail-closed diagnostics and supported empty page', async ({page})=>{
  await page.addScriptTag({content:fs.readFileSync(path.join(root,'src/_shared/pdf-core.js'),'utf8')+'\n'+fs.readFileSync(path.join(root,'src/_shared/pdf-render.js'),'utf8')});
  const messages=await page.evaluate(async()=>{
    const cases=[{content:'/Missing Do'},{content:'/S sh'},{content:'/Pattern cs'},{content:'/G gs'},{Group:{}},{Annots:[{}]},{content:'BT /Missing 12 Tf ET'},{content:'BI /W 1 /H 1 ID x EI'},{content:'mystery'},{content:'q'},{content:'4 Tr'},{content:'0 w'}];
    const messages=[];
    for (const dict of [...cases,{}]) {
      const doc={resolve:async x=>x,readContents:async()=>dict.content||''};
      try { await HCRender.assertRasterExportSupported(doc,[{dict:{MediaBox:[0,0,100,100],...dict}}]); messages.push('accepted'); } catch(e) { messages.push(e.message); }
    }
    return messages;
  });
  ['resource dictionary','shading','patterns','transparency','transparency groups','annotations','resource dictionary','inline images','unknown','unfinished','text stroke or clipping','hairline'].forEach((label,i)=>expect(messages[i]).toContain(label));
  expect(messages.at(-1)).toBe('accepted');
});
test('T14 full compressor UI stops with warning and no downloadable raster PDF', async ({page},testInfo)=>{
  const html=source('compress-pdf').replace(/\/\*@include\s+(_shared\/[A-Za-z0-9_.-]+\.js)\s*\*\//g,(_,name)=>fs.readFileSync(path.join(root,'src',name),'utf8'));
  const local=testInfo.outputPath('compress-pdf.html'); fs.mkdirSync(path.dirname(local),{recursive:true}); fs.writeFileSync(local,html);
  await page.goto(pathToFileURL(local).href);
  await page.locator('#pdfInput').setInputFiles(path.join(root,'reports/review/fixtures/T14-form-shading.pdf'));
  await page.locator('#pdfMode').selectOption('raster');
  await expect(page.locator('#rasterWarn')).toContainText('works for simple PDFs');
  await page.locator('#compressBtn').click();
  await expect(page.locator('.error-box')).toContainText('shading');
  await expect(page.locator('#downloadBtn')).toBeDisabled();
  await expect(page.locator('#resultCard')).toBeHidden();
});
test('T13 unavailable workers fail clearly without synchronous matching', async ({page})=>{
  await page.addInitScript(()=>{window.Worker=function(){throw new Error('unavailable');};});
  await page.goto(file('regex-tester'));
  await page.locator('#test-text').fill('a'.repeat(32)+'!');
  await page.locator('#pattern-input').fill('^(a+)+$');
  await expect(page.locator('#error-box')).toContainText('cannot start a local regex worker');
  await expect(page.locator('#download-btn')).toBeDisabled();
});

// A standard Courier font with explicit metrics: no approximate advance fallback.
function simplePdf() {
  const content='0 0 1 rg 10 10 180 20 re f 0 g BT /F1 24 Tf 20 65 Td (HELLO PDF) Tj ET\n%'+'.'.repeat(30000)+'\n';
  const objects=['<< /Type /Catalog /Pages 2 0 R >>','<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 200 100] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>',
    `<< /Length ${content.length} >>\nstream\n${content}endstream`,
    `<< /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding /FirstChar 32 /LastChar 126 /Widths [${Array(95).fill(600).join(' ')}] >>`];
  let out='%PDF-1.4\n', offsets=[0];
  objects.forEach((obj,i)=>{offsets.push(Buffer.byteLength(out));out+=`${i+1} 0 obj\n${obj}\nendobj\n`;});
  const xref=Buffer.byteLength(out);out+=`xref\n0 6\n0000000000 65535 f \n`;
  offsets.slice(1).forEach(n=>out+=`${String(n).padStart(10,'0')} 00000 n \n`);
  return Buffer.from(out+`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
}
test('T14b simple text and vector exports through offline UI and MuPDF sees glyphs', async ({page,context},testInfo)=>{
  await context.setOffline(true);
  const html=source('compress-pdf').replace(/\/\*@include\s+(_shared\/[A-Za-z0-9_.-]+\.js)\s*\*\//g,(_,name)=>fs.readFileSync(path.join(root,'src',name),'utf8'));
  const local=testInfo.outputPath('compress-pdf.html');fs.mkdirSync(path.dirname(local),{recursive:true});fs.writeFileSync(local,html);
  const original=testInfo.outputPath('T14b-simple.pdf');fs.writeFileSync(original,simplePdf());
  await page.goto(pathToFileURL(local).href);
  await page.locator('#pdfInput').setInputFiles(original);
  await page.locator('#pdfMode').selectOption('raster');
  await page.locator('#compressBtn').click();
  await expect(page.locator('#downloadBtn')).toBeEnabled();
  await expect(page.locator('#resultCard')).toBeVisible();
  const downloadPromise=page.waitForEvent('download');await page.locator('#downloadBtn').click();
  const download=await downloadPromise, output=testInfo.outputPath('T14b-raster.pdf');await download.saveAs(output);
  expect(download.suggestedFilename()).toContain('_raster_');
  const {execFileSync}=require('child_process');
  const result=execFileSync('python',['-c',`
import fitz,sys,json
source=fitz.open(sys.argv[1]); output=fitz.open(sys.argv[2])
assert len(output)==1 and output[0].get_images(), 'Not a raster PDF'
counts=[]
# Separate glyph cells: blue vector cannot satisfy any of these text checks.
for doc in [source,output]:
 p=doc[0].get_pixmap(matrix=fitz.Matrix(2,2),alpha=False)
 samples=p.samples
 cells=[]
 for i in [0,1,2,3,4,6,7,8]:
  x0=int((20+i*14.4)*2);x1=int((20+(i+1)*14.4)*2)
  dark=sum(1 for y in range(30,72) for x in range(x0,x1) if max(samples[(y*p.width+x)*3:(y*p.width+x)*3+3])<140)
  cells.append(dark)
 counts.append(cells)
 blue=sum(1 for y in range(145,175) for x in range(30,370) if samples[(y*p.width+x)*3+2]>160 and samples[(y*p.width+x)*3]<80)
 assert blue>8000, ('Missing blue vector',blue)
assert all(n>25 for n in counts[1]), counts
assert all(.5<b/a<1.6 for a,b in zip(*counts)), counts
print(json.dumps({'pages':len(output),'glyphDarkPixels':counts,'outputBytes':len(open(sys.argv[2],'rb').read())}))
`,original,output],{encoding:'utf8'});
  console.log('MuPDF:',result.trim());
});

test('T14b images and nested Forms accept supported content and refuse omissions', async ({page})=>{
  await page.addScriptTag({content:fs.readFileSync(path.join(root,'src/_shared/pdf-core.js'),'utf8')+'\n'+fs.readFileSync(path.join(root,'src/_shared/pdf-render.js'),'utf8')});
  const result=await page.evaluate(async()=>{
    const N=v=>new HCPdf.PdfName(v), S=(dict,bytes)=>new HCPdf.PdfStream(dict,new Uint8Array(bytes));
    const image=(extra={},data=[255,0,0])=>S({Subtype:N('Image'),Width:1,Height:1,ColorSpace:N('DeviceRGB'),BitsPerComponent:8,...extra},data);
    const doc={resolve:async x=>x,decodeStream:async x=>x.raw,readContents:async x=>x||''};
    const pageFor=(xo,extra={})=>({dict:{MediaBox:[0,0,100,100],Contents:'q 80 0 0 80 10 10 cm /X Do Q',Resources:{XObject:{X:xo}},...extra}});
    const run=async xo=>{try {await HCRender.assertRasterExportSupported(doc,[pageFor(xo)]);return 'accepted';}catch(e){return e.message;}};
    const canvas=document.createElement('canvas');canvas.width=canvas.height=1;canvas.getContext('2d').fillStyle='red';canvas.getContext('2d').fillRect(0,0,1,1);
    const jpeg=Array.from(new Uint8Array(await (await new Promise(r=>canvas.toBlob(r,'image/jpeg'))).arrayBuffer()));
    const good=[image(),image({ColorSpace:N('DeviceGray')},[120]),image({Filter:N('DCTDecode')},jpeg)];
    const pixels=[];
    for(const xo of good){const p=pageFor(xo);await HCRender.assertRasterExportSupported(doc,[p]);const c=document.createElement('canvas');const info=await HCRender.renderPage(doc,p,c,{rasterExport:true});pixels.push({supported:info.rasterSupported,rgb:Array.from(c.getContext('2d').getImageData(50,50,1,1).data).slice(0,3)});}
    const form=S({Subtype:N('Form'),BBox:[0,0,100,100]},Array.from(new TextEncoder().encode('0 0 1 rg 0 0 100 100 re f')));
    const nested=S({Subtype:N('Form'),BBox:[0,0,100,100],Resources:{XObject:{F:form}}},Array.from(new TextEncoder().encode('/F Do')));
    const acceptedForm=await run(nested);
    form.raw=new TextEncoder().encode('/Sh sh');const shading=await run(nested);
    form.raw=new TextEncoder().encode('BI ID x EI');const inline=await run(nested);
    form.raw=new TextEncoder().encode('');form.dict.Group={};const group=await run(nested);
    delete form.dict.Group;form.dict.Resources={XObject:{Self:form}};form.raw=new TextEncoder().encode('/Self Do');const cycle=await run(form);
    const bad=[image({SMask:{}}),image({ColorSpace:N('DeviceCMYK')}),image({Filter:N('JPXDecode')}),image({Width:20000,Height:20000}),image({},[1]),image({Decode:[1,0]}),image({Filter:N('DCTDecode')},[255,216,255,217]),image({Filter:[N('FlateDecode'),N('DCTDecode')]})];
    const failures=[];for(const xo of bad)failures.push(await run(xo));
    let secondPage;try{await HCRender.assertRasterExportSupported(doc,[pageFor(good[0]),pageFor(good[0],{Annots:[{}]})]);}catch(e){secondPage=e.message;}
    return {pixels,acceptedForm,shading,inline,group,cycle,failures,secondPage};
  });
  expect(result.pixels.every(p=>p.supported)).toBe(true);
  expect(result.pixels[0].rgb).toEqual([255,0,0]);expect(result.pixels[1].rgb).toEqual([120,120,120]);expect(result.pixels[2].rgb[0]).toBeGreaterThan(240);
  expect(result.acceptedForm).toBe('accepted');
  for(const [key,label] of [['shading','shading'],['inline','inline images'],['group','transparency groups'],['cycle','cycle'],['secondPage','Page 2: annotations']])expect(result[key]).toContain(label);
  ['masks','colour spaces','encoding','size limit','sample data','decode transforms','JPEG dimensions','encoding chain'].forEach((label,i)=>expect(result.failures[i]).toContain(label));
});
test('T14b missing font metrics and malformed operands remain refused', async ({page})=>{
  await page.addScriptTag({content:fs.readFileSync(path.join(root,'src/_shared/pdf-core.js'),'utf8')+'\n'+fs.readFileSync(path.join(root,'src/_shared/pdf-render.js'),'utf8')});
  const messages=await page.evaluate(async bytes=>{
    const doc=new HCPdf.PdfDocument(new Uint8Array(bytes));await doc.load();const pages=await doc.getPages();
    const resources=await doc.resolve(pages[0].dict.Resources),fonts=await doc.resolve(resources.Font),font=await doc.resolve(fonts.F1);
    delete font.Widths;
    try {await HCRender.assertRasterExportSupported(doc,pages);return ['accepted'];}catch(e){return [e.message];}
  },Array.from(simplePdf()));
  expect(messages[0]).toContain('explicit widths/metrics');
  const malformed=await page.evaluate(async()=>{
    const messages=[];
    for(const content of ['[(HELLO) mystery] TJ','[1 2 d','(unclosed','<FFgg> Tj','[1 2] 3 d','0 0 m h 1 2 3 4 v S','BT /F 100001 Tf (X) Tj ET']){
      const doc={resolve:async x=>x,readContents:async()=>content};
      try {await HCRender.assertRasterExportSupported(doc,[{dict:{MediaBox:[0,0,100,100],Resources:{Font:{F:{Subtype:new HCPdf.PdfName('Type1'),BaseFont:new HCPdf.PdfName('Courier')}}}}}]);messages.push('accepted');}catch(e){messages.push(e.message);}
    }return messages;
  });
  expect(malformed.every(m=>m.startsWith('Raster export stopped: Page 1:'))).toBe(true);
});
