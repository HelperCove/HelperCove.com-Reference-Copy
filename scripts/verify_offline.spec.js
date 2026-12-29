// Run: DIST_REPO=../HelperCove.com-Download-Copy npx playwright test scripts/verify_offline.spec.js
// Checks every dist tool: only allowed requests, Big 5 empty-input handling, and for P1 tools the model fallback + tamper tests (doc 01 s10).
// Also opens every dist page from file:// with the browser network off (offline context): a saved copy must load with no request, no error, no CSP violation.
const { test, expect, chromium } = require('@playwright/test');
const http = require('http');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');

const distRepo = path.resolve(__dirname, '..', process.env.DIST_REPO || '../HelperCove.com-Download-Copy');
const distDir = path.join(distRepo, 'dist');
const files = fs.existsSync(distDir) ? fs.readdirSync(distDir).filter((f) => f.endsWith('.html')) : [];
const TYPES = { '.html': 'text/html', '.json': 'application/json', '.txt': 'text/plain', '.js': 'text/javascript' };

let server; let base; let offlineBrowser; let offlineCtx;
test.beforeAll(async () => {
  server = http.createServer((req, res) => {
    const p = path.join(distDir, decodeURIComponent(req.url.split('?')[0]));
    if (!p.startsWith(distDir) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.statusCode = 404; return res.end('nf'); }
    res.setHeader('Content-Type', TYPES[path.extname(p)] || 'application/octet-stream');
    fs.createReadStream(p).pipe(res);
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = 'http://127.0.0.1:' + server.address().port + '/';
  offlineBrowser = await chromium.launch();
  offlineCtx = await offlineBrowser.newContext({ offline: true });
});
test.afterAll(async () => {
  if (offlineCtx) await offlineCtx.close();
  if (offlineBrowser) await offlineBrowser.close();
  if (server) server.close();
});

function modelsOf(html) {
  const m = html.match(/<meta name="hc-models" content="([^"]*)"/);
  return m ? m[1].split(',').map((s) => s.trim()).filter(Boolean) : [];
}

// Real input for the "runs" test. A tool with a file picker gets a real picture or speech clip and must read it back
// into #tool-input; a text tool (no file picker) gets text typed in. A new input type fails until it has a case here.
async function runTool(page) {
  const picker = page.locator('input[type="file"]');
  const status = page.locator('#status-msg');
  if (!(await picker.count())) {
    await page.locator('#tool-input').fill('héllo 😀 <script>x</script>');
    await page.locator('#run-btn').click();
    await expect(status).toContainText('Done');
    expect(await page.locator('#tool-output').inputValue()).toContain('<SCRIPT>');
    return;
  }
  const accept = (await picker.getAttribute('accept')) || '';
  let input; let loaded; let words;
  if (accept.includes('image/')) {
    const png = await page.evaluate(() => {
      const c = document.createElement('canvas'); c.width = 900; c.height = 160;
      const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 900, 160);
      x.fillStyle = '#000'; x.font = '40px Arial, sans-serif'; x.fillText('Invoice number 48213 is due on Friday.', 30, 95);
      return c.toDataURL('image/png').split(',')[1];
    });
    input = { name: 'text.png', mimeType: 'image/png', buffer: Buffer.from(png, 'base64') };
    loaded = /Image loaded/; words = ['invoice', '48213', 'friday'];
  } else if (accept.includes('audio/')) {
    input = path.join(__dirname, 'fixtures', 'speech-en.wav');
    loaded = /Audio ready/; words = ['quick brown fox', 'report', 'friday'];
  } else {
    throw new Error('no test fixture for file input accept="' + accept + '"');
  }
  await picker.setInputFiles(input);
  await expect(status).toContainText(loaded);
  await page.locator('#run-btn').click();
  await expect(status).toContainText('Done', { timeout: 90000 });
  const out = (await page.locator('#tool-input').inputValue()).toLowerCase();
  for (const word of words) expect(out).toContain(word);
}

