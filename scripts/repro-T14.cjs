const fs=require('fs'); const {chromium}=require('@playwright/test');
(async()=>{const browser=await chromium.launch();try { const page=await browser.newPage();
await page.addScriptTag({content:fs.readFileSync('src/_shared/pdf-core.js','utf8')+'\n'+fs.readFileSync('src/_shared/pdf-render.js','utf8')});
const bytes=Array.from(fs.readFileSync('reports/review/fixtures/T14-form-shading.pdf'));
console.log(JSON.stringify(await page.evaluate(async bytes=>{const doc=new HCPdf.PdfDocument(new Uint8Array(bytes));await doc.load();const pages=await doc.getPages();const canvas=document.createElement('canvas');const info=await HCRender.renderPage(doc,pages[0],canvas);return {ok:info.ok,notices:info.notices,centerPixel:Array.from(canvas.getContext('2d').getImageData(50,50,1,1).data)};},bytes)));
}finally{await browser.close();}})();
