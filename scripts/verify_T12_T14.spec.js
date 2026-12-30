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
  expect(result).toContain('Page 1: images or Form XObjects');
  expect(result).toContain('No raster PDF was created');
});
test('T14 rejects every approximate export and names known feature limits', async ({page})=>{
  await page.addScriptTag({content:fs.readFileSync(path.join(root,'src/_shared/pdf-core.js'),'utf8')+'\n'+fs.readFileSync(path.join(root,'src/_shared/pdf-render.js'),'utf8')});
  const messages=await page.evaluate(async()=>{
    const cases=[{Resources:{XObject:{}}},{Resources:{Shading:{}}},{Resources:{Pattern:{}}},{Resources:{ExtGState:{}}},{Group:{}},{Annots:[{}]},{Resources:{Font:{}}},{content:'BI /W 1 /H 1 ID x EI'},{}];
    const messages=[];
    for (const dict of cases) {
      const doc={resolve:async x=>x,readContents:async()=>dict.content||''};
      try { await HCRender.assertRasterExportSupported(doc,[{dict}]); messages.push('accepted'); } catch(e) { messages.push(e.message); }
    }
    return messages;
  });
  ['images or Form XObjects','shading','patterns','transparency','transparency groups','annotations','fonts','inline images','unavailable for all PDFs'].forEach((label,i)=>expect(messages[i]).toContain(label));
});
test('T14 full compressor UI stops with warning and no downloadable raster PDF', async ({page},testInfo)=>{
  const html=source('compress-pdf').replace(/\/\*@include\s+(_shared\/[A-Za-z0-9_.-]+\.js)\s*\*\//g,(_,name)=>fs.readFileSync(path.join(root,'src',name),'utf8'));
  const local=testInfo.outputPath('compress-pdf.html'); fs.mkdirSync(path.dirname(local),{recursive:true}); fs.writeFileSync(local,html);
  await page.goto(pathToFileURL(local).href);
  await page.locator('#pdfInput').setInputFiles(path.join(root,'reports/review/fixtures/T14-form-shading.pdf'));
  await page.locator('#pdfMode').selectOption('raster');
  await expect(page.locator('#rasterWarn')).toContainText('currently unavailable');
  await page.locator('#compressBtn').click();
  await expect(page.locator('.error-box')).toContainText('Form XObjects');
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
