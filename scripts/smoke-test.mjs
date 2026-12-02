/**
 * Smoke test: builds the app, serves dist/, opens every route in headless
 * Chromium and fails if any route renders a blank #root or logs a page error.
 * Run: node scripts/smoke-test.mjs
 */
import { spawn } from 'child_process';
import { chromium } from 'playwright';
import http from 'http';
import { readFile } from 'fs/promises';
import { statSync } from 'fs';
import { extname, join } from 'path';

const PORT = 4173;
const DIST = 'dist';
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain', '.json': 'application/json' };

const server = http.createServer(async (req, res) => {
  let path = join(DIST, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  try {
    if (statSync(path).isDirectory()) path = join(path, 'index.html');
    const data = await readFile(path);
    res.writeHead(200, { 'Content-Type': MIME[extname(path)] ?? 'application/octet-stream' });
    res.end(data);
  } catch {
    // SPA fallback
    const data = await readFile(join(DIST, 'index.html'));
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(data);
  }
});

const ROUTES = [
  '/', '/destinations', '/explore', '/rana-ways', '/culinary', '/hotels',
  '/trips', '/events', '/planner', '/ai-assistant', '/weather', '/mosques',
  '/qibla', '/prayer-times', '/reviews', '/booking', '/halaman-yang-tidak-ada',
];

async function run() {
  await new Promise(r => server.listen(PORT, r));
  const browser = await chromium.launch();
  const page = await browser.newPage();
  let failures = 0;

  for (const route of ROUTES) {
    const consoleErrors = [];
    const onError = e => consoleErrors.push(e.message);
    page.on('pageerror', onError);
    try {
      await page.goto(`http://localhost:${PORT}${route}`, { waitUntil: 'networkidle', timeout: 20000 });
      const rootHTML = await page.evaluate(() => document.getElementById('root')?.innerHTML.length ?? 0);
      if (rootHTML < 200) {
        console.log(`✗ ${route} — root nearly empty (${rootHTML} chars)`);
        failures++;
      } else if (consoleErrors.length) {
        console.log(`✗ ${route} — page errors: ${consoleErrors[0]}`);
        failures++;
      } else {
        console.log(`✓ ${route} (${rootHTML} chars)`);
      }
    } catch (e) {
      console.log(`✗ ${route} — ${e.message.split('\n')[0]}`);
      failures++;
    }
    page.off('pageerror', onError);
  }

  await browser.close();
  server.close();
  console.log(failures ? `\nFAILED: ${failures} route(s)` : '\nALL ROUTES PASS');
  process.exit(failures ? 1 : 0);
}

run().catch(e => { console.error(e); process.exit(1); });
