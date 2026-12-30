const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
// --baseline reads HEAD without changing the checkout, so the pre-fix failures stay reproducible.
const baseline=process.argv.includes('--baseline');
const read = p => baseline ? require('node:child_process').execFileSync('git',['show','HEAD:'+p],{encoding:'utf8',maxBuffer:16*1024*1024}) : fs.readFileSync(p, 'utf8');
const context = extra => vm.createContext({console, TextEncoder, TextDecoder, Uint8Array, ArrayBuffer, DataView, Map, Set, Blob, DecompressionStream, CompressionStream, setTimeout, clearTimeout, performance, ...extra});
function engine(slug, ctx) {
  const s = read('src/' + slug + '.html');
  vm.runInContext(s.slice(s.indexOf('/* ===== ZONE 3 START'), s.indexOf('/* ===== ZONE 3 END')), ctx);
}
function fn(slug, name, ctx) {
  const s = read('src/' + slug + '.html');
  const start = s.indexOf('function ' + name + '(');
  const indent = s.slice(s.lastIndexOf('\n',start)+1,start).replace('async ','');
  const end = s.indexOf('\n'+indent+'}', start) + indent.length + 2;
  vm.runInContext(s.slice(start - (s.slice(start - 6, start) === 'async ' ? 6 : 0), end), ctx);
}
// One real PDF page: searchable header plus a raster body (raw RGB image).
function mixedPdf(scan) {
  scan=scan || {width:1,height:1,data:[82,71,66]};
  const content = 'BT /F1 12 Tf 20 180 Td (Searchable header) Tj ET\nq 160 0 0 40 20 100 cm /Scan Do Q';
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 200 200] /Resources << /Font << /F1 4 0 R >> /XObject << /Scan 6 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    `<< /Length ${content.length} >>\nstream\n${content}\nendstream`,
    `<< /Type /XObject /Subtype /Image /Width ${scan.width} /Height ${scan.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Length ${scan.data.length} >>\nstream\n${Buffer.from(scan.data).toString('latin1')}\nendstream`
  ];
  let pdf = '%PDF-1.4\n', offsets = [0];
  objects.forEach((o,i) => { offsets.push(pdf.length); pdf += `${i+1} 0 obj\n${o}\nendobj\n`; });
  const xref = pdf.length;
  pdf += `xref\n0 ${objects.length+1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach(o => pdf += `${String(o).padStart(10,'0')} 00000 n \n`);
  return new Uint8Array(Buffer.from(pdf + `trailer\n<< /Size 7 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`,'latin1'));
}
const tests = [];
const check = (name, work) => tests.push([name, work]);
check('T15 mixed PDF warns instead of silently returning only header', async () => {
  const results = [], canvas = {width:200,height:200};
  const ctx = context({state:{ocrSeq:1}, E:{pdfRange:{value:''},pdfMode:{value:'auto'}},
    setStatus(){}, addResult:r=>results.push(r), document:{createElement:()=>canvas},
    HCImg:{freeCanvas(){}}, drawPreviewSource(){}, prepareOcrSource:async()=>({ok:true,bytes:new Uint8Array()}),
    recognizePrepared:async()=>({text:'OCR raster body',confidence:90})});
  vm.runInContext(read('src/_shared/pdf-core.js'),ctx);
  engine('image-to-text',ctx);
  fn('image-to-text','processPdfItem',ctx);
  ctx.item = {name:'mixed.pdf',file:{arrayBuffer:async()=>mixedPdf().buffer}};
  ctx.job = {token:1,pagesUsed:0,errors:[]};
  await vm.runInContext('processPdfItem(item,job)',ctx);
  assert.match(results[0].text,/Searchable header/);
  console.log('  mixed result:', JSON.stringify(results[0]));
  assert.match(results[0].warning || '',/image|partial/i);
  ctx.E.pdfMode.value = 'all'; results.length = 0;
  ctx.HCRender = {renderPage:async()=>({notices:['inline-image'],approximated:true})};
  await vm.runInContext('processPdfItem(item,{token:1,pagesUsed:0,errors:[]})',ctx);
  assert.equal(results[0].text,'OCR raster body');
  assert.match(results[0].warning,/inline-image/);
});
function zipContext(compressor = globalThis.CompressionStream) {
  const ctx = context({CompressionStream:compressor, DecompressionStream:globalThis.DecompressionStream});
  vm.runInContext(read('src/_shared/zip.js')+'\nglobalThis.zipAPI = HCZip;',ctx);
  return ctx.zipAPI;
}
check('T16 writer rejects duplicate and normalized duplicate names', async () => {
  const z = zipContext();
  for (const names of [['a','a'],['dir/a','dir\\a']]) {
    await assert.rejects(z.zip(names.map(name=>({name,data:'x'})),{method:'store'}),/duplicate/i);
  }
});
check('T16 filename UTF-8 limits and malformed surrogate', async () => {
  const z = zipContext();
  for (const name of ['a'.repeat(65536),'é'.repeat(32768),'bad\ud800']) {
    await assert.rejects(z.zip([{name,data:'x'}],{method:'store'}),/name|UTF/i);
  }
  const name = 'a'.repeat(65535);
  assert.equal((await z.unzip(await z.zip([{name,data:'x'}],{method:'store'}))).size,1);
});
check('T16 reader and writer reject unsafe paths', async () => {
  const z=zipContext();
  for (const name of ['../a','x/../a','/a','C:/a','\\\\host\\a','x/./a','a\0b']) {
    await assert.rejects(z.zip([{name,data:'x'}],{method:'store'}),/name|path/i);
  }
});
check('T16 STORE and default work without CompressionStream', async () => {
  const z=zipContext(null);
  for (const opts of [{method:'store'},{}]) {
    const bytes=await z.zip([{name:'word/document.xml',data:'<document/>'}],opts);
    assert.equal(new TextDecoder().decode((await z.unzip(bytes)).get('word/document.xml')),'<document/>');
  }
});
check('T16 DEFLATE supported and unsupported-format fallback; independent Python ZIP reader',async()=>{
  const z=zipContext(), bytes=await z.zip([{name:'café.txt',data:'hello '.repeat(1000)}]);
  assert.equal(new DataView(bytes.buffer,bytes.byteOffset).getUint16(8,true),8);
  assert.equal((await z.unzip(bytes)).get('café.txt').length,6000);
  const result=require('node:child_process').spawnSync('python',['-I','-c','import sys,io,zipfile; z=zipfile.ZipFile(io.BytesIO(sys.stdin.buffer.read())); assert z.read("caf\\u00e9.txt")==b"hello "*1000; print("Python zipfile: UTF-8/DEFLATE content verified")'],{input:Buffer.from(bytes),encoding:'utf8'});
  assert.equal(result.status,0,result.stderr);console.log('  '+result.stdout.trim());
  const fallback=zipContext(class {constructor(){throw new TypeError('unsupported format');}});
  assert.equal((await fallback.unzip(await fallback.zip([{name:'x',data:'abc'}]))).size,1);
});
// Central and local names deliberately patched to build invalid external archives.
function patchZip(bytes, name, replacement, centralOnly=false) {
  const out=bytes.slice(), a=new TextEncoder().encode(name), b=new TextEncoder().encode(replacement);
  assert.equal(a.length,b.length);
  let seen=0;
  for(let i=0;i<=out.length-a.length;i++) if(a.every((v,k)=>out[i+k]===v)) {
    seen++; if(!centralOnly || seen===2) out.set(b,i);
  }
  return out;
}
check('T16 external duplicate/path/local-name/invalid UTF-8 archives rejected', async () => {
  const z=zipContext();
  const bytes=await z.zip([{name:'one',data:'1'},{name:'two',data:'2'}],{method:'store'});
  await assert.rejects(z.unzip(patchZip(bytes,'two','one')),/duplicate/i);
  await assert.rejects(z.unzip(patchZip(bytes,'two','../')),/path|name/i);
  await assert.rejects(z.unzip(patchZip(bytes,'two','xxx',true)),/header|name|match/i);
  const invalid=bytes.slice();
  for(let i=0;i<invalid.length-2;i++) if(invalid[i]===116&&invalid[i+1]===119&&invalid[i+2]===111) invalid[i]=255;
  await assert.rejects(z.unzip(invalid),/UTF|name/i);
});
function heicDimensions(w,h) {
  function box(type,data) { const b=new Uint8Array(8+data.length); new DataView(b.buffer).setUint32(0,b.length); b.set(new TextEncoder().encode(type),4); b.set(data,8); return b; }
  const data=new Uint8Array(12), v=new DataView(data.buffer); v.setUint32(4,w);v.setUint32(8,h);
  const tree=box('iprp',box('ipco',box('ispe',data)));
  const meta=new Uint8Array(4+tree.length);meta.set(tree,4);
  return box('meta',meta).buffer;
}
check('T18 restricted HEIC limits run before decoder construction', async () => {
  let constructed=0;
  const ctx=context({window:{libheif:{HeifDecoder:class { constructor(){ constructed++; } decode(){return [];} }}},ImageData:class{}});
  engine('heic-to-jpg',ctx);
  console.log('  HEIC caps:',vm.runInContext('[MAX_FILE_BYTES,MAX_PIXELS,MAX_FILES]',ctx));
  ctx.input=heicDimensions(4000,3000); await vm.runInContext('decodeHeic(input)',ctx);
  console.log('  decoder constructions for 12MP:',constructed);
  assert.ok(vm.runInContext('MAX_FILE_BYTES <= 5*1024*1024 && MAX_PIXELS <= 6000000 && MAX_FILES <= 4',ctx));
  const decode=b=>{ctx.input=b;return vm.runInContext('decodeHeic(input)',ctx);};
  assert.equal((await decode(heicDimensions(4000,3000))).ok,false);
  assert.equal(constructed,0);
  assert.equal((await decode(new ArrayBuffer(5*1024*1024+1))).ok,false);
  assert.equal(constructed,0);
  // Decoy ispe bytes in opaque data are not trusted as metadata.
  const decoy=new Uint8Array(heicDimensions(100,100));new DataView(decoy.buffer).setUint32(4,0x6d646174);
  await decode(decoy.buffer);assert.equal(constructed,0);
  await decode(heicDimensions(100,100));assert.equal(constructed,1);
});
check('T19 mortgage decimal comma and strict grouping', () => {
  const ctx=context();engine('mortgage-calculator',ctx);
  console.log('  mortgage 1,5:',vm.runInContext('parseAmount("1,5")',ctx));
  assert.equal(vm.runInContext('parseAmount("1,5")',ctx),1.5);
  assert.equal(vm.runInContext('parseAmount("1,234.50")',ctx),1234.5);
  for(const s of ['1,234,56','1,2.3','1,,5','1e3','0x10']) assert.ok(Number.isNaN(vm.runInContext(`parseAmount(${JSON.stringify(s)})`,ctx)));
});
check('T19 audio rejects excessive/unknown metadata before reading bytes or decoding', async () => {
  for(const duration of [3601,Infinity,NaN,0]) {
    let reads=0,decodes=0;
    const media={duration,load(){queueMicrotask(()=>this.onloadedmetadata && this.onloadedmetadata());},removeAttribute(){},pause(){}};
    const ctx=context({state:{fileSeq:0},E:{runProgress:{},speedNote:{},segmentStatus:{}},
      document:{createElement:()=>media},URL:{createObjectURL:()=> 'blob:test',revokeObjectURL(){}},
      setProgress(){},setStatus(){},decodeAudio:async()=>{decodes++;return {ok:false};}});
    engine('audio-to-text',ctx); fn('audio-to-text','handleAudioFile',ctx);
    ctx.file={name:'long.wav',type:'audio/wav',size:44,arrayBuffer:async()=>{reads++;return new ArrayBuffer(44);}};
    await vm.runInContext('handleAudioFile(file)',ctx);
    console.log('  audio metadata',duration,'reads',reads,'full decodes',decodes);
    assert.equal(reads,0);assert.equal(decodes,0);
  }
});
check('T19 adjusted deadline stays upcoming through Monday',()=>{
  const ctx=context();engine('1099-quarterly-tax-calculator',ctx);
  const result=vm.runInContext('buildQuarterSchedule(2025,"2025-06-16T12:00:00Z")',ctx);
  console.log('  quarter schedule:',JSON.stringify(result));
  assert.equal(result.nextQuarterId,'Q2');assert.equal(result.remainingQuarters,3);
  assert.equal(result.rows[1].dueISO,'2025-06-16');
  assert.equal(result.rows[1].adjustedLabel,result.rows[1].dueLabel);
  assert.equal(vm.runInContext('buildQuarterSchedule(2025,"2025-06-17").nextQuarterId',ctx),'Q3');
});
const taxInput={filingStatus:'single',gross1099:'90000',businessExpenses:'12000',w2Wages:'0',w2Withholding:'0',priorYearTax:'11000',priorYearUnknown:false,priorYearHighAgi:false,qbiEligible:true};
check('T19 QBI reduces federal income tax without reducing SE tax',()=>{
  const ctx=context({input:taxInput});engine('1099-quarterly-tax-calculator',ctx);
  const r=vm.runInContext('compute(input)',ctx);
  console.log('  1099:',JSON.stringify({qbi:r.qbiDeduction,taxable:r.taxableIncome,federal:r.federalIncomeTax,se:r.seTax}));
  assert.ok(r.qbiDeduction>0);
  assert.ok(Math.abs(r.qbiDeduction - .2*Math.min(r.netProfit-r.seDeduction,r.adjustedGrossIncome-r.standardDeduction))<1e-8);
  ctx.input={...taxInput,qbiEligible:false};const no=vm.runInContext('compute(input)',ctx);
  assert.equal(no.qbiDeduction,0);assert.equal(no.seTax,r.seTax);assert.ok(no.federalIncomeTax>r.federalIncomeTax);
  ctx.input={...taxInput,gross1099:'1000000'};assert.equal(vm.runInContext('compute(input).qbiLimited',ctx),true);
  ctx.input={...taxInput,gross1099:'1100',businessExpenses:'0'};assert.equal(vm.runInContext('compute(input).qbiDeduction',ctx),400);
  ctx.input={...taxInput,gross1099:'0',businessExpenses:'0'};assert.equal(vm.runInContext('compute(input).qbiDeduction',ctx),0);
});
check('T19 budget explicitly specifies locale for formatting and sorting',()=>{
  const s=read('src/budget-planner.html');
  console.log('  implicit toLocaleString:',(s.match(/\.toLocaleString\(\)/g)||[]).length,'implicit localeCompare:',(s.match(/\.localeCompare\(b2\)/g)||[]).length);
  assert.equal(/\.toLocaleString\(\)|\.localeCompare\(b2\)/.test(s),false);
});
check('T15 real raster-text mixed PDF and rendered page',async()=>{
  const {chromium}=require('@playwright/test');const browser=await chromium.launch({headless:true});
  try {
    const page=await browser.newPage();await page.setContent('<canvas id="pdf"></canvas>');
    for(const p of ['pdf-core.js','pdf-render.js']) await page.addScriptTag({content:read('src/_shared/'+p)});
    const html=read('src/image-to-text.html');
    await page.addScriptTag({content:html.slice(html.indexOf('/* ===== ZONE 3 START'),html.indexOf('/* ===== ZONE 3 END'))});
    const scan=await page.evaluate(()=>{
      const c=document.createElement('canvas');c.width=320;c.height=80;const x=c.getContext('2d');x.fillStyle='white';x.fillRect(0,0,320,80);x.fillStyle='black';x.font='bold 32px sans-serif';x.fillText('SCANNED BODY',10,50);
      const rgba=x.getImageData(0,0,320,80).data,data=[];for(let i=0;i<rgba.length;i+=4)data.push(rgba[i],rgba[i+1],rgba[i+2]);return {width:320,height:80,data};
    });
    const result=await page.evaluate(async bytes=>{
      const d=new HCPdf.PdfDocument(new Uint8Array(bytes));await d.load();const p=(await d.getPages())[0];
      const ext=await d.extractPage(p,1),warning=await pdfImageWarning(d,p);
      const rendered=await HCRender.renderPage(d,p,document.querySelector('canvas'),{scale:2});
      return {text:pdfItemsToText(ext.items),warning,rendered};
    },Array.from(mixedPdf(scan)));
    assert.match(result.text,/Searchable header/);assert.doesNotMatch(result.text,/SCANNED BODY/);
    assert.match(result.warning,/Partial page/);assert.equal(result.rendered.approximated,true);
    console.log('  raster-text mixed PDF: header extracted, scanned body excluded, partial warning displayed');
    if(!baseline) await page.locator('canvas').screenshot({path:require('node:path').join(require('node:os').tmpdir(),'helpercove-t15-mixed.png')});
  } finally {await browser.close();}
});
check('T19 real WAV metadata preflight and short-file decode',async()=>{
  const {chromium}=require('@playwright/test');const browser=await chromium.launch({headless:true});
  try {
    const page=await browser.newPage();await page.setContent(read('src/audio-to-text.html'));
    await page.evaluate(()=>{
      window.readCalls=0; window.decodeCalls=0;
      const read=File.prototype.arrayBuffer; File.prototype.arrayBuffer=function(){window.readCalls++;return read.call(this);};
      const decode=OfflineAudioContext.prototype.decodeAudioData; OfflineAudioContext.prototype.decodeAudioData=function(...args){window.decodeCalls++;return decode.apply(this,args);};
    });
    function wav(seconds) {
      const data=Buffer.alloc(seconds*8000,128), header=Buffer.alloc(44);
      header.write('RIFF');header.writeUInt32LE(data.length+36,4);header.write('WAVEfmt ',8);header.writeUInt32LE(16,16);
      header.writeUInt16LE(1,20);header.writeUInt16LE(1,22);header.writeUInt32LE(8000,24);header.writeUInt32LE(8000,28);
      header.writeUInt16LE(1,32);header.writeUInt16LE(8,34);header.write('data',36);header.writeUInt32LE(data.length,40);
      return Buffer.concat([header,data]);
    }
    await page.locator('#fileInput').setInputFiles({name:'long.wav',mimeType:'audio/wav',buffer:wav(3601)});
    await page.waitForFunction(()=>document.querySelector('#status-msg').textContent.includes('longer than 60'));
    assert.deepEqual(await page.evaluate(()=>[window.readCalls,window.decodeCalls]),[0,0]);
    await page.locator('#fileInput').setInputFiles({name:'short.wav',mimeType:'audio/wav',buffer:wav(1)});
    await page.waitForFunction(()=>document.querySelector('#fileMeta').textContent.includes('short.wav'));
    assert.deepEqual(await page.evaluate(()=>[window.readCalls,window.decodeCalls]),[1,1]);
    console.log('  real WAV: 3601 sec rejected at metadata (0 reads/decodes); 1 sec decoded successfully');
  } finally {await browser.close();}
});
check('T19 EXIF orientations 1-8 in shared image tools (bitmap and img fallback)',async()=>{
  const {chromium}=require('@playwright/test');
  const browser=await chromium.launch({headless:true});
  try {
    const page=await browser.newPage();
    await page.setContent('<html><body></body></html>');
    await page.addScriptTag({content:read('src/_shared/image-io.js')});
    const rows=await page.evaluate(async()=>{
      const canvas=document.createElement('canvas');canvas.width=80;canvas.height=40;
      const ctx=canvas.getContext('2d');
      ['#ff0000','#00ff00','#0000ff','#ffff00'].forEach((c,i)=>{ctx.fillStyle=c;ctx.fillRect(i%2*40,Math.floor(i/2)*20,40,20);});
      const blob=await new Promise(r=>canvas.toBlob(r,'image/jpeg',1)), jpeg=new Uint8Array(await blob.arrayBuffer());
      const expected=[[0,1,2,3],[1,0,3,2],[3,2,1,0],[2,3,0,1],[0,2,1,3],[2,0,3,1],[3,1,2,0],[1,3,0,2]];
      const palette=[[255,0,0],[0,255,0],[0,0,255],[255,255,0]], rows=[];
      const bitmap=window.createImageBitmap;
      for(const fallback of [false,true]) {
        window.createImageBitmap=fallback?undefined:bitmap;
        for(let orientation=1;orientation<=8;orientation++) {
          const exif=new Uint8Array([255,225,0,34,69,120,105,102,0,0,73,73,42,0,8,0,0,0,1,0,18,1,3,0,1,0,0,0,orientation,0,0,0,0,0,0,0]);
          const file=new File([jpeg.slice(0,2),exif,jpeg.slice(2)],'photo.jpg',{type:'image/jpeg'});
          const h=await HCImg.load(file);
          const out=document.createElement('canvas');out.width=h.width;out.height=h.height;
          const o=out.getContext('2d');o.drawImage(h.image,0,0);
          const colors=[[.25,.25],[.75,.25],[.25,.75],[.75,.75]].map(([x,y])=>{
            const p=o.getImageData(Math.floor(x*h.width),Math.floor(y*h.height),1,1).data;
            let winner=0,distance=Infinity;palette.forEach((c,i)=>{const d=c.reduce((s,v,k)=>s+(v-p[k])**2,0);if(d<distance){distance=d;winner=i;}});return winner;
          });
          rows.push({fallback,orientation,width:h.width,height:h.height,colors,expected:expected[orientation-1]});h.close();
        }
      }
      window.createImageBitmap=bitmap;return rows;
    });
    for(const r of rows) {
      assert.equal(r.width,r.orientation>=5?40:80);assert.equal(r.height,r.orientation>=5?80:40);
      assert.deepEqual(r.colors,r.expected);
    }
    console.log('  EXIF:',rows.length,'dimension + quadrant checks; orientations 1-8, both decoder paths');
  } finally {await browser.close();}
});
check('T16 image ZIP consumers export without CompressionStream',async()=>{
  const {chromium}=require('@playwright/test');const browser=await chromium.launch({headless:true});
  try {
    for(const slug of ['compress-image','image-format-converter']) {
      const page=await browser.newPage();
      const html=read('src/'+slug+'.html').replace(/\/\*@include ([^*]+)\*\//g,(_,p)=>read('src/'+p.trim()));
      await page.setContent(html);
      const png=await page.evaluate(async()=>{const c=document.createElement('canvas');c.width=40;c.height=20;c.getContext('2d').fillRect(0,0,40,20);return Array.from(new Uint8Array(await (await new Promise(r=>c.toBlob(r,'image/png'))).arrayBuffer()));});
      await page.locator('#fileInput').setInputFiles({name:'photo.png',mimeType:'image/png',buffer:Buffer.from(png)});
      const button=slug==='compress-image'?'#downloadZipBtn':'#zipBtn';
      if(slug==='image-format-converter') {await page.waitForFunction(()=>!document.querySelector('#convertBtn').disabled);await page.locator('#convertBtn').click();}
      await page.waitForFunction(sel=>!document.querySelector(sel).disabled,button);
      await page.evaluate(()=>{window.CompressionStream=undefined;});
      const download=page.waitForEvent('download');await page.locator(button).click();
      const dl=await download,stream=await dl.createReadStream(),chunks=[];for await(const c of stream)chunks.push(c);
      const files=await zipContext().unzip(new Uint8Array(Buffer.concat(chunks)));
      assert.equal(files.size,1);assert.ok([...files.values()][0].length>0);
      console.log('  '+slug+': ZIP exported without compressor:',[...files.keys()].join(', '));
      await page.close();
    }
  } finally {await browser.close();}
});
check('T16 Office consumer: real DOCX to PDF and duplicate entry rejection',async()=>{
  const {chromium}=require('@playwright/test');
  const browser=await chromium.launch({headless:true});
  try {
    const page=await browser.newPage();
    let html=read('src/word-to-pdf.html').replace(/\/\*@include ([^*]+)\*\//g,(_,p)=>read('src/'+p.trim()));
    await page.setContent(html);
    const z=zipContext();
    const entries=[
      {name:'[Content_Types].xml',data:'<?xml version="1.0"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'},
      {name:'_rels/.rels',data:'<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>'},
      {name:'word/document.xml',data:'<?xml version="1.0"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p><w:r><w:t>Office ZIP regression text</w:t></w:r></w:p></w:body></w:document>'}
    ];
    const bytes=await z.zip(entries,{method:'store'});
    await page.locator('#fileInput').setInputFiles({name:'test.docx',mimeType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',buffer:Buffer.from(bytes)});
    await page.waitForFunction(()=>!document.querySelector('#downloadBtn').disabled);
    const download=page.waitForEvent('download');await page.locator('#downloadBtn').click();
    const dl=await download, stream=await dl.createReadStream(), chunks=[];
    for await(const c of stream) chunks.push(c);
    const output=Buffer.concat(chunks);assert.equal(output.subarray(0,5).toString(),'%PDF-');
    const ctx=context();vm.runInContext(read('src/_shared/pdf-core.js'),ctx);ctx.pdf=new Uint8Array(output);
    const text=await vm.runInContext('(async()=>{const d=new HCPdf.PdfDocument(pdf);await d.load();const p=await d.getPages();return (await d.extractPage(p[0],1)).items.map(x=>x.str).join(" ");})()',ctx);
    assert.match(text,/Office ZIP regression text/);
    console.log('  word-to-pdf DOCX -> PDF:',output.length,'bytes, extracted:',text);
    entries.push({name:'word/xxxxxxxx.xml',data:'duplicate'});
    const bad=patchZip(await z.zip(entries,{method:'store'}),'word/xxxxxxxx.xml','word/document.xml');
    await page.locator('#fileInput').setInputFiles({name:'duplicate.docx',mimeType:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',buffer:Buffer.from(bad)});
    await page.waitForFunction(()=>!document.querySelector('#errorBox').hidden && /damaged|corrupt/i.test(document.querySelector('#errorBox').textContent));
    console.log('  duplicate DOCX rejected:',await page.locator('#errorBox').textContent());
  } finally {await browser.close();}
});
async function main() {
  let failed=0,executed=0;
  for (const [name,work] of tests) {
    if (baseline && /Office consumer|image ZIP consumers|real WAV metadata|real raster-text/.test(name)) continue;
    executed++;
    try { await work(); console.log('OK',name); }
    catch(e) { failed++; console.log('FAIL',name,'\n ',e.message); }
  }
  console.log(`${executed-failed}/${executed} checks succeeded`);
  process.exitCode = failed ? 1 : 0;
}
main();
