// Render the pilot headless: node tools/render.mjs <mode> [options]
//   stills T1,T2,...      one JPEG per film time into --out (default out/stills)
//   film                  every pose from --from to --to at --fps poses/s into --out (default out/poses), resumable
//   audio                 the harness's paper-flap and score stems as WAVs into --out (default out/audio)
// Options: --size 1280x720  --fps 12  --from 0  --to 260  --out DIR  --quality 0.92
// Needs Playwright's Chromium (software WebGL via SwiftShader works; about 1.5 s a 720p frame on 4 cores).
import { chromium } from 'playwright';
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [mode = 'stills', arg] = process.argv.slice(2);
const opt = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const [W, Hh] = opt('size', '1280x720').split('x').map(Number), FPS = +opt('fps', 12), Q = +opt('quality', 0.92);
const out = path.resolve(opt('out', path.join(root, 'out', mode === 'film' ? 'poses' : mode)));
fs.mkdirSync(out, { recursive: true });

const types = { '.js': 'text/javascript', '.mjs': 'text/javascript', '.html': 'text/html', '.json': 'application/json' };
const srv = http.createServer((req, res) => {
  const p = path.join(root, decodeURIComponent(req.url.split('?')[0]));
  if (!p.startsWith(root)) { res.writeHead(403); res.end(); return; }
  fs.readFile(p.endsWith('/') ? p + 'index.html' : p, (e, d) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' }); res.end(d); });
}).listen(0);
const browser = await chromium.launch({ args: ['--enable-gpu', '--ignore-gpu-blocklist', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: W, height: Hh } });
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning' && /\[film\]|papercraft/.test(m.text())) console.log(`[page ${m.type()}]`, m.text().slice(0, 400)); });
page.on('pageerror', (e) => { console.log('[page error]', e.message); });
const t0 = Date.now();
await page.goto(`http://127.0.0.1:${srv.address().port}/index.html?capture&size=${W}x${Hh}`);
await page.waitForFunction(() => window.__papercraft && window.__papercraft.ready && window.__film, null, { timeout: 900000, polling: 500 });
console.log(`ready in ${((Date.now() - t0) / 1000).toFixed(1)} s, ${await page.evaluate(() => window.__papercraft.pieces)} pieces`);
const END = await page.evaluate(() => window.__film.END);

// advance the fixed clock to time t (substeps of 1/48 s) and grab the canvas as a JPEG
const grab = (dt) => page.evaluate(([dt, q]) => {
  const pc = window.__papercraft; pc.step(dt, 48);
  return document.querySelector('canvas').toDataURL('image/jpeg', q).split(',')[1];
}, [dt, Q]);
const save = (file, b64) => fs.writeFileSync(file, Buffer.from(b64, 'base64'));

if (mode === 'stills') {
  const times = (arg || '30').split(',').map(Number).sort((a, b) => a - b);
  await page.evaluate(() => window.__papercraft.restart());
  let now = 0;
  for (const t of times) { const b = await grab(Math.max(1e-3, t - now)); now = t; const f = path.join(out, `t${t.toFixed(1).padStart(5, '0')}.jpg`); save(f, b); console.log('still', t, f); }
} else if (mode === 'film') {
  const from = +opt('from', 0), to = Math.min(+opt('to', END), END), n0 = Math.round(from * FPS), n1 = Math.round(to * FPS);
  // resume: skip poses already on disk, fast-forwarding the clock to the first missing one
  let first = n0; while (first < n1 && fs.existsSync(path.join(out, `p${String(first).padStart(5, '0')}.jpg`))) first++;
  await page.evaluate(() => window.__papercraft.restart());
  let now = 0;
  if (first > 0) { await page.evaluate(([t]) => window.__papercraft.step(t, 48), [first / FPS - 1 / FPS]); now = first / FPS - 1 / FPS; }
  const tStart = Date.now();
  for (let i = first; i < n1; i++) {
    const t = i / FPS, b = await grab(Math.max(1e-4, t - now)); now = t;
    save(path.join(out, `p${String(i).padStart(5, '0')}.jpg`), b);
    if ((i - first) % 24 === 0) { const el = (Date.now() - tStart) / 1000, per = el / (i - first + 1); console.log(`pose ${i}/${n1} t=${t.toFixed(2)} ${per.toFixed(2)} s/pose, eta ${((n1 - i) * per / 60).toFixed(1)} min`); }
  }
} else if (mode === 'audio') {
  await page.evaluate(([e]) => { window.__papercraft.restart(); window.__papercraft.step(e, 48); }, [END]);
  const r = await page.evaluate(([e]) => window.__papercraft.renderAudio(e, { sampleRate: 48000 }), [END]);
  if (r.paperWavB64) save(path.join(out, 'paper.wav'), r.paperWavB64);
  if (r.musicWavB64) save(path.join(out, 'music.wav'), r.musicWavB64);
  console.log(`audio: ${r.flapCount} flaps, ${r.duration} s`);
}
await browser.close(); srv.close();
