// Rifa' le immagini del park: npm i three playwright, copia three.module.js e three.core.js qui accanto, poi: node rendi.js && python3 taglia.py (escono in out/)
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const R = path.resolve(__dirname, '../..'), Q = __dirname, T = { '.html': 'text/html', '.js': 'text/javascript', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };
(async () => {
  const s = http.createServer((q, r) => { const u = q.url.split('?')[0], f = u.startsWith('/r3/') ? path.join(Q, u.slice(4)) : path.join(R, u); fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'application/octet-stream' }); r.end(d); }); }).listen(8199);
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage(); p.on('console', (m) => { if (m.type() === 'error') console.log(m.text().slice(0, 300)); }); p.on('pageerror', (e) => console.log('ERRORE', e.message));
  const t0 = Date.now(); await p.goto('http://localhost:8199/r3/park.html'); await p.waitForFunction(() => window.pronto, null, { timeout: 280000 }); const u = await p.evaluate(() => ({ u: window.uscite, p: window.punti, z: window.zone }));
  for (const k in u.u) fs.writeFileSync(`${Q}/${k}.png`, Buffer.from(u.u[k].split(',')[1], 'base64')); fs.writeFileSync(Q + '/dati.json', JSON.stringify({ punti: u.p, zone: u.z })); console.log(JSON.stringify(u.p), Math.round((Date.now() - t0) / 1000) + 's'); await b.close(); s.close();
})();