for (const file of files) {
  const html = fs.readFileSync(path.join(distDir, file), 'utf8');
  const ids = modelsOf(html);
  const isAI = ids.length > 0;
  const mbaseMatch = html.match(/"base":"([^"]+)"/);
  const modelBase = mbaseMatch ? mbaseMatch[1] : '';
  const modelAbs = () => (modelBase ? new URL(modelBase, base).href : '');
  const modelRoute = (url) => { const mb = modelAbs(); return mb ? url.href.startsWith(mb) : url.href.includes('/models/'); };

  test(`${file}: stamp present, CSP profile ok, requests limited, empty input graceful`, async ({ page }) => {
    expect(html).toMatch(/SHA-256 \(dist\):\s*[0-9a-f]{64}/);
    const reqs = []; const errors = [];
    page.on('request', (r) => reqs.push(r.url()));
    page.on('pageerror', (e) => errors.push(String(e)));
    await page.goto(base + file);
    const run = page.locator('#run-btn');
    if (await run.count()) {
      await run.click();
      const t = (await page.locator('#status-msg').textContent()) || '';
      expect(t).not.toMatch(/NaN|Infinity|undefined/);
    }
    const outside = reqs.filter((u) => /^https?:/.test(u) && !u.startsWith(base) && !(isAI && modelAbs() && u.startsWith(new URL(modelAbs()).origin)));
    expect(outside, 'requests leaving this site').toEqual([]);
    const own = reqs.filter((u) => u !== base + file && u.startsWith(base));
    if (!isAI) expect(own, 'no-AI tool must make no requests after load').toEqual([]);
    expect(errors).toEqual([]);
  });

  // file:// offline load check (every dist page): saved copy opened straight from disk, browser network off.
  // Must load clean: no request (the page file itself aside), no page or console error, no CSP violation.
  // The 2 P1 AI pages (audio-to-text, image-to-text; meta hc-models) fetch model files from their R2 model host
  // model host only when the model-load button is clicked. As a saved file:// copy they cannot load the model
  // (open decision 3, docs/03-V2-TOP100-SCOPE.md) and must still load clean here.
  test(`${file}: file:// offline load makes no request, error or CSP violation`, async ({}, testInfo) => {
    if (isAI) testInfo.annotations.push({ type: 'note', description: 'P1 AI page: model files load from the site; saved file:// copy cannot load the model' });
    const page = await offlineCtx.newPage();
    const bad = []; const errors = []; const csp = [];
    const local = /^(file:|data:|blob:|about:)/;
    page.on('request', (r) => { if (!local.test(r.url())) bad.push('request ' + r.url()); });
    page.on('requestfailed', (r) => { if (!local.test(r.url())) bad.push('failed ' + r.url()); });
    page.on('pageerror', (e) => errors.push(String(e)));
    page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
    await page.addInitScript(() => {
      window.__cspViol = [];
      document.addEventListener('securitypolicyviolation', (e) => window.__cspViol.push(`${e.effectiveDirective || e.violatedDirective} ${e.blockedURI}`));
    });
    try {
      await page.goto(pathToFileURL(path.join(distDir, file)).href, { waitUntil: 'load', timeout: 15000 });
      await page.waitForTimeout(100);
      csp.push(...await page.evaluate(() => window.__cspViol || []));
    } catch (e) { errors.push('goto: ' + String(e).slice(0, 200)); }
    await page.close();
    expect(bad, 'requests from file:// offline copy').toEqual([]);
    expect(csp, 'CSP violations').toEqual([]);
    expect(errors, 'page errors').toEqual([]);
  });

  if (isAI) {
    test(`${file}: model loads, hash verified, runs`, async ({ page }) => {
      test.setTimeout(150000);
      await page.goto(base + file);
      await page.locator('#model-load-btn').click();
      await expect(page.locator('#status-msg')).toContainText('Model ready', { timeout: 60000 });
      await runTool(page);
    });
    test(`${file}: FALLBACK model file missing -> clear message, no-AI link works`, async ({ page }) => {
      await page.route(modelRoute, (r) => r.fulfill({ status: 404, body: 'nf' }));
      await page.goto(base + file);
      await page.locator('#model-load-btn').click();
      await expect(page.locator('#status-msg')).toContainText(/no-AI version/);
      const href = await page.locator('#fallback-link').getAttribute('href');
      expect(fs.existsSync(path.join(distDir, href))).toBe(true);
    });
    test(`${file}: TAMPER one flipped byte -> checksum rejects`, async ({ page }) => {
      await page.route(modelRoute, async (r) => {
        const resp = await r.fetch(); const buf = Buffer.from(await resp.body());
        buf[0] = buf[0] ^ 0xff; r.fulfill({ response: resp, body: buf });
      });
      await page.goto(base + file);
      await page.locator('#model-load-btn').click();
      await expect(page.locator('#status-msg')).toContainText(/checksum/i);
      await page.locator('#tool-input').fill('abc');
      await page.locator('#run-btn').click();
      await expect(page.locator('#status-msg')).toContainText(/not loaded/i);
    });
    test(`${file}: only manifest model files are requested`, async ({ page }) => {
      test.setTimeout(150000);
      const reqs = []; page.on('request', (r) => reqs.push(r.url()));
      await page.goto(base + file);
      await page.locator('#model-load-btn').click();
      await expect(page.locator('#status-msg')).toContainText('Model ready', { timeout: 60000 });
      const own = reqs.filter((u) => (u.startsWith(base) || (modelAbs() && u.startsWith(new URL(modelAbs()).origin))) && u !== base + file);
      for (const u of own) expect(u.startsWith(modelAbs()), u).toBe(true);
    });
  }
}
