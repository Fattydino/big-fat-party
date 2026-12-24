// What happens when the game cannot start: a lost file, an ancient browser, no 3D, a very slow connection, a wrong address.
// usage: node tools/starting.js [folder for pictures]
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), dir = process.argv[2]; let bad = 0;
const T = { '.js': 'text/javascript', '.html': 'text/html', '.css': 'text/css', '.woff2': 'font/woff2', '.png': 'image/png' }, ok = (yes, what) => { console.log(yes ? '  ok   ' : '  !!   ', what); if (!yes) bad++; };
// Like GitHub Pages: the game lives in a folder, and anything that is not there gets 404.html.
const serve = () => new Promise(res => { const s = http.createServer((q, r) => { const u = decodeURIComponent(q.url.split('?')[0]), at = u.startsWith('/big-fat-party/') ? u.slice(15) || 'index.html' : null; fs.readFile(path.join(root, at || 'x'), (e, d) => { if (e || !at) { r.writeHead(404, { 'content-type': 'text/html' }); return r.end(at ? fs.readFileSync(path.join(root, '404.html')) : "There isn't a GitHub Pages site here."); } r.writeHead(200, { 'content-type': T[path.extname(at)] || 'application/octet-stream' }); r.end(d); }); }).listen(0, () => res(s)); });
(async () => {
  const s = await serve(), home = `http://localhost:${s.address().port}/big-fat-party/`, b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const go = async (name, prep, test, url = home) => { const c = await b.newContext({ viewport: { width: 1280, height: 720 } }), p = await c.newPage(); await prep(p, c); await p.goto(url, { waitUntil: 'commit' }).catch(() => {}); try { await test(p); } catch (e) { ok(false, name + ': ' + e.message.slice(0, 160)); } if (dir) await p.screenshot({ path: `${dir}/start-${name.replace(/\W+/g, '-')}.png` }).catch(() => {}); await c.close(); };
  const says = (p, t, ms = 20000) => p.waitForFunction(t => { const e = document.getElementById('load'); return e && e.innerText.toLowerCase().includes(t.toLowerCase()); }, t, { timeout: ms }).then(() => true, () => false), up = p => p.waitForFunction(() => typeof UI !== 'undefined' && UI.view === 'home', null, { timeout: 45000 }).then(() => true, () => false);
  await Promise.all([
    go('lost file', async p => { p.n = 0; await p.route(/js\/ui\.js/, r => { p.n++; r.abort(); }); }, async p => { ok(await says(p, 'dropped the tray') && p.n === 2, `a file that never arrives: tries again by itself, then says so (asked for it ${p.n} times)`); }),
    go('lost once', async p => { p.n = 0; await p.route(/js\/ui\.js/, r => p.n++ ? r.continue() : r.abort()); }, async p => { ok(await up(p), 'a file that gets lost once: it sorts itself out and starts'); }),
    go('ancient', async p => { await p.route(/js\/engine\.js/, r => r.fulfill({ contentType: 'text/javascript', body: 'const a = b ?? ;' })); }, async p => { ok(await says(p, 'too old'), 'a browser that cannot read the code: says it is too old'); }),
    go('no 3D', async p => { await p.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (k, ...a) { return /webgl/.test(k) ? null : g.call(this, k, ...a); }; }); }, async p => { ok(await says(p, 'no 3d here', 30000), 'no 3D: says so, and what to do'); })]);
  await Promise.all([
    go('slow', async p => { await p.route(/js\/ui\.js/, r => setTimeout(() => r.continue().catch(() => {}), 34000)); }, async p => { ok(await says(p, 'still warming up', 36000), 'half a minute without a game: offers to try again'); ok(await up(p), 'and it still starts when the file turns up'); }),
    go('nearly right', async () => {}, async p => { ok(await up(p) && p.url() === home, 'a made-up page in the right folder goes to the game'); }, home + 'play/now'),
    go('code after a slash', async () => {}, async p => { ok(await up(p) && p.url() === home + '#FXLT', 'a room code after the slash goes to that room'); }, home + 'fxlt')]);
  console.log(bad ? 'PROBLEMS' : 'ALL GOOD'); await b.close(); s.close(); process.exit(bad ? 1 : 0);
})();
