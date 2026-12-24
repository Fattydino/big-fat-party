// Opens the real game in a browser and drives it.  usage: node tools/play.js <w> <h> <touch 0|1> <script.js>
// The script gets {page, shot(name), wait(ms), sleepUntil(fn), errors}.
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const T = { '.js': 'text/javascript', '.html': 'text/html', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png' };
const serve = () => new Promise(res => { const s = http.createServer((q, r) => { let u = decodeURIComponent(q.url.split('?')[0]); if (u.endsWith('/')) u += 'index.html'; fs.readFile(path.join(root, u), (e, d) => { r.writeHead(e ? 404 : 200, { 'content-type': T[path.extname(u)] || 'application/octet-stream' }); r.end(d || ''); }); }).listen(0, () => res(s)); });
async function open(o = {}) {
  const s = o.server || await serve(), b = o.browser || await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--disable-features=WebRtcHideLocalIpsWithMdns', '--autoplay-policy=no-user-gesture-required'] }), errors = [];
  const c = await b.newContext({ viewport: { width: o.w || 390, height: o.h || 844 }, hasTouch: !!o.touch, isMobile: !!o.touch, deviceScaleFactor: 1 }), page = await c.newPage(), tag = o.tag || '';
  page.on('console', m => { const t = m.text(); if (/GL Driver|GPU stall|AudioContext|ERR_UNSAFE_PORT/.test(t)) return; if (m.type() === 'error' || o.log) { errors.push(t); console.log(`[${tag}${m.type()}]`, t.slice(0, 600)); } }); page.on('pageerror', e => { errors.push(e.message); console.log(`[${tag}pageerror]`, e.stack.slice(0, 900)); });
  if (!o.live) await c.route(/opentdb\.com|the-trivia-api\.com/, r => r.fulfill({ status: 200, contentType: 'application/json', body: '[]' }));
  if (o.init) await page.addInitScript(o.init); const site = (o.site || process.env.SITE || '').replace(/\/$/, ''); await page.goto(site ? `${site}/${o.hash || ''}` : `http://localhost:${s.address().port}/index.html${o.hash || ''}`); const wait = ms => page.waitForTimeout(ms), until = async (f, ms = 60000, a) => { try { return await page.waitForFunction(f, a, { timeout: ms, polling: 100 }); } catch (e) { console.log(`[${tag}timeout] ${String(f).slice(0, 160)}`); throw e; } };
  // Tap like a finger would: at the middle of the thing, and complain if something else is in the way.
  async function tap(sel, ms = 20000) {
    await until(q => { const e = document.querySelector(q); return e && !e.disabled && e.getBoundingClientRect().width > 0; }, ms, sel);
    for (let i = 0, last = null; i < 25; i++) { const { y, busy } = await page.evaluate(q => { const e = document.querySelector(q); return { y: e ? e.getBoundingClientRect().top : -1, busy: !!e && !!document.getAnimations && document.getAnimations().some(a => a.playState === 'running' && a.effect && a.effect.target && a.effect.target.contains(e) && a.effect.getTiming().iterations !== Infinity) }; }, sel); if (!busy && last != null && Math.abs(y - last) < 5) break; last = y; await wait(90); }
    const r = await page.evaluate(q => { const e = document.querySelector(q); if (!e) return null; if (e.scrollIntoViewIfNeeded) e.scrollIntoViewIfNeeded(); const b = e.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2, h = document.elementFromPoint(x, y); return { x, y, ok: !!h && (h === e || e.contains(h) || h.contains(e)), by: h ? h.tagName + '.' + h.className + '#' + h.id : 'nothing' }; }, sel);
    if (!r) return false;
    if (!r.ok) { errors.push('covered ' + sel); console.log(`[${tag}COVERED] ${sel} at ${Math.round(r.x)},${Math.round(r.y)} by ${r.by}`); return page.evaluate(q => document.querySelector(q).click(), sel); } if (o.touch) await page.touchscreen.tap(r.x, r.y); else await page.mouse.click(r.x, r.y);
  }
  if (o.lite) await page.evaluate(k => { const t = setInterval(() => { if (typeof Stage !== 'undefined' && Stage.cam) { clearInterval(t); Stage.res = k; Stage.fixed = true; Stage.setQuality(0); } }, 60); }, o.lite);
  return { tap, page, ctx: c, browser: b, server: s, wait, until, errors, shot: n => page.screenshot({ path: n }).catch(e => console.log('shot failed', e.message.slice(0, 80))), ev: (f, a) => page.evaluate(f, a), close: async () => { await b.close(); s.close(); } };
}
module.exports = { open, serve };
