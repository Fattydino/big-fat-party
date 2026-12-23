// Joining by code when things go wrong: slow phones, dead servers, blocked networks, wrong codes.
// usage: NODE_PATH=<folder with peer, aedes, websocket-stream> node tools/joining.js
const http = require('http'), net = require('net'), fs = require('fs'), path = require('path'), { chromium } = require('playwright'), ROOT = path.join(__dirname, '..');
(async () => {
  const pp = 21000 + Math.floor(Math.random() * 8000), mp = pp + 1, hole = pp + 2, { PeerServer } = require('peer'), aedes = require('aedes')(), mq = http.createServer();
  PeerServer({ port: pp, host: '127.0.0.1', path: '/' }); require('websocket-stream').createServer({ server: mq }, aedes.handle); mq.listen(mp, '127.0.0.1');
  for (const ip of ['127.0.0.1', '127.0.0.2', '127.0.0.3', '127.0.0.4']) net.createServer(s => { s.on('error', () => {}); }).listen(hole, ip);   // answers the door, never says a word
  const S = http.createServer((q, r) => { const f = { '/p': 'vendor/peerjs.min.js', '/u': 'js/util.js', '/n': 'js/net.js' }[q.url]; r.writeHead(200, { 'content-type': f ? 'text/javascript' : 'text/html' }); r.end(f ? fs.readFileSync(path.join(ROOT, f)) : '<title>t</title><script src="/p"></script><script src="/u"></script><script src="/n"></script>'); }).listen(0);
  const b = await chromium.launch({ args: ['--disable-features=WebRtcHideLocalIpsWithMdns'] }), ice = { iceServers: [] }, good = { host: '127.0.0.1', port: pp, path: '/', secure: false, config: ice }, mute = Object.assign({}, good, { port: hole }), shut = Object.assign({}, good, { port: pp + 9 }), stuck = Object.assign({}, good, { config: { iceServers: [], iceTransportPolicy: 'relay' } });
  const relay = [`ws://127.0.0.1:${mp}`], holes = [2, 3, 4].map(n => `ws://127.0.0.${n}:${hole}`), dead = [2, 3, 4].map(n => `ws://127.0.0.${n}:${pp + 9}`); let bad = 0;
  const page = async (peer, relays) => { const p = await (await b.newContext()).newPage(); p.on('pageerror', e => { bad++; console.log('  PAGE ERROR', e.message); }); await p.goto(`http://localhost:${S.address().port}/`); await p.evaluate(([peer, relays]) => { Net.cfg.peer = peer; Net.cfg.relays = relays; }, [peer, relays]); return p; };
  const run = async (name, H, G, want, o = {}) => {
    const h = await page(...H), g = await page(...G), code = await h.evaluate(() => { const c = Net.newCode(); window.heard = []; window.net = Net.host(c, { conn(c) { c.onmsg = m => { heard.push(m); c.send({ echo: m }); }; } }); return c; }); await h.waitForTimeout(o.settle || 1500);
    const r = await g.evaluate(async ([code, slow]) => { if (slow) setInterval(() => { const e = performance.now() + slow; while (performance.now() < e); }, slow + 150); const t = performance.now(), sec = () => +((performance.now() - t) / 1000).toFixed(1); try { const c = await Net.join(code); const back = await new Promise(k => { c.onmsg = k; c.send({ hi: 'x'.repeat(40000) }); setTimeout(() => k(null), 12000); }); return { road: c.kind, s: sec(), ok: !!(back && back.echo && back.echo.hi.length === 40000) }; } catch (e) { return { road: e.message, s: sec(), ok: true }; } }, [o.code || code, o.slow || 0]);
    const ok = r.ok && want[0].split('|').includes(r.road) && r.s <= want[1]; if (!ok) bad++; console.log(`${ok ? 'ok ' : 'BAD'} ${name}: ${r.road} after ${r.s} s${ok ? '' : ' (wanted ' + want.join(' within ') + ' s)'}`); await h.context().close(); await g.context().close();
  };
  await Promise.all([
    run('everything works', [good, relay], [good, relay], ['direct', 3]),
    run('the public relays never answer', [good, holes], [good, holes], ['direct', 3]),
    run('the public relays are switched off', [good, dead], [good, dead], ['direct', 3]),
    run('a phone that is busy 9 tenths of the time', [good, holes], [good, holes], ['direct', 40], { slow: 1400 }),
    run('the meeting server never answers', [mute, relay], [mute, relay], ['relay', 8]),
    run('the meeting server is switched off', [shut, relay], [shut, relay], ['relay', 8]),
    run('only the host cannot reach the meeting server', [shut, relay], [good, relay], ['relay', 12]),
    run('only the guest cannot reach the meeting server', [good, relay], [shut, relay], ['relay', 8]),
    run('the network blocks the straight road', [stuck, relay], [stuck, relay], ['relay', 8]),
    run('the network blocks every road', [stuck, dead], [stuck, dead], ['blocked', 32]),
    run('a wrong code', [good, relay], [good, relay], ['nobody', 16], { code: 'ZZZZ' }),
    run('a wrong code, and no relays', [good, holes], [good, holes], ['nobody', 16], { code: 'ZZZZ' }),
    run('no internet at all', [good, relay], [shut, dead], ['network|server-error|socket-error|offline', 16])
  ].map(p => p.catch(e => { bad++; console.log('BAD', e.message.slice(0, 200)); })));
  console.log(bad ? bad + ' PROBLEMS' : 'ALL GOOD'); await b.close(); process.exit(bad ? 1 : 0);
})();
